window.AdminBeyondCvModule = (function () {
  const h = React.createElement;

  function moveItem(arr, idx, dir) {
    const target = idx + dir;
    if (target < 0 || target >= arr.length) return;
    const tmp = arr[idx];
    arr[idx] = arr[target];
    arr[target] = tmp;
  }

  function BeyondCvPanel({ profile, beyond, insertPos, editingKey, formState, setFormState, setEditingKey, onSaveProfile, onSaveBeyond }) {
    const beyondGroups = (beyond && beyond.en && beyond.en.groups) || [];
    const eduList = (profile && profile.en && profile.en.cv && profile.en.cv.education) || [];

    function placeItem(arr, item) {
      if (insertPos === "bottom") arr.push(item);
      else arr.unshift(item);
    }

    function handleSaveBeyond(e) {
      e.preventDefault();
      const next = JSON.parse(JSON.stringify(beyond));
      const gIdx = Number(formState.gIdx || 0);
      const enItem = {
        role: formState.enRole || "",
        org: formState.enOrg || "",
        period: formState.enPeriod || "",
        details: formState.enDetails || ""
      };
      const trItem = {
        role: formState.trRole || enItem.role,
        org: formState.trOrg || enItem.org,
        period: formState.trPeriod || enItem.period,
        details: formState.trDetails || enItem.details
      };
      if (typeof editingKey === "string" && editingKey.startsWith("b:")) {
        const parts = editingKey.split(":").map(Number);
        next.en.groups[parts[1]].items[parts[2]] = enItem;
        next.tr.groups[parts[1]].items[parts[2]] = trItem;
      } else {
        placeItem(next.en.groups[gIdx].items, enItem);
        placeItem(next.tr.groups[gIdx].items, trItem);
      }
      onSaveBeyond(next);
      setEditingKey(null);
      setFormState({});
    }

    function handleSaveEdu(e) {
      e.preventDefault();
      const next = JSON.parse(JSON.stringify(profile));
      const enItem = {
        degree: formState.enDegree || "",
        institution: formState.enInst || "",
        period: formState.enPeriod || "",
        details: formState.enDetails || ""
      };
      const trItem = {
        degree: formState.trDegree || enItem.degree,
        institution: formState.trInst || enItem.institution,
        period: formState.trPeriod || enItem.period,
        details: formState.trDetails || enItem.details
      };
      if (typeof editingKey === "string" && editingKey.startsWith("e:")) {
        const idx = Number(editingKey.split(":")[1]);
        next.en.cv.education[idx] = enItem;
        next.tr.cv.education[idx] = trItem;
      } else {
        placeItem(next.en.cv.education, enItem);
        placeItem(next.tr.cv.education, trItem);
      }
      onSaveProfile(next);
      setEditingKey(null);
      setFormState({});
    }

    return h("div", { className: "space-y-8" },
      h("form", { onSubmit: handleSaveBeyond, className: "p-6 rounded-2xl bg-[#111622] border border-gray-800 space-y-3" },
        h("h2", { className: "font-mono text-base font-bold text-pink-400" }, "Araştırma Dışı Kayıt (Ekle / Düzenle)"),
        h("select", {
          value: formState.gIdx || 0,
          onChange: function (e) { setFormState(Object.assign({}, formState, { gIdx: e.target.value })); },
          className: "w-full p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm"
        }, beyondGroups.map(function (g, i) { return h("option", { key: i, value: i }, g.heading); })),
        h("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3" },
          h("input", { placeholder: "Role (EN)", required: true, value: formState.enRole || "", onChange: function (e) { setFormState(Object.assign({}, formState, { enRole: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Görev (TR)", value: formState.trRole || "", onChange: function (e) { setFormState(Object.assign({}, formState, { trRole: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Organization (EN)", value: formState.enOrg || "", onChange: function (e) { setFormState(Object.assign({}, formState, { enOrg: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Kurum (TR)", value: formState.trOrg || "", onChange: function (e) { setFormState(Object.assign({}, formState, { trOrg: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Period (EN)", value: formState.enPeriod || "", onChange: function (e) { setFormState(Object.assign({}, formState, { enPeriod: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Dönem (TR)", value: formState.trPeriod || "", onChange: function (e) { setFormState(Object.assign({}, formState, { trPeriod: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" })
        ),
        h("textarea", { rows: 2, placeholder: "Details (EN)", required: true, value: formState.enDetails || "", onChange: function (e) { setFormState(Object.assign({}, formState, { enDetails: e.target.value })); }, className: "w-full p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
        h("textarea", { rows: 2, placeholder: "Detaylar (TR)", value: formState.trDetails || "", onChange: function (e) { setFormState(Object.assign({}, formState, { trDetails: e.target.value })); }, className: "w-full p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
        h("button", { type: "submit", className: "px-4 py-2 rounded-lg font-mono text-xs font-bold bg-pink-500 text-gray-950 cursor-pointer" }, "Araştırma Dışı Kaydet")
      ),
      beyondGroups.map(function (grp, gIdx) {
        return h("div", { key: gIdx, className: "space-y-2" },
          h("h3", { className: "font-mono text-xs uppercase text-gray-400" }, grp.heading),
          grp.items.map(function (item, iIdx) {
            return h("div", { key: iIdx, className: "p-3.5 rounded-xl bg-[#111622] border border-gray-800 flex items-center justify-between gap-3" },
              h("div", null,
                h("div", { className: "font-bold text-white text-sm" }, item.role),
                h("div", { className: "font-mono text-xs text-pink-400" }, item.org + " · " + item.period)
              ),
              h("div", { className: "flex gap-1.5 shrink-0" },
                h("button", { type: "button", onClick: function () { const n = JSON.parse(JSON.stringify(beyond)); moveItem(n.en.groups[gIdx].items, iIdx, -1); moveItem(n.tr.groups[gIdx].items, iIdx, -1); onSaveBeyond(n); }, className: "px-2 py-1 rounded bg-gray-800 font-mono text-xs cursor-pointer" }, "↑"),
                h("button", { type: "button", onClick: function () { const n = JSON.parse(JSON.stringify(beyond)); moveItem(n.en.groups[gIdx].items, iIdx, 1); moveItem(n.tr.groups[gIdx].items, iIdx, 1); onSaveBeyond(n); }, className: "px-2 py-1 rounded bg-gray-800 font-mono text-xs cursor-pointer" }, "↓"),
                h("button", { type: "button", onClick: function () {
                  const trI = (beyond.tr.groups[gIdx] && beyond.tr.groups[gIdx].items[iIdx]) || item;
                  setEditingKey("b:" + gIdx + ":" + iIdx);
                  setFormState({ gIdx: gIdx, enRole: item.role, trRole: trI.role, enOrg: item.org, trOrg: trI.org, enPeriod: item.period, trPeriod: trI.period, enDetails: item.details, trDetails: trI.details });
                }, className: "px-3 py-1 rounded bg-gray-800 font-mono text-xs text-white cursor-pointer" }, "Düzenle"),
                h("button", { type: "button", onClick: function () { const n = JSON.parse(JSON.stringify(beyond)); n.en.groups[gIdx].items.splice(iIdx, 1); n.tr.groups[gIdx].items.splice(iIdx, 1); onSaveBeyond(n); }, className: "px-2.5 py-1 rounded bg-red-950 font-mono text-xs text-red-300 cursor-pointer" }, "Sil")
              )
            );
          })
        );
      }),
      h("form", { onSubmit: handleSaveEdu, className: "p-6 rounded-2xl bg-[#111622] border border-gray-800 space-y-3" },
        h("h2", { className: "font-mono text-base font-bold text-cyan-400" }, "CV — Eğitim Kaydı (Ekle / Düzenle)"),
        h("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3" },
          h("input", { placeholder: "Degree (EN)", required: true, value: formState.enDegree || "", onChange: function (e) { setFormState(Object.assign({}, formState, { enDegree: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Derece (TR)", value: formState.trDegree || "", onChange: function (e) { setFormState(Object.assign({}, formState, { trDegree: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Institution (EN)", required: true, value: formState.enInst || "", onChange: function (e) { setFormState(Object.assign({}, formState, { enInst: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Kurum (TR)", value: formState.trInst || "", onChange: function (e) { setFormState(Object.assign({}, formState, { trInst: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Period (EN)", value: formState.enPeriod || "", onChange: function (e) { setFormState(Object.assign({}, formState, { enPeriod: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Dönem (TR)", value: formState.trPeriod || "", onChange: function (e) { setFormState(Object.assign({}, formState, { trPeriod: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" })
        ),
        h("textarea", { rows: 2, placeholder: "Details (EN)", value: formState.enDetails || "", onChange: function (e) { setFormState(Object.assign({}, formState, { enDetails: e.target.value })); }, className: "w-full p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
        h("textarea", { rows: 2, placeholder: "Açıklama (TR)", value: formState.trDetails || "", onChange: function (e) { setFormState(Object.assign({}, formState, { trDetails: e.target.value })); }, className: "w-full p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
        h("button", { type: "submit", className: "px-4 py-2 rounded-lg font-mono text-xs font-bold bg-cyan-400 text-gray-950 cursor-pointer" }, "Eğitim Kaydet")
      ),
      h("div", { className: "space-y-2" },
        h("h3", { className: "font-mono text-xs uppercase text-gray-400" }, "CV Eğitim Listesi"),
        eduList.map(function (edu, idx) {
          return h("div", { key: idx, className: "p-3.5 rounded-xl bg-[#111622] border border-gray-800 flex items-center justify-between gap-3" },
            h("div", null,
              h("div", { className: "font-bold text-white text-sm" }, edu.degree),
              h("div", { className: "font-mono text-xs text-cyan-400" }, edu.institution + " · " + edu.period)
            ),
            h("div", { className: "flex gap-1.5 shrink-0" },
              h("button", { type: "button", onClick: function () { const n = JSON.parse(JSON.stringify(profile)); moveItem(n.en.cv.education, idx, -1); moveItem(n.tr.cv.education, idx, -1); onSaveProfile(n); }, className: "px-2 py-1 rounded bg-gray-800 font-mono text-xs cursor-pointer" }, "↑"),
              h("button", { type: "button", onClick: function () { const n = JSON.parse(JSON.stringify(profile)); moveItem(n.en.cv.education, idx, 1); moveItem(n.tr.cv.education, idx, 1); onSaveProfile(n); }, className: "px-2 py-1 rounded bg-gray-800 font-mono text-xs cursor-pointer" }, "↓"),
              h("button", { type: "button", onClick: function () {
                const trE = profile.tr.cv.education[idx] || edu;
                setEditingKey("e:" + idx);
                setFormState({ enDegree: edu.degree, trDegree: trE.degree, enInst: edu.institution, trInst: trE.institution, enPeriod: edu.period, trPeriod: trE.period, enDetails: edu.details, trDetails: trE.details });
              }, className: "px-3 py-1 rounded bg-gray-800 font-mono text-xs text-white cursor-pointer" }, "Düzenle"),
              h("button", { type: "button", onClick: function () { const n = JSON.parse(JSON.stringify(profile)); n.en.cv.education.splice(idx, 1); n.tr.cv.education.splice(idx, 1); onSaveProfile(n); }, className: "px-2.5 py-1 rounded bg-red-950 font-mono text-xs text-red-300 cursor-pointer" }, "Sil")
            )
          );
        })
      )
    );
  }

  return { BeyondCvPanel };
})();
