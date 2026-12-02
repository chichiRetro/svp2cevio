#!/bin/bash
SV="$HOME/Library/Application Support/Dreamtonics/Synthesizer V Studio 2"
DEST="$SV/scripts/svp2cevio"
HERE="$(cd "$(dirname "$0")" && pwd)"
if [ ! -d "$SV" ]; then
  echo "Synthesizer V Studio 2 が見つかりません: $SV"
  echo "scripts/BakeAIPitch.js を手動でスクリプトフォルダにコピーしてください（index.html 参照）。"
  read -n 1 -s -r -p "何かキーを押すと閉じます"; exit 1
fi
mkdir -p "$DEST" && cp -f "$HERE/scripts/BakeAIPitch.js" "$DEST/" || { echo "コピーに失敗しました"; exit 1; }
echo "インストールしました: $DEST"
echo "SynthV で［スクリプト］→［スクリプトを再スキャン］してください。"
open "$HERE/index.html"
