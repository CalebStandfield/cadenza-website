import { useRef, useState, type ComponentType } from "react";
import { Nav } from "./components/Nav";
import { PhoneFrame } from "./components/PhoneFrame";
import { NebulaBackdrop } from "./components/nebula/NebulaBackdrop";
import { useActiveAnchor } from "./components/useActiveAnchor";
import { usePhonePose } from "./components/usePhonePose";
import { useScrollScreen } from "./components/useScrollScreen";
import { useInitialHash, useSyncHash } from "./components/useSyncHash";
import { ANCHORS, PAGE_SCREENS } from "./content/anchors";
import type { ScreenKey } from "./content/screens";
import { SECTIONS, type SectionDef } from "./content/sections";
import { TUTORIAL_STEPS } from "./content/tutorial";
import { About } from "./sections/About";
import { Download } from "./sections/Download";
import { Team } from "./sections/Team";
import { Tutorial } from "./sections/Tutorial";
import { PAGE_NEBULA, PAGE_NEBULA_BLUE } from "./theme";
import "./styles/layout.css";

/** The component that renders each section, by section id. */
type SectionBodyProps = {
  section: SectionDef;
  /** For sections that pick the phone's screen themselves while in view. */
  onScreen: (screen: ScreenKey) => void;
  /** True while this section holds the phone. */
  active: boolean;
};

const SECTION_BODIES: Record<string, ComponentType<SectionBodyProps>> = {
  about: About,
  download: Download,
  team: Team,
  tutorial: Tutorial,
};

const ANCHOR_IDS = ANCHORS.map((anchor) => anchor.id);

export default function App() {
  useInitialHash();
  const activeId = useActiveAnchor(ANCHOR_IDS);
  const stickyPhone = useRef<HTMLDivElement>(null);
  usePhonePose(stickyPhone, SECTIONS);
  const active = ANCHORS.find((anchor) => anchor.id === activeId) ?? ANCHORS[0];
  const activeSection = active.section ?? active.id;
  const [tutorialScreen, setTutorialScreen] = useState<ScreenKey>(TUTORIAL_STEPS[0].screen);
  const pageScreen = useScrollScreen(PAGE_SCREENS.length, "tutorial");
  const screen = pageScreen === null ? tutorialScreen : PAGE_SCREENS[pageScreen];
  useSyncHash(activeId ? activeSection : null);

  return (
    <>
      <NebulaBackdrop colors={PAGE_NEBULA} reserved={PAGE_NEBULA_BLUE} />
      <Nav active={activeSection} />
      <div className="showcase">
        <main className="showcase-text">
          {SECTIONS.map((section) => {
            const Body = SECTION_BODIES[section.id];
            return Body ? (
              <Body
                key={section.id}
                section={section}
                onScreen={setTutorialScreen}
                active={section.id === activeSection}
              />
            ) : null;
          })}
        </main>
        <aside className="showcase-phone" aria-hidden="true">
          <div className="showcase-phone-sticky" ref={stickyPhone}>
            <PhoneFrame screen={screen} eager />
          </div>
        </aside>
      </div>
    </>
  );
}
