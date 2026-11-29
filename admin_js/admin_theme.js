window.AdminThemeModule = (function () {
  const h = React.createElement;

  function ThemePanel({ config, onUpdateTheme, onUpdateTabColor }) {
    const theme = (config && config.theme) || {};
    const tabs = (config && config.tabs) || [];

    return h("div", { className: "p-6 rounded-2xl bg-[#111622] border border-gray-800 space-y-6" },
      h("h2", { className: "font-mono text-lg font-bold text-white" }, "Buton Şekilleri, Sayfa Tasarımı ve Sekme Renkleri"),
      h("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4" },
        h("div", { className: "space-y-1.5" },
          h("label", { className: "block font-mono text-xs text-gray-400" }, "Buton Şekli"),
          h("select", {
            value: theme.buttonRadius || "0.5rem",
            onChange: function (e) { onUpdateTheme("buttonRadius", e.target.value); },
            className: "w-full p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm text-white"
          },
            h("option", { value: "0.25rem" }, "Keskin Köşeler (4px)"),
            h("option", { value: "0.5rem" }, "Yuvarlatılmış (8px)"),
            h("option", { value: "9999px" }, "Kapsül / Oval (Tam)")
          )
        ),
        h("div", { className: "space-y-1.5" },
          h("label", { className: "block font-mono text-xs text-gray-400" }, "Buton Dolgu Stili"),
          h("select", {
            value: theme.buttonStyle || "outlined",
            onChange: function (e) { onUpdateTheme("buttonStyle", e.target.value); },
            className: "w-full p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm text-white"
          },
            h("option", { value: "outlined" }, "Koyu Çerçeveli"),
            h("option", { value: "tinted" }, "Renk Tonlu"),
            h("option", { value: "solid" }, "Tam Dolu")
          )
        ),
        h("div", { className: "space-y-1.5" },
          h("label", { className: "block font-mono text-xs text-gray-400" }, "Açılışta Dikkat Modu"),
          h("select", {
            value: String(Boolean(theme.defaultFocusMode)),
            onChange: function (e) { onUpdateTheme("defaultFocusMode", e.target.value === "true"); },
            className: "w-full p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm text-white"
          },
            h("option", { value: "false" }, "KAPALI (PADD Çerçevesi)"),
            h("option", { value: "true" }, "AÇIK (Basamaklı Köşe + 65ch)")
          )
        )
      ),
      h("div", { className: "space-y-3 pt-2 border-t border-gray-800" },
        h("h3", { className: "font-mono text-sm font-bold text-gray-300" }, "Bölüm Renkleri"),
        h("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3" },
          tabs.map(function (tab, idx) {
            return h("div", { key: tab.id, className: "p-3 rounded-xl bg-[#090B10] border border-gray-800 flex items-center justify-between" },
              h("span", { className: "font-mono text-xs font-bold uppercase", style: { color: tab.color } }, tab.id),
              h("input", {
                type: "color",
                value: tab.color,
                onChange: function (e) { onUpdateTabColor(idx, e.target.value); },
                className: "w-8 h-8 rounded cursor-pointer bg-transparent border-0"
              })
            );
          })
        )
      )
    );
  }

  return { ThemePanel };
})();
