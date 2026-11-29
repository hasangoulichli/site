window.SiteViewHomeCv = (function () {
  const h = React.createElement;
  const { ProfileAvatar } = window.SiteFrameAvatar;
  const { SocialIcon } = window.SiteAudioIcons;

  function HomeView({ pData, config, accent, focusMode, btnRadius, cardRadius }) {
    const links = (config && config.socialLinks) || [];
    return h("div", { className: "space-y-8" },
      h("section", { className: "flex flex-col items-center text-center space-y-4 pb-6 border-b border-gray-800/80" },
        h(ProfileAvatar, { accent }),
        h("div", { className: "space-y-2 max-w-2xl" },
          h("span", {
            className: "inline-block px-3 py-1 rounded-full font-mono text-[11px] font-bold tracking-wider uppercase",
            style: { backgroundColor: accent + "22", color: accent, border: "1px solid " + accent + "66" }
          }, pData.home.badge),
          h("h1", { className: "text-2xl sm:text-3xl font-bold text-white tracking-tight" }, pData.brandName),
          h("p", { className: "text-sm sm:text-base font-medium text-gray-300" }, pData.roleTitle),
          h("p", { className: "text-xs sm:text-sm font-mono text-gray-400" }, pData.affiliation + " · " + pData.location)
        ),
        h("div", { className: "flex flex-wrap justify-center gap-2 pt-2" },
          links.map(function (item) {
            return h("a", {
              key: item.name,
              href: item.url,
              target: item.url.startsWith("mailto:") ? undefined : "_blank",
              rel: "noopener noreferrer",
              className: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#141926] border border-gray-800 hover:border-gray-600 text-xs font-mono text-gray-200 transition-colors",
              style: { borderRadius: btnRadius }
            },
              h("span", { style: { color: item.color } }, h(SocialIcon, { iconKey: item.iconKey })),
              h("span", null, item.name)
            );
          })
        )
      ),
      h("section", { className: "space-y-4" },
        h("h2", { className: "text-xl font-bold font-mono tracking-tight", style: { color: accent } }, pData.home.bioTitle),
        h("p", { className: "text-base sm:text-lg font-semibold text-white leading-snug" }, pData.home.headline),
        h("div", { className: focusMode ? "space-y-4 text-gray-100" : "space-y-3 text-gray-300 text-sm sm:text-base leading-relaxed" },
          pData.home.bioParagraphs.map(function (p, i) { return h("p", { key: i }, p); })
        )
      ),
      h("section", { className: "space-y-3" },
        h("h3", { className: "text-base font-bold font-mono uppercase tracking-wider", style: { color: accent } }, pData.home.interestsTitle),
        h("div", { className: "space-y-2.5" },
          pData.home.interests.map(function (item, i) {
            return h("div", {
              key: i,
              className: "p-4 bg-[#131824] border border-gray-800/90",
              style: { borderRadius: cardRadius, borderLeft: "4px solid " + accent }
            },
              h("div", { className: "font-semibold text-white" }, item.label),
              h("p", { className: focusMode ? "text-gray-200 mt-1" : "text-sm text-gray-300 mt-1" }, item.detail)
            );
          })
        )
      ),
      h("section", { className: "p-4 bg-[#121622] border border-gray-800/80 space-y-1.5", style: { borderRadius: cardRadius } },
        h("h3", { className: "font-mono text-xs font-bold uppercase tracking-wider", style: { color: accent } }, pData.home.personalNoteTitle),
        h("p", { className: focusMode ? "text-gray-200" : "text-sm text-gray-300 leading-relaxed" }, pData.home.personalNote)
      )
    );
  }

  function CvView({ pData, accent, btnRadius, cardRadius }) {
    return h("div", { className: "space-y-8" },
      h("div", { className: "flex flex-wrap items-center justify-between gap-4" },
        h("div", { className: "space-y-1" },
          h("h1", { className: "text-2xl sm:text-3xl font-bold font-mono", style: { color: accent } }, pData.cv.title),
          h("p", { className: "text-sm sm:text-base text-gray-400" }, pData.cv.subtitle)
        ),
        h("a", {
          href: "./assets/cv.pdf",
          target: "_blank",
          rel: "noopener noreferrer",
          className: "px-4 py-2 font-mono text-xs sm:text-sm font-bold transition-all hover:brightness-125",
          style: { borderRadius: btnRadius, color: "#090B10", backgroundColor: accent }
        }, pData.cv.downloadLabel + " ↓")
      ),
      h("section", { className: "space-y-3" },
        h("h2", { className: "text-sm font-mono font-bold uppercase tracking-wider text-gray-300 border-b border-gray-800 pb-2" }, pData.cv.educationTitle),
        h("div", { className: "space-y-3.5" },
          pData.cv.education.map(function (edu, i) {
            return h("div", {
              key: i,
              className: "p-4 bg-[#131824] border border-gray-800/90 space-y-1",
              style: { borderRadius: cardRadius, borderLeft: "4px solid " + accent }
            },
              h("div", { className: "flex flex-wrap items-center justify-between gap-2" },
                h("h3", { className: "font-bold text-white text-sm sm:text-base" }, edu.degree),
                h("span", { className: "font-mono text-xs text-gray-400" }, edu.period)
              ),
              h("p", { className: "font-mono text-xs", style: { color: accent } }, edu.institution),
              h("p", { className: "text-sm text-gray-300 pt-1" }, edu.details)
            );
          })
        )
      ),
      h("section", { className: "space-y-3" },
        h("h2", { className: "text-sm font-mono font-bold uppercase tracking-wider text-gray-300 border-b border-gray-800 pb-2" }, pData.cv.awardsTitle),
        h("ul", { className: "space-y-2 text-sm text-gray-300" },
          pData.cv.awards.map(function (aw, i) {
            return h("li", { key: i, className: "p-3 bg-[#131824] border border-gray-800/80", style: { borderRadius: cardRadius } }, aw);
          })
        )
      ),
      h("section", { className: "space-y-3" },
        h("h2", { className: "text-sm font-mono font-bold uppercase tracking-wider text-gray-300 border-b border-gray-800 pb-2" }, pData.cv.skillsTitle),
        h("div", { className: "space-y-2.5" },
          pData.cv.skills.map(function (sk, i) {
            return h("div", { key: i, className: "p-4 bg-[#131824] border border-gray-800/80", style: { borderRadius: cardRadius } },
              h("div", { className: "font-mono text-xs font-bold uppercase mb-1", style: { color: accent } }, sk.category),
              h("p", { className: "text-sm text-gray-300 leading-relaxed" }, sk.items)
            );
          })
        )
      )
    );
  }

  function ContactView({ pData, config, accent, btnRadius, cardRadius }) {
    const links = (config && config.socialLinks) || [];
    return h("div", { className: "space-y-6" },
      h("div", { className: "space-y-2" },
        h("h1", { className: "text-2xl sm:text-3xl font-bold font-mono", style: { color: accent } }, pData.contact.title),
        h("p", { className: "text-sm sm:text-base text-gray-400" }, pData.contact.subtitle)
      ),
      h("p", { className: "text-sm sm:text-base text-gray-300 leading-relaxed" }, pData.contact.note),
      h("div", { className: "space-y-3" },
        pData.contact.emails.map(function (em, i) {
          return h("div", {
            key: i,
            className: "p-4 bg-[#131824] border border-gray-800/90 flex flex-wrap items-center justify-between gap-2",
            style: { borderRadius: cardRadius, borderLeft: "4px solid " + accent }
          },
            h("span", { className: "font-mono text-xs text-gray-400 uppercase" }, em.label),
            h("a", { href: "mailto:" + em.value, className: "font-mono text-sm font-bold hover:underline", style: { color: accent } }, em.value)
          );
        }),
        h("div", {
          className: "p-4 bg-[#131824] border border-gray-800/90 flex flex-wrap items-center justify-between gap-2",
          style: { borderRadius: cardRadius, borderLeft: "4px solid " + accent }
        },
          h("span", { className: "font-mono text-xs text-gray-400 uppercase" }, pData.contact.locationLabel),
          h("span", { className: "font-mono text-sm text-white" }, pData.contact.locationValue)
        )
      ),
      h("div", { className: "pt-2 flex flex-wrap gap-2" },
        links.map(function (item) {
          return h("a", {
            key: item.name,
            href: item.url,
            target: item.url.startsWith("mailto:") ? undefined : "_blank",
            rel: "noopener noreferrer",
            className: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#141926] border border-gray-800 hover:border-gray-600 text-xs font-mono text-gray-200 transition-colors",
            style: { borderRadius: btnRadius }
          },
            h("span", { style: { color: item.color } }, h(SocialIcon, { iconKey: item.iconKey })),
            h("span", null, item.name)
          );
        })
      )
    );
  }

  return { HomeView, CvView, ContactView };
})();
