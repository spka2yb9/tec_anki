// eSpeak NG (GPL-3.0) は同梱しない。辞書外の語を含む文は合成エラーになり、アプリ側で端末の音声に切り替える。
export function phonemize() {
  throw new Error('eSpeak NG is not bundled')
}
