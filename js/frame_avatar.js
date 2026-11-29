window.SiteFrameAvatar = (function () {
  const h = React.createElement;
  const { useState } = React;

  function ProfileAvatar({ accent }) {
    const [imgFailed, setImgFailed] = useState(false);
    return h(
      "div",
      {
        className: "relative w-28 h-28 md:w-32 md:h-32 rounded-2xl overflow-hidden shrink-0 flex items-center justify-center bg-[#121620] transition-all duration-300",
        style: { border: "2px solid " + accent, boxShadow: "0 0 24px " + accent + "25" }
      },
      !imgFailed
        ? h("img", {
            src: "./assets/profile.jpg",
            alt: "Hasan Goulichli",
            onError: function () { setImgFailed(true); },
            className: "w-full h-full object-cover"
          })
        : h("div", { className: "flex flex-col items-center justify-center text-center p-2" },
            h("span", { className: "font-mono text-2xl font-bold tracking-wider", style: { color: accent } }, "HG"),
            h("span", { className: "text-[10px] font-mono text-gray-400 mt-1" }, "assets/profile.jpg")
          )
    );
  }

  function FrameWrapper({ focusMode, accent, frameRadius, fontScale, onFontScaleChange, lang, children }) {
    if (focusMode) {
      return h("div", { className: "focus-bay" },
        h("div", { className: "pointer-events-none absolute top-0 left-0 flex flex-col" },
          h("div", { className: "flex items-start" },
            h("div", { className: "w-12 sm:w-20 h-2 rounded-tl-md", style: { backgroundColor: accent } }),
            h("div", { className: "w-6 sm:w-12 h-1 mt-0.5 ml-1 rounded-r-full opacity-70", style: { backgroundColor: accent } })
          ),
          h("div", { className: "w-2 h-12 sm:h-16 rounded-bl-full", style: { backgroundColor: accent } })
        ),
        h("div", { className: "pointer-events-none absolute bottom-0 right-0 flex flex-col items-end" },
          h("div", { className: "w-2 h-12 sm:h-16 rounded-tr-full", style: { backgroundColor: accent } }),
          h("div", { className: "flex items-end" },
            h("div", { className: "w-6 sm:w-12 h-1 mb-0.5 mr-1 rounded-l-full opacity-70", style: { backgroundColor: accent } }),
            h("div", { className: "w-12 sm:w-20 h-2 rounded-br-md", style: { backgroundColor: accent } })
          )
        ),
        h("div", { className: "focus-reader-column mb-6 pb-3 border-b border-gray-800/80 flex items-center justify-between gap-2 text-xs font-mono text-gray-400" },
          h("span", { style: { color: accent } },
            lang === "tr" ? "OKUMA ODAĞI · RAHAT SATIR ARALIĞI (65ch)" : "READER FOCUS · OPTIMAL MEASURE (65ch)"
          ),
          h("div", { className: "flex items-center gap-1.5" },
            h("button", {
              type: "button",
              onClick: function () { onFontScaleChange(Math.max(90, fontScale - 5)); },
              className: "px-2 py-0.5 rounded bg-[#161D2C] border border-gray-700 hover:border-gray-500 text-gray-200 cursor-pointer"
            }, "A-"),
            h("span", { className: "px-1 text-[11px]" }, fontScale + "%"),
            h("button", {
              type: "button",
              onClick: function () { onFontScaleChange(Math.min(125, fontScale + 5)); },
              className: "px-2 py-0.5 rounded bg-[#161D2C] border border-gray-700 hover:border-gray-500 text-gray-200 cursor-pointer"
            }, "A+")
          )
        ),
        h("div", { className: "focus-reader-column", style: { fontSize: fontScale + "%" } }, children)
      );
    }

    return h("div", {
      className: "padd-frame",
      style: {
        borderRadius: frameRadius || "1.5rem",
        border: "1.5px solid " + accent + "66",
        boxShadow: "0 0 36px " + accent + "14"
      }
    },
      h("div", { className: "flex items-center gap-2 mb-6" },
        h("div", { className: "h-2.5 w-10 rounded-full", style: { backgroundColor: accent } }),
        h("div", { className: "h-1.5 flex-1 rounded-full opacity-35", style: { backgroundColor: accent } }),
        h("div", { className: "h-2.5 w-4 rounded-full opacity-80", style: { backgroundColor: accent } }),
        h("div", { className: "h-2.5 w-16 rounded-full", style: { backgroundColor: accent } })
      ),
      h("div", null, children),
      h("div", { className: "flex items-center gap-2 mt-8" },
        h("div", { className: "h-2 w-16 rounded-full", style: { backgroundColor: accent } }),
        h("div", { className: "h-2 w-3 rounded-full opacity-75", style: { backgroundColor: accent } }),
        h("div", { className: "h-1 flex-1 rounded-full opacity-30", style: { backgroundColor: accent } }),
        h("div", { className: "h-2 w-8 rounded-full", style: { backgroundColor: accent } })
      )
    );
  }

  return { ProfileAvatar, FrameWrapper };
})();
