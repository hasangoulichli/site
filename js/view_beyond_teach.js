window.SiteViewBeyondTeach = (function () {
  const h = React.createElement;

  function TeachingView({ pData, accent, focusMode, cardRadius }) {
    return h("div", { className: "space-y-7" },
      h("div", { className: "space-y-2" },
        h("h1", { className: "text-2xl sm:text-3xl font-bold font-mono", style: { color: accent } }, pData.teaching.title),
        h("p", { className: "text-sm sm:text-base text-gray-400" }, pData.teaching.subtitle)
      ),
      h("section", { className: "p-5 bg-[#131824] border border-gray-800/90 space-y-2", style: { borderRadius: cardRadius, borderLeft: "4px solid " + accent } },
        h("h2", { className: "font-mono text-xs font-bold uppercase tracking-wider", style: { color: accent } }, pData.teaching.philosophyTitle),
        h("p", { className: focusMode ? "text-gray-100" : "text-sm sm:text-base text-gray-300 leading-relaxed" }, pData.teaching.philosophy)
      ),
      h("section", { className: "space-y-3" },
        h("h2", { className: "text-sm font-mono font-bold uppercase tracking-wider text-gray-300 border-b border-gray-800 pb-2" }, pData.teaching.appointmentsTitle),
        h("div", { className: "space-y-4" },
          pData.teaching.courses.map(function (c, idx) {
            return h("div", { key: idx, className: "p-4 sm:p-5 bg-[#131824] border border-gray-800/90 space-y-1.5", style: { borderRadius: cardRadius } },
              h("div", { className: "flex flex-wrap items-center justify-between gap-2" },
                h("span", { className: "font-mono text-xs font-bold px-2.5 py-0.5 rounded-full", style: { backgroundColor: accent + "20", color: accent } }, c.code),
                h("span", { className: "font-mono text-xs text-gray-400" }, c.detail)
              ),
              h("h3", { className: "text-base sm:text-lg font-bold text-white" }, c.name),
              h("p", { className: focusMode ? "text-gray-200" : "text-sm text-gray-300 leading-relaxed" }, c.description)
            );
          })
        )
      ),
      h("section", { className: "p-5 bg-[#131824] border border-gray-800/90 space-y-3", style: { borderRadius: cardRadius } },
        h("h2", { className: "font-mono text-xs font-bold uppercase tracking-wider", style: { color: accent } }, pData.teaching.mentoringTitle),
        h("p", { className: "text-sm text-gray-300" }, pData.teaching.mentoringSummary),
        h("ul", { className: "space-y-1.5 text-sm text-gray-300 list-disc list-inside" },
          pData.teaching.mentoringCourses.map(function (m, i) { return h("li", { key: i }, m); })
        )
      )
    );
  }

  function BeyondView({ bData, accent, focusMode, cardRadius }) {
    if (!bData || !bData.groups) return null;
    return h("div", { className: "space-y-8" },
      h("div", { className: "space-y-2" },
        h("h1", { className: "text-2xl sm:text-3xl font-bold font-mono", style: { color: accent } }, bData.title),
        h("p", { className: "text-sm sm:text-base text-gray-400" }, bData.subtitle)
      ),
      bData.groups.map(function (group, gIdx) {
        return h("section", { key: gIdx, className: "space-y-3" },
          h("div", { className: "border-b border-gray-800 pb-2 space-y-1" },
            h("h2", { className: "text-sm sm:text-base font-mono font-bold uppercase tracking-wider", style: { color: accent } }, group.heading),
            h("p", { className: "text-xs sm:text-sm text-gray-400 italic" }, group.transferable)
          ),
          h("div", { className: "space-y-3.5" },
            group.items.map(function (item, iIdx) {
              return h("article", {
                key: iIdx,
                className: "p-4 sm:p-5 bg-[#131824] border border-gray-800/90 space-y-1.5",
                style: { borderRadius: cardRadius, borderLeft: "4px solid " + accent }
              },
                h("div", { className: "flex flex-wrap items-center justify-between gap-2" },
                  h("h3", { className: "text-base font-bold text-white" }, item.role),
                  h("span", { className: "font-mono text-xs text-gray-400" }, item.period)
                ),
                h("p", { className: "font-mono text-xs", style: { color: accent } }, item.org),
                h("p", { className: focusMode ? "text-gray-200 pt-1" : "text-sm text-gray-300 leading-relaxed pt-1" }, item.details)
              );
            })
          )
        );
      })
    );
  }

  return { TeachingView, BeyondView };
})();
