// BakeAIPitch.js  (svp2cevio kit)
// Synthesizer V Studio 2 Pro (2.1.1 以降) 用スクリプト
//
// AI が生成した「実際に歌われているピッチ」を各ノートグループの
// Pitch Deviation(pitchDelta) に書き込みます（=焼き込み）。
// 焼き込んだ .svp を「変換ツール.html」に入れると、CeVIO AI (.ccs) /
// VoiSona (.tssln) にピッチカーブとして引き継げます。
//
// ★必ずプロジェクトのコピーで実行し、「名前を付けて保存」してください。
//   焼き込み後の .svp を SynthV で再生すると、AIピッチ＋焼き込み分が
//   二重にかかって音程が崩れます（変換専用ファイルです）。
//
// 実行前に全トラックのピッチ計算（ピアノロールのピッチ線表示）が
// 終わっている必要があります。

var FRAME = SV.QUARTER / 160; // サンプリング間隔(blick)。96BPMで約3.9ms
var CHUNK = 20000;

function getClientInfo() {
  return {
    "name": "AIピッチを焼き込む（CeVIO/VoiSona変換用）",
    "category": "Export",
    "author": "svp2cevio kit",
    "versionNumber": 1,
    "minEditorVersion": 131329 // 2.1.1
  };
}

// ノート基準の決め方（変換ページと同じルール）:
// b 以前に始まった最後のノート。無ければ先頭ノート。
function makeKeyLookup(notes) {
  return function (b) {
    var lo = 0, hi = notes.length - 1, ans = 0;
    while (lo <= hi) {
      var mid = (lo + hi) >> 1;
      if (notes[mid].onset <= b) { ans = mid; lo = mid + 1; } else { hi = mid - 1; }
    }
    return notes[ans].pitch;
  };
}

function main() {
  var project = SV.getProject();
  var jobs = [];
  var notReady = [];
  var shared = {};

  for (var t = 0; t < project.getNumTracks(); t++) {
    var track = project.getTrack(t);
    for (var g = 0; g < track.getNumGroups(); g++) {
      var ref = track.getGroupReference(g);
      var group = ref.getTarget();
      var n = group.getNumNotes();
      if (n === 0) continue;

      var uuid = group.getUUID();
      if (shared[uuid]) {
        notReady.push(track.getName() + " / " + group.getName() + "（同じグループが複数回参照されているため2回目以降はスキップ）");
        continue;
      }
      shared[uuid] = true;

      var notes = [];
      for (var i = 0; i < n; i++) {
        var note = group.getNote(i);
        notes.push({ onset: note.getOnset(), end: note.getEnd(), pitch: note.getPitch() });
      }
      notes.sort(function (a, b) { return a.onset - b.onset; });

      var offset = ref.getTimeOffset();
      var pitchOffset = ref.getPitchOffset();
      var start = notes[0].onset - SV.QUARTER;            // グループ内座標
      if (start + offset < 0) start = -offset;
      var end = notes[notes.length - 1].end + SV.QUARTER / 2;
      var total = Math.ceil((end - start) / FRAME);

      var values = [];
      var ok = true;
      for (var c = 0; c < total; c += CHUNK) {
        var num = Math.min(CHUNK, total - c);
        var arr = SV.getComputedPitchForGroup(ref, start + offset + c * FRAME, FRAME, num);
        if (!arr || arr.length === 0) { ok = false; break; }
        for (var k = 0; k < arr.length; k++) values.push(arr[k]);
      }
      if (!ok) {
        notReady.push(track.getName() + " / " + group.getName());
        continue;
      }
      jobs.push({ group: group, notes: notes, start: start, values: values, pitchOffset: pitchOffset,
                  label: track.getName() + " / " + group.getName() });
    }
  }

  if (notReady.length > 0 && jobs.length === 0) {
    SV.showMessageBox("AIピッチ焼き込み",
      "ピッチがまだ計算されていません。\n各トラックを表示してピッチ線が出るまで待ってから、もう一度実行してください。\n\n" +
      notReady.join("\n"));
    SV.finish();
    return;
  }

  // 全部読み終えてから書き込む（書き込みで再計算が走るため）
  var written = 0;
  var clipped = 0;
  for (var j = 0; j < jobs.length; j++) {
    var job = jobs[j];
    var keyAt = makeKeyLookup(job.notes);
    var am = job.group.getParameter("pitchDelta");
    var range = [-1200, 1200];
    try { var def = am.getDefinition(); if (def && def.range) range = def.range; } catch (e) {}
    am.removeAll();
    for (var f = 0; f < job.values.length; f++) {
      var v = job.values[f];
      if (v === null || v === undefined || isNaN(v)) continue; // 無声区間は点を置かない
      var b = Math.round(job.start + f * FRAME);
      var cents = (v - (keyAt(b) + job.pitchOffset)) * 100;
      if (cents < range[0] || cents > range[1]) { clipped++; continue; } // 範囲外は点を置かない
      am.add(b, cents);
      written++;
    }
  }

  var msg = jobs.length + " グループに焼き込みました（" + written + " 点）。\n" +
            "「名前を付けて保存」で別名保存し、変換ツール.html に読み込んでください。";
  if (clipped > 0) msg += "\n※ノート音高から1オクターブ以上離れた " + clipped + " 点は書き込めず、変換時は前後から補間されます。";
  if (notReady.length > 0) msg += "\n\n未処理:\n" + notReady.join("\n");
  SV.showMessageBox("AIピッチ焼き込み", msg);
  SV.finish();
}
