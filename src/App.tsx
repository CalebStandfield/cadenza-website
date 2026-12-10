import { useRef, type ComponentType } from "react";
import { Nav } from "./components/Nav";
import { PhoneFrame } from "./components/PhoneFrame";
import { NebulaBackdrop } from "./components/nebula/NebulaBackdrop";
import { useActiveAnchor } from "./components/useActiveAnchor";
import { useChapterVideo, type ChapterVideo } from "./components/useChapterVideo";
import { useMediaQuery } from "./components/useMediaQuery";
import { usePhonePose } from "./components/usePhonePose";
import { useScrollScreen } from "./components/useScrollScreen";
import { useInitialHash, useSyncHash } from "./components/useSyncHash";
import { ANCHORS, PAGE_SCREENS } from "./content/anchors";
import { SECTIONS, type SectionDef } from "./content/sections";
import { TUTORIAL_CHAPTERS } from "./content/tutorial";
import { About } from "./sections/About";
import { Download } from "./sections/Download";
import { Team } from "./sections/Team";
import { Tutorial, TutorialVideo } from "./sections/Tutorial";
import { PAGE_NEBULA, PAGE_NEBULA_BLUE } from "./theme";
import "./styles/layout.css";

/** The component that renders each section, by section id. */
type SectionBodyProps = {
  section: SectionDef;
  /** The tutorial video, for the section that plays it. */
  video: ChapterVideo;
  /** True when sections show their own phone (narrow screens), not the sticky one. */
  ownPhone: boolean;
};

const SECTION_BODIES: Record<string, ComponentType<SectionBodyProps>> = {
  about: About,
  download: Download,
  team: Team,
  tutorial: Tutorial,
};

const ANCHOR_IDS = ANCHORS.map((anchor) => anchor.id);
const CHAPTER_STARTS = TUTORIAL_CHAPTERS.map((chapter) => chapter.start);
/** Same breakpoint as layout.css, where the sticky phone hides. */
const NARROW = "(max-width: 900px)";

export default function App() {
  useInitialHash();
  const activeId = useActiveAnchor(ANCHOR_IDS);
  const stickyPhone = useRef<HTMLDivElement>(null);
  usePhonePose(stickyPhone, SECTIONS);
  const active = ANCHORS.find((anchor) => anchor.id === activeId) ?? ANCHORS[0];
  const activeSection = active.section ?? active.id;
  const pageScreen = useScrollScreen(PAGE_SCREENS.length, "tutorial");
  const narrow = useMediaQuery(NARROW);
  const video = useChapterVideo(CHAPTER_STARTS, activeSection === "tutorial");
  // past the start of the tutorial the sticky phone plays its video
  const stickyVideo = pageScreen === null && !narrow;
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
                video={video}
                ownPhone={narrow}
              />
            ) : null;
          })}
        </main>
        <aside className="showcase-phone" aria-hidden="true">
          <div className="showcase-phone-sticky" ref={stickyPhone}>
            <PhoneFrame screen={PAGE_SCREENS[pageScreen ?? PAGE_SCREENS.length - 1]} eager>
              {stickyVideo ? <TutorialVideo attach={video.attach} /> : undefined}
            </PhoneFrame>
          </div>
        </aside>
      </div>
    </>
  );
}
