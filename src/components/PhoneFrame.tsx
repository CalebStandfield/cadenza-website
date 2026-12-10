import { useState, type CSSProperties, type ReactNode } from "react";
import { SCREENS, type ScreenKey } from "../content/screens";
import "./PhoneFrame.css";

/** Layers behind the face, each a little deeper, that together read as the metal side wall. */
const EDGE_LAYERS = 14;

/**
 * Darkness of edge layer `i`, 0 to 1. The flat middle of the side wall
 * catches the light, the rounded front and back edges turn away from it.
 */
function edgeShade(i: number) {
  const t = (i / (EDGE_LAYERS - 1)) * 2 - 1;
  return 0.1 + 0.45 * t ** 4 + (t > 0 ? 0.15 * t : 0);
}

/** Side buttons, iPhone 15 Pro layout: action and volume on the left, side button on the right. */
const BUTTONS = ["action", "volume-up", "volume-down", "power"] as const;

/**
 * An iPhone shaped frame showing one app screenshot, fading in when it
 * changes. Sits in 3D: turned by the --rx, --ry, --rz variables it inherits
 * (see usePhonePose), with a titanium side wall, buttons, glass and a floor
 * shadow. Decorative unless `labelled`, then the screenshot keeps its alt text.
 * `children`, when given, replace the screenshot (a video, for one).
 */
export function PhoneFrame({
  screen,
  labelled = false,
  eager = false,
  children,
}: {
  screen: ScreenKey;
  labelled?: boolean;
  eager?: boolean;
  children?: ReactNode;
}) {
  // the last screen stays under the new one until the new one has faded in
  const [layers, setLayers] = useState<ScreenKey[]>([screen]);
  const top = layers[layers.length - 1];
  if (top !== screen) setLayers([top, screen]);

  return (
    <div className="phone-stage" aria-hidden={labelled ? undefined : true}>
      <div className="phone-float">
        <div className="phone-3d">
          {Array.from({ length: EDGE_LAYERS }, (_, i) => (
            <span
              key={i}
              className="phone-edge"
              style={{ "--depth": i + 1, "--shade": edgeShade(i).toFixed(3) } as CSSProperties}
            />
          ))}
          {BUTTONS.map((button) => (
            <span key={button} className={`phone-button ${button}`} />
          ))}
          <div className="phone">
            <div className="phone-screen">
              {children ??
                layers.map((key, i) => (
                  <img
                    key={key}
                    className={i === layers.length - 1 && layers.length > 1 ? "phone-shot entering" : "phone-shot"}
                    src={SCREENS[key].src}
                    alt={labelled && key === screen ? SCREENS[key].alt : ""}
                    width={804}
                    height={1748}
                    loading={eager ? "eager" : "lazy"}
                    decoding="async"
                    onAnimationEnd={() => setLayers([screen])}
                  />
                ))}
            </div>
            <span className="phone-glare" />
          </div>
        </div>
      </div>
      <span className="phone-shadow" />
    </div>
  );
}
