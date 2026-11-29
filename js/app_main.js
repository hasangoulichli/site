(function () {
  const h = React.createElement;
  const { useState, useCallback, useMemo } = React;
  const { loadSiteState, getButtonStyle } = window.SiteStore;
  const { playUiTone } = window.SiteAudioIcons;
  const { FrameWrapper } = window.SiteFrameAvatar;
  const { HomeView, CvView, ContactView } = window.SiteViewHomeCv;
  const { PublicationsView, ProjectsView, BlogView, ToolsView } = window.SiteViewResearch;
  const { TeachingView, BeyondView } = window.SiteViewBeyondTeach;

  function App() {
    const { config, profile, beyond, research } = useMemo(loadSiteState, []);
    const theme = config.theme || {};

    const [lang, setLang] = useState(theme.defaultLang || "en");
    const [activeTab, setActiveTab] = useState("home");
    const [focusMode, setFocusMode] = useState(Boolean(theme.defaultFocusMode));
    const [soundEnabled, setSoundEnabled] = useState(false);
    const [fontScale, setFontScale] = useState(theme.defaultFontScale || 105);

    if (!profile.en || !research.en || !beyond.en) {
      return h("div", { className: "max-w-2xl mx-auto mt-20 p-6 rounded-2xl border border-amber-500/40 bg-[#121620] text-center space-y-2" },
        h("h1", { className: "font-mono text-lg text-amber-400 font-bold" }, "Modüler veri dosyaları yükleniyor veya eksik"),
        h("p", { className: "text-sm text-gray-300" }, "data/ klasöründeki tüm .js dosyalarının yüklendiğinden emin olun.")
      );
    }

    const pData = profile[lang] || profile.en;
    const bData = beyond[lang] || beyond.en;
    const rData = research[lang] || research.en;
    const tabs = config.tabs || [];
    const currentTab = tabs.find(function (t) { return t.id === activeTab; }) || tabs[0];
    const accent = currentTab.color;

    const btnRadius = theme.buttonRadius || "0.5rem";
    const cardRadius = theme.cardRadius || "0.75rem";
    const frameRadius = theme.frameRadius || "1.5rem";
    const bgSurface = focusMode ? "#0B0E14" : theme.surfaceMode === "slate" ? "#0D1117" : "#090B10";

    const handleTabClick = useCallback(function (id, idx) {
      setActiveTab(id);
      if (soundEnabled) playUiTone(440 + idx * 35, 0.06);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, [soundEnabled]);

    return h("div", { className: "min-h-screen text-gray-200 pb-16 transition-colors duration-300", style: { backgroundColor: bgSurface } },
      h("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 pt-5" },
        h("header", { className: "mb-6 space-y-3" },
          h("div", { className: "flex flex-wrap items-center justify-between gap-2" },
            h("button", {
              type: "button",
              onClick: function () { handleTabClick("home", 0); },
              className: "px-3 py-1.5 font-mono text-xs md:text-sm font-bold transition-all cursor-pointer " + (activeTab === "home" ? "ring-2 ring-offset-2 ring-offset-[#090B10]" : "hover:brightness-125"),
              style: getButtonStyle(theme, accent, activeTab === "home")
            }, pData.brandName),
            h("div", { className: "flex flex-wrap items-center gap-2" },
              h("button", {
                type: "button",
                onClick: function () { setFocusMode(function (v) { return !v; }); if (soundEnabled) playUiTone(380, 0.07); },
                className: "px-3 py-1.5 font-mono text-xs font-semibold bg-[#121620] border transition-colors cursor-pointer",
                style: { borderRadius: btnRadius, borderColor: focusMode ? accent : "#374151", color: focusMode ? accent : "#E5E7EB" }
              }, focusMode ? pData.controls.focusOn : pData.controls.focusOff),
              h("button", {
                type: "button",
                onClick: function () { setSoundEnabled(function (v) { const n = !v; if (n) playUiTone(620, 0.07); return n; }); },
                className: "px-3 py-1.5 font-mono text-xs font-semibold bg-[#121620] border border-gray-700 hover:border-gray-500 text-gray-200 transition-colors cursor-pointer",
                style: { borderRadius: btnRadius }
              }, soundEnabled ? pData.controls.soundOn : pData.controls.soundOff),
              h("button", {
                type: "button",
                onClick: function () { setLang(function (l) { return l === "en" ? "tr" : "en"; }); if (soundEnabled) playUiTone(680, 0.07); },
                className: "px-3 py-1.5 font-mono text-xs font-bold bg-[#121620] transition-colors cursor-pointer",
                style: { borderRadius: btnRadius, border: "1.5px solid " + accent, color: accent }
              }, pData.controls.langLabel)
            )
          ),
          h("nav", { "aria-label": "Primary Navigation", className: "flex flex-wrap items-center gap-2 pt-1" },
            tabs.map(function (tab, idx) {
              const isActive = activeTab === tab.id;
              return h("button", {
                key: tab.id,
                type: "button",
                onClick: function () { handleTabClick(tab.id, idx); },
                className: "px-3 py-1.5 font-mono text-xs md:text-sm font-bold transition-all cursor-pointer " + (isActive ? "ring-2 ring-offset-2 ring-offset-[#090B10]" : "hover:brightness-125"),
                style: getButtonStyle(theme, tab.color, isActive)
              }, pData.nav[tab.id]);
            })
          )
        ),
        h("main", null,
          h(FrameWrapper, { focusMode, accent, frameRadius, fontScale, onFontScaleChange: setFontScale, lang },
            activeTab === "home" && h(HomeView, { pData, config, accent, focusMode, btnRadius, cardRadius }),
            activeTab === "publications" && h(PublicationsView, { rData, accent, btnRadius, cardRadius }),
            activeTab === "projects" && h(ProjectsView, { rData, accent, focusMode, btnRadius, cardRadius }),
            activeTab === "blog" && h(BlogView, { rData, accent, focusMode, cardRadius }),
            activeTab === "teaching" && h(TeachingView, { pData, accent, focusMode, cardRadius }),
            activeTab === "tools" && h(ToolsView, { rData, accent, focusMode, btnRadius, cardRadius }),
            activeTab === "beyond" && h(BeyondView, { bData, accent, focusMode, cardRadius }),
            activeTab === "cv" && h(CvView, { pData, accent, btnRadius, cardRadius }),
            activeTab === "contact" && h(ContactView, { pData, config, accent, btnRadius, cardRadius })
          )
        ),
        h("footer", { className: "mt-8 text-center font-mono text-xs text-gray-500" },
          "© " + new Date().getFullYear() + " " + pData.brandName + " · " + pData.location
        )
      )
    );
  }

  ReactDOM.createRoot(document.getElementById("root")).render(h(App));
})();
