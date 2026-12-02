Synthesizer V → CeVIO AI / VoiSona 変換キット  v1.0
==================================================

SynthV の AI が歌っている実際のピッチを、CeVIO AI（.ccs）と VoiSona（.tssln）に
ピッチ線として引き継ぐための道具です。

■ まず index.html をブラウザで開いてください
  インストール方法・使い方・変換ツールがすべて入っています。
  （変換はパソコンの中だけで行われ、ファイルはどこにも送信されません）

■ 入っているもの
  index.html             … 説明書 ＋ 変換ツール（.svp → .ccs / .tssln）
  install_windows.bat    … SynthV にスクリプトを入れる（Windows）
  uninstall_windows.bat  … スクリプトを外す（Windows）
  install_mac.command    … SynthV にスクリプトを入れる（Mac：右クリック→開く）
  uninstall_mac.command  … スクリプトを外す（Mac）
  scripts/BakeAIPitch.js … SynthV 用スクリプト本体
  LICENSE.txt / THIRD_PARTY_NOTICES.txt

■ 必要なもの
  Synthesizer V Studio 2 Pro 2.1.1 以降、CeVIO AI または VoiSona

■ 手順（くわしくは index.html）
  1. install_windows.bat（Mac は install_mac.command）を実行
  2. SynthV でプロジェクトのコピーを開き、ピッチ線が出るまで待つ
  3. ［スクリプト］→［Export］→「AIピッチを焼き込む（CeVIO/VoiSona変換用）」
  4. ［名前を付けて保存］で別名保存
  5. index.html にその .svp をドロップして .ccs / .tssln を保存
  6. CeVIO AI / VoiSona で開き、ボイスを設定

■ 注意
  ・焼き込んだ .svp は SynthV で再生すると音程が崩れます（変換専用）。
  ・移せるのはピッチ（音程）とノート・歌詞です。ラウドネス等は移せません。
  ・非公式ツールです。Dreamtonics・CeVIO プロジェクト・テクノスピーチとは関係ありません。
