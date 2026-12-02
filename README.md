# Synthesizer V → CeVIO AI / VoiSona 変換キット

SynthV（Synthesizer V Studio 2 Pro）の AI が歌っている**実際のピッチ**を、
CeVIO AI（.ccs）と VoiSona（.tssln）にピッチ線として引き継ぐための非公式ツールです。

- **変換ページ（インストール不要）**：https://chichiretro.github.io/svp2cevio/
- **キット一式**：[download/svp2cevio_kit_v1.0.zip](download/svp2cevio_kit_v1.0.zip)

## しくみ
1. SynthV 用スクリプト `scripts/BakeAIPitch.js` が、AI の計算ピッチ（`SV.getComputedPitchForGroup`、SynthV 2.1.1 以降）を
   Pitch Deviation に焼き込みます。
2. `index.html` の変換ツールが、焼き込んだ .svp からノート・歌詞・ピッチ線（LogF0）を .ccs / .tssln に書き出します。
   処理はすべてブラウザ内で行われ、ファイルは送信されません。

## 使い方
`index.html` に詳しく書いてあります。概要：
1. `install_windows.bat`（Mac は `install_mac.command`）でスクリプトをインストール
2. SynthV でプロジェクトのコピーを開き、ピッチ線の表示を待つ
3. ［スクリプト］→［Export］→「AIピッチを焼き込む（CeVIO/VoiSona変換用）」→ 別名保存
4. 変換ページに .svp をドロップして .ccs / .tssln を保存

## できないこと
ラウドネス・テンション・ブレシネス・ボーカルモードなどピッチ以外のパラメータ、ブレスノートは移せません。

## ライセンス
MIT（`LICENSE.txt`）。CeVIO / VoiSona 形式の扱いは [UtaFormatix3](https://github.com/sdercolin/utaformatix3)（Apache-2.0）に準拠し、
VoiSona のひな形を同プロジェクトから利用しています（`THIRD_PARTY_NOTICES.txt`）。
各製品名は各社の商標です。Dreamtonics・CeVIO プロジェクト・テクノスピーチとは関係ありません。
