import { View, div, image } from "gpui-kit";
import { h_flex, v_flex } from "gpui-base";
import { appHome, playSound, props, readTextFile, theme, writeTextFile } from "herdr";

const ALERTS = {
  blocked: "mods/age-of-empires/aoe-barracks.mp3",
  done: "mods/age-of-empires/aoe-siege-workshop.mp3",
};

function button(label, color, action) {
  return div().px(12).py(9).rounded(5).bg(color).text_color("#fff7df")
    .text_size(12).font_semibold().cursor_pointer().on_click(action).child(label);
}

export default class AgeOfEmpires extends View {
  init(_props, _cx) {
    this.message = "Ready to set your alerts.";
    this.applying = false;
  }

  preview(name, cx) {
    try {
      playSound(ALERTS[name]);
      this.message = name === "blocked" ? "Playing Barracks · blocked alert" : "Playing Siege Workshop · done alert";
    } catch (error) {
      this.message = `Couldn't play sound: ${String(error)}`;
    }
    cx.notify();
  }

  async apply(cx) {
    if (this.applying) return;
    this.applying = true;
    this.message = "Applying alert sounds…";
    cx.notify();
    const path = `${appHome()}/settings.json`;
    try {
      for (let attempt = 0; attempt < 3; attempt++) {
        const current = await readTextFile(path);
        if (current === null) throw new Error("settings.json was not found");
        const settings = JSON.parse(current);
        settings.sounds = { ...(settings.sounds ?? {}), ...ALERTS };
        try {
          await writeTextFile(path, `${JSON.stringify(settings, null, 2)}\n`, current);
          this.message = "Applied. Blocked uses Barracks; done uses Siege Workshop.";
          break;
        } catch (error) {
          if (attempt === 2) throw error;
        }
      }
    } catch (error) {
      this.message = `Couldn't apply sounds: ${String(error)}`;
    } finally {
      this.applying = false;
      cx.notify();
    }
  }

  render(cx) {
    const t = theme();
    if (props()?.previewOnly) {
      return div().size_full().bg("#10130f").items_center().justify_center()
        .child(image("mods/age-of-empires/aoe2-gameplay.png").size_full());
    }
    return v_flex().size_full().overflow_y_scrollbar().gap(12).p(14)
      .bg(t.surface).text_color(t.foreground)
      .child(v_flex().gap(3)
        .child(div().text_size(10).font_semibold().text_color("#d6a94f").child("AGE OF EMPIRES II · ALERTS"))
        .child(div().text_size(20).font_semibold().child("Pings from the Feudal Age"))
        .child(div().text_size(12).text_color(t.muted).child("Classic Age of Empires II sounds for your alerts.")))
      .child(image("mods/age-of-empires/aoe2-gameplay.png").w(332).h(184).rounded(6))
      .child(v_flex().gap(8).p(10).rounded(6).bg(t.raised)
        .child(h_flex().items_center().justify_between().gap(8)
          .child(v_flex().gap(2)
            .child(div().text_size(13).font_semibold().child("Barracks"))
            .child(div().text_size(11).text_color(t.muted).child("Blocked · an agent needs you")))
          .child(button("▶ Preview", "#765a25", (_event, clickCx) => this.preview("blocked", clickCx))))
        .child(h_flex().items_center().justify_between().gap(8)
          .child(v_flex().gap(2)
            .child(div().text_size(13).font_semibold().child("Siege Workshop"))
            .child(div().text_size(11).text_color(t.muted).child("Done · an agent has finished")))
          .child(button("▶ Preview", "#765a25", (_event, clickCx) => this.preview("done", clickCx)))))
      .child(button(this.applying ? "Applying…" : "Apply both alert sounds", "#9b6727", (_event, clickCx) => this.apply(clickCx)))
      .child(div().text_size(11).text_color(t.muted).child(this.message))
      .child(div().text_size(10).text_color(t.dim).child("Changes the two sound paths in settings.json and keeps your other settings."));
  }
}
