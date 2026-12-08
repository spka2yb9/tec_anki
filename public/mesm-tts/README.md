# mesm-tts Heart (v2f_lite)

https://huggingface.co/mesmertech/mesm-tts の `web/v2/` から、Heart の再生に必要なファイルだけを複製したもの。
リビジョン `1b14d5c9f905ab40a43bac50c0c80babca407b02`。各ファイルは同リビジョンの `web/v2/SHA256SUMS` と一致する。

- ライセンス: Apache-2.0（`LICENSE`、`NOTICE`、`LICENSES.md`）
- 変更点: `frontend/kokoro-phonemize.mjs` だけは独自のスタブ。eSpeak NG（GPL-3.0）を同梱しないため、
  misaki の辞書にない語（人名など）を含む文は合成に失敗し、`src/services/speech.ts` が Web Speech API で読み上げる。
