window.SiteViewResearch = (function () {
  const h = React.createElement;

  function PublicationsView({ rData, accent, btnRadius, cardRadius }) {
    return h("div", { className: "space-y-8" },
      h("div", { className: "space-y-2" },
        h("h1", { className: "text-2xl sm:text-3xl font-bold font-mono", style: { color: accent } }, rData.publications.title),
        h("p", { className: "text-sm sm:text-base text-gray-400" }, rData.publications.subtitle)
      ),
      rData.publications.sections.map(function (sec, sIdx) {
        return h("section", { key: sIdx, className: "space-y-3" },
          h("h2", { className: "text-sm font-mono font-bold uppercase tracking-wider text-gray-300 border-b border-gray-800 pb-2" }, sec.heading),
          h("div", { className: "space-y-4" },
            sec.items.map(function (pub, pIdx) {
              return h("article", {
                key: pIdx,
                className: "p-4 sm:p-5 bg-[#131824] border border-gray-800/90 space-y-2.5",
                style: { borderRadius: cardRadius, borderLeft: "4px solid " + accent }
              },
                h("span", { className: "inline-block px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold", style: { backgroundColor: accent + "20", color: accent } }, pub.status),
                h("p", { className: "text-sm sm:text-base text-white leading-relaxed" }, pub.citation),
                h("p", { className: "text-xs sm:text-sm text-gray-400" }, pub.role),
                pub.links && pub.links.length > 0 && h("div", { className: "flex flex-wrap gap-2 pt-1" },
                  pub.links.map(function (lnk, lIdx) {
                    return h("a", {
                      key: lIdx,
                      href: lnk.url,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "px-3 py-1 font-mono text-xs font-semibold",
                      style: { borderRadius: btnRadius, color: accent, border: "1px solid " + accent + "88", backgroundColor: accent + "14" }
                    }, lnk.label + " ↗");
                  })
                )
              );
            })
          )
        );
      })
    );
  }

  function ProjectsView({ rData, accent, focusMode, btnRadius, cardRadius }) {
    return h("div", { className: "space-y-7" },
      h("div", { className: "space-y-2" },
        h("h1", { className: "text-2xl sm:text-3xl font-bold font-mono", style: { color: accent } }, rData.projects.title),
        h("p", { className: "text-sm sm:text-base text-gray-400" }, rData.projects.subtitle)
      ),
      h("div", { className: "space-y-5" },
        rData.projects.items.map(function (proj, idx) {
          return h("article", {
            key: idx,
            className: "p-5 bg-[#131824] border border-gray-800/90 space-y-3",
            style: { borderRadius: cardRadius, borderLeft: "4px solid " + accent }
          },
            h("div", { className: "flex flex-wrap items-center justify-between gap-2" },
              h("span", { className: "px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold uppercase", style: { backgroundColor: accent + "20", color: accent } }, proj.status),
              h("span", { className: "font-mono text-xs text-gray-400" }, proj.period)
            ),
            h("h2", { className: "text-lg font-bold text-white" }, proj.title),
            h("p", { className: "font-mono text-xs text-gray-400" }, proj.meta),
            h("p", { className: focusMode ? "text-gray-100" : "text-sm sm:text-base text-gray-300 leading-relaxed" }, proj.summary),
            proj.imageUrl && h("img", { src: proj.imageUrl, alt: proj.title, className: "rounded-lg w-full max-h-72 object-cover border border-gray-800" }),
            proj.audioUrl && h("audio", { controls: true, className: "w-full mt-2" }, h("source", { src: proj.audioUrl })),
            !focusMode && proj.tags && h("div", { className: "flex flex-wrap gap-1.5 pt-1" },
              proj.tags.map(function (tag, tIdx) {
                return h("span", { key: tIdx, className: "px-2.5 py-0.5 rounded-md bg-[#0E121B] border border-gray-800 font-mono text-[11px] text-gray-300" }, tag);
              })
            ),
            proj.links && proj.links.length > 0 && h("div", { className: "flex flex-wrap gap-2 pt-2" },
              proj.links.map(function (lnk, lIdx) {
                return h("a", {
                  key: lIdx,
                  href: lnk.url,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "px-3 py-1 font-mono text-xs font-semibold",
                  style: { borderRadius: btnRadius, color: accent, border: "1px solid " + accent + "88", backgroundColor: accent + "14" }
                }, lnk.label + " ↗");
              })
            )
          );
        })
      )
    );
  }

  function BlogView({ rData, accent, focusMode, cardRadius }) {
    return h("div", { className: "space-y-7" },
      h("div", { className: "space-y-2" },
        h("h1", { className: "text-2xl sm:text-3xl font-bold font-mono", style: { color: accent } }, rData.blog.title),
        h("p", { className: "text-sm sm:text-base text-gray-400" }, rData.blog.subtitle)
      ),
      h("div", { className: "space-y-4" },
        rData.blog.posts.map(function (post, idx) {
          return h("article", {
            key: idx,
            className: "p-5 bg-[#131824] border border-gray-800/90 space-y-2.5",
            style: { borderRadius: cardRadius, borderLeft: "4px solid " + accent }
          },
            h("div", { className: "flex flex-wrap items-center gap-2 font-mono text-xs" },
              h("span", { className: "px-2 py-0.5 rounded", style: { backgroundColor: accent + "20", color: accent } }, post.category),
              h("span", { className: "text-gray-400" }, post.date),
              h("span", { className: "text-gray-500" }, "· " + post.readTime)
            ),
            h("h2", { className: "text-lg font-bold text-white" }, post.title),
            h("p", { className: focusMode ? "text-gray-100" : "text-sm sm:text-base text-gray-300 leading-relaxed" }, post.excerpt),
            post.imageUrl && h("img", { src: post.imageUrl, alt: post.title, className: "rounded-lg w-full max-h-72 object-cover border border-gray-800" }),
            post.audioUrl && h("audio", { controls: true, className: "w-full mt-2" }, h("source", { src: post.audioUrl }))
          );
        })
      )
    );
  }

  function ToolsView({ rData, accent, focusMode, btnRadius, cardRadius }) {
    return h("div", { className: "space-y-7" },
      h("div", { className: "space-y-2" },
        h("h1", { className: "text-2xl sm:text-3xl font-bold font-mono", style: { color: accent } }, rData.tools.title),
        h("p", { className: "text-sm sm:text-base text-gray-400" }, rData.tools.subtitle)
      ),
      h("div", { className: "space-y-4" },
        rData.tools.items.map(function (tool, idx) {
          return h("article", {
            key: idx,
            className: "p-5 bg-[#131824] border border-gray-800/90 space-y-3",
            style: { borderRadius: cardRadius, borderLeft: "4px solid " + accent }
          },
            h("div", { className: "flex flex-wrap items-center justify-between gap-2" },
              h("h2", { className: "text-lg font-bold text-white" }, tool.name),
              h("span", { className: "px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold", style: { backgroundColor: accent + "20", color: accent } }, tool.status)
            ),
            h("p", { className: focusMode ? "text-gray-100" : "text-sm sm:text-base text-gray-300 leading-relaxed" }, tool.description),
            h("div", { className: "flex flex-wrap gap-1.5" },
              (tool.stack || []).map(function (tech, tIdx) {
                return h("span", { key: tIdx, className: "px-2.5 py-0.5 rounded-md bg-[#0E121B] border border-gray-800 font-mono text-[11px] text-gray-300" }, tech);
              })
            ),
            h("div", { className: "pt-1" },
              h("a", {
                href: tool.repoUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-block px-3 py-1 font-mono text-xs font-semibold",
                style: { borderRadius: btnRadius, color: accent, border: "1px solid " + accent + "88", backgroundColor: accent + "14" }
              }, tool.repoLabel + " ↗")
            )
          );
        })
      )
    );
  }

  return { PublicationsView, ProjectsView, BlogView, ToolsView };
})();
