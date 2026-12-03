import { Icon } from "../components/Icon";
import { Section } from "../components/Section";
import { COMING_SOON, DOWNLOADS } from "../content/downloads";
import type { SectionDef } from "../content/sections";
import { isExternal, safeHref } from "../lib/safe-url";

export function Download({ section }: { section: SectionDef }) {
  return (
    <Section section={section}>
      <span className="eyebrow">Download</span>
      <h2>Try the beta</h2>
      <p className="lead">
        Cadenza is in testing. You need an Apple Music subscription on either platform, since playback goes
        through Apple Music.
      </p>
      <div className="downloads">
        {DOWNLOADS.map((download) => {
          const href = safeHref(download.href);
          const external = isExternal(href);
          const live = external || href.startsWith("/");
          return (
            <div key={download.platform} className="glass download">
              <div className="download-head">
                <span className="download-icon">
                  <Icon name={download.icon} size={26} />
                </span>
                <div>
                  <h3>{download.platform}</h3>
                  <span className="muted">{download.channel}</span>
                </div>
                {live ? null : <span className="badge">{COMING_SOON}</span>}
              </div>
              <ol className="download-steps">
                {download.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              {live ? (
                <a
                  className="button brand"
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : { download: true })}
                >
                  <Icon name="download" size={18} /> {download.action}
                </a>
              ) : (
                <span className="button brand" aria-disabled="true">
                  <Icon name="download" size={18} /> {download.action}
                </span>
              )}
              <span className="muted download-note">{download.note}</span>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
