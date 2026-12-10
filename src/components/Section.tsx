import type { ReactNode } from "react";
import type { ScreenKey } from "../content/screens";
import type { SectionDef } from "../content/sections";
import { PhoneFrame } from "./PhoneFrame";

/**
 * One page section. On narrow screens the sticky phone is hidden, so each
 * section shows its own phone above its text.
 */
export function Section({
  section,
  screen = section.screen,
  media,
  children,
}: {
  section: SectionDef;
  /** Overrides the section's screen, for sections that change it themselves. */
  screen?: ScreenKey;
  /** Shown in the phone instead of the screen, like a video. */
  media?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={section.id} className="section">
      <div className="section-phone">
        <PhoneFrame screen={screen}>{media}</PhoneFrame>
      </div>
      {children}
    </section>
  );
}
