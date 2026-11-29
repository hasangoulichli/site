(function () {
  const h = React.createElement;
  const { useState } = React;
  const { ThemePanel } = window.AdminThemeModule;
  const { BeyondCvPanel } = window.AdminBeyondCvModule;
  const { ResearchPanel } = window.AdminResearchModule;

  function downloadJs(filename, varName, obj) {
    const body = "// Exported from admin.html\nwindow." + varName + " = " + JSON.stringify(obj, null, 2) + ";\n";
    const blob = new Blob([body], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function AdminApp() {
    const [config, setConfig] = useState(function () {
      try { return JSON.parse(localStorage.getItem("HG_SITE_CONFIG_DRAFT")) || window.SITE_CONFIG; } catch (_) { return window.SITE_CONFIG; }
    });
    const [profile, setProfile] = useState(function () {
      try { return JSON.parse(localStorage.getItem("HG_SITE_PROFILE_DRAFT")) || window.SITE_PROFILE; } catch (_) { return window.SITE_PROFILE; }
    });
    const [beyond, setBeyond] = useState(function () {
      try { return JSON.parse(localStorage.getItem("HG_SITE_BEYOND_DRAFT")) || window.SITE_BEYOND; } catch (_) { return window.SITE_BEYOND; }
    });
    const [research, setResearch] = useState(function () {
      try { return JSON.parse(localStorage.getItem("HG_SITE_RESEARCH_DRAFT")) || window.SITE_RESEARCH; } catch (_) { return window.SITE_RESEARCH; }
    });

    const [activePanel, setActivePanel] = useState("theme");
    const [insertPos, setInsertPos] = useState("top");
    const [editingKey, setEditingKey] = useState(null);
    const [formState, setFormState] = useState({});
    const [statusMsg, setStatusMsg] = useState("");

    function ping(msg) {
      setStatusMsg(msg);
      setTimeout(function () { setStatusMsg(""); }, 3000);
    }

    function saveAllDrafts(cfg, prof, byd, res) {
      localStorage.setItem("HG_SITE_CONFIG_DRAFT", JSON.stringify(cfg));
      localStorage.setItem("HG_SITE_PROFILE_DRAFT", JSON.stringify(prof));
      localStorage.setItem("HG_SITE_BEYOND_DRAFT", JSON.stringify(byd));
      localStorage.setItem("HG_SITE_RESEARCH_DRAFT", JSON.stringify(res));
      ping("Taslak kaydedildi. index.html sayfasını yenileyerek görebilirsin.");
    }

    function resetAllDrafts() {
      ["HG_SITE_CONFIG_DRAFT", "HG_SITE_PROFILE_DRAFT", "HG_SITE_BEYOND_DRAFT", "HG_SITE_RESEARCH_DRAFT"].forEach(function (k) { localStorage.removeItem(k); });
      setConfig(window.SITE_CONFIG);
      setProfile(window.SITE_PROFILE);
      setBeyond(window.SITE_BEYOND);
      setResearch(window.SITE_RESEARCH);
      setEditingKey(null);
      setFormState({});
      ping("Taslaklar sıfırlandı.");
    }

    return h("div", { className: "max-w-5xl mx-auto px-4 sm:px-6 pt-6 space-y-6" },
      h("header", { className: "p-5 rounded-2xl bg-[#111622] border border-gray-800 flex flex-wrap items-center justify-between gap-4" },
        h("div", null,
          h("span", { className: "font-mono text-xs text-emerald-400 uppercase font-bold" }, "Modüler Yönetim Paneli"),
          h("h1", { className: "text-xl sm:text-2xl font-bold text-white" }, "Hasan Goulichli — Admin")
        ),
        h("div", { className: "flex flex-wrap gap-2" },
          h("a", { href: "./index.html", target: "_blank", className: "px-3.5 py-2 rounded-lg font-mono text-xs font-bold bg-emerald-500 text-gray-950" }, "Siteyi Aç ↗"),
          h("button", { type: "button", onClick: resetAllDrafts, className: "px-3.5 py-2 rounded-lg font-mono text-xs font-semibold bg-[#182032] border border-gray-700 text-gray-300 cursor-pointer" }, "Sıfırla")
        )
      ),
      statusMsg && h("div", { className: "p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/50 text-emerald-300 font-mono text-xs" }, statusMsg),
      h("section", { className: "p-4 rounded-2xl bg-[#111622] border border-gray-800 flex flex-wrap items-center justify-between gap-2" },
        h("div", { className: "flex items-center gap-2 text-xs font-mono text-gray-400" },
          h("span", null, "Yeni Kayıt Konumu:"),
          h("select", { value: insertPos, onChange: function (e) { setInsertPos(e.target.value); }, className: "px-2 py-1 rounded bg-[#090B10] border border-gray-700 text-gray-200" },
            h("option", { value: "top" }, "En Üste"),
            h("option", { value: "bottom" }, "En Alta")
          )
        ),
        h("div", { className: "flex flex-wrap gap-2" },
          h("button", { type: "button", onClick: function () { downloadJs("config.js", "SITE_CONFIG", config); }, className: "px-3 py-1.5 rounded-lg font-mono text-xs font-bold bg-amber-500/20 border border-amber-500 text-amber-300 cursor-pointer" }, "config.js ↓"),
          h("button", { type: "button", onClick: function () { downloadJs("beyond_en.js", "SITE_BEYOND", { en: beyond.en }); downloadJs("beyond_tr.js", "SITE_BEYOND", { tr: beyond.tr }); }, className: "px-3 py-1.5 rounded-lg font-mono text-xs font-bold bg-pink-500/20 border border-pink-500 text-pink-300 cursor-pointer" }, "beyond (EN/TR) ↓"),
          h("button", { type: "button", onClick: function () { downloadJs("profile_en.js", "SITE_PROFILE", { en: profile.en }); downloadJs("profile_tr.js", "SITE_PROFILE", { tr: profile.tr }); }, className: "px-3 py-1.5 rounded-lg font-mono text-xs font-bold bg-cyan-500/20 border border-cyan-500 text-cyan-300 cursor-pointer" }, "profile/cv (EN/TR) ↓"),
          h("button", { type: "button", onClick: function () { downloadJs("research_en.js", "SITE_RESEARCH", { en: research.en }); downloadJs("research_tr.js", "SITE_RESEARCH", { tr: research.tr }); }, className: "px-3 py-1.5 rounded-lg font-mono text-xs font-bold bg-blue-500/20 border border-blue-500 text-blue-300 cursor-pointer" }, "research (EN/TR) ↓")
        )
      ),
      h("nav", { className: "flex flex-wrap gap-2" },
        [
          { id: "theme", label: "1. Tasarım & Renk" },
          { id: "beyond_cv", label: "2. Araştırma Dışı & CV" },
          { id: "research", label: "3. Blog & Projeler" }
        ].map(function (tab) {
          return h("button", {
            key: tab.id,
            type: "button",
            onClick: function () { setActivePanel(tab.id); setEditingKey(null); setFormState({}); },
            className: "px-3.5 py-2 rounded-lg font-mono text-xs font-bold cursor-pointer border " + (activePanel === tab.id ? "bg-white text-gray-950 border-white" : "bg-[#121620] text-gray-300 border-gray-800")
          }, tab.label);
        })
      ),
      activePanel === "theme" && h(ThemePanel, {
        config: config,
        onUpdateTheme: function (k, v) { const n = Object.assign({}, config, { theme: Object.assign({}, config.theme, { [k]: v }) }); setConfig(n); saveAllDrafts(n, profile, beyond, research); },
        onUpdateTabColor: function (idx, col) { const tabs = config.tabs.slice(); tabs[idx] = Object.assign({}, tabs[idx], { color: col }); const n = Object.assign({}, config, { tabs: tabs }); setConfig(n); saveAllDrafts(n, profile, beyond, research); }
      }),
      activePanel === "beyond_cv" && h(BeyondCvPanel, {
        profile: profile,
        beyond: beyond,
        insertPos: insertPos,
        editingKey: editingKey,
        formState: formState,
        setFormState: setFormState,
        setEditingKey: setEditingKey,
        onSaveProfile: function (n) { setProfile(n); saveAllDrafts(config, n, beyond, research); },
        onSaveBeyond: function (n) { setBeyond(n); saveAllDrafts(config, profile, n, research); }
      }),
      activePanel === "research" && h(ResearchPanel, {
        research: research,
        insertPos: insertPos,
        editingKey: editingKey,
        formState: formState,
        setFormState: setFormState,
        setEditingKey: setEditingKey,
        onSaveResearch: function (n) { setResearch(n); saveAllDrafts(config, profile, beyond, n); }
      })
    );
  }

  ReactDOM.createRoot(document.getElementById("admin-root")).render(h(AdminApp));
})();
