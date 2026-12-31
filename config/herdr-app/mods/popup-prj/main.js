// プロジェクト(ghq)ランチャーをpopupの端末で開く。TUI版herdrの [[keys.command]] type = "popup" の代わり。
// keys.jsonの "mod.open:popup-prj" で起動し、自分を閉じて端末のoverlayを開く。
// 端末のプログラムが終了するとoverlayも閉じる。

import { View, div } from "gpui-kit";
import { checking, closeOverlay, focused, hc, home, notify, openOverlay, props, spaces } from "herdr";

const command = () => [`${home()}/.local/bin/herdr-prj`, "--app"];

export default class Popup extends View {
  init(_props, cx) {
    if (checking()) return;
    const overlay = props().overlay;
    cx.spawn(async () => {
      try {
        const at = focused();
        const remote = spaces().find((s) => s.id === at?.space)?.machine;
        const cwd = (!remote && at?.cwd) || home();
        const argv = command();
        const r = await hc(["run", "--json", "--bg", "--rm", "--no-parent", "--no-notify", "--cwd", cwd, ...(argv.length ? ["--", ...argv] : [])]);
        if (r.code !== 0) throw new Error(r.stderr || r.stdout);
        const terminal = JSON.parse(r.stdout).address;
        if (!terminal) throw new Error(`no address: ${r.stdout}`);
        // 端末を開いた後に自分を閉じるとフォーカスが外れ、Escなどのキーが端末に届かないので、先に閉じる
        closeOverlay(overlay);
        openOverlay({ kind: "dialog", modal: true, width: 0.6, height: 0.6, layout: { type: "block", content: { terminal } } });
      } catch (e) {
        closeOverlay(overlay);
        notify({ title: "popup-prj", body: String(e), level: "error" });
      }
    });
  }

  render() {
    return div();
  }
}
