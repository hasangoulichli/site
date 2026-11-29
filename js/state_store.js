window.SiteStore = (function () {
  function cloneData(obj) {
    return JSON.parse(JSON.stringify(obj || {}));
  }

  function loadSiteState() {
    let config = cloneData(window.SITE_CONFIG);
    let profile = cloneData(window.SITE_PROFILE);
    let beyond = cloneData(window.SITE_BEYOND);
    let research = cloneData(window.SITE_RESEARCH);

    try {
      const dCfg = localStorage.getItem("HG_SITE_CONFIG_DRAFT");
      const dProf = localStorage.getItem("HG_SITE_PROFILE_DRAFT");
      const dBeyond = localStorage.getItem("HG_SITE_BEYOND_DRAFT");
      const dRes = localStorage.getItem("HG_SITE_RESEARCH_DRAFT");
      if (dCfg) config = JSON.parse(dCfg);
      if (dProf) profile = JSON.parse(dProf);
      if (dBeyond) beyond = JSON.parse(dBeyond);
      if (dRes) research = JSON.parse(dRes);
    } catch (_) {}

    return { config, profile, beyond, research };
  }

  function getButtonStyle(theme, color, isActive) {
    const radius = (theme && theme.buttonRadius) || "0.5rem";
    const styleType = (theme && theme.buttonStyle) || "outlined";
    if (styleType === "solid") {
      return {
        backgroundColor: isActive ? color : color + "CC",
        color: "#090B10",
        border: "1.5px solid " + color,
        borderRadius: radius,
        "--tw-ring-color": color
      };
    }
    if (styleType === "tinted") {
      return {
        backgroundColor: isActive ? color + "33" : color + "16",
        color: color,
        border: "1.5px solid " + color,
        borderRadius: radius,
        "--tw-ring-color": color
      };
    }
    return {
      backgroundColor: isActive ? color + "22" : "#121620E6",
      color: color,
      border: "1.5px solid " + color,
      borderRadius: radius,
      "--tw-ring-color": color
    };
  }

  return { cloneData, loadSiteState, getButtonStyle };
})();
