window.AdminResearchModule = (function () {
  const h = React.createElement;

  function moveItem(arr, idx, dir) {
    const target = idx + dir;
    if (target < 0 || target >= arr.length) return;
    const tmp = arr[idx];
    arr[idx] = arr[target];
    arr[target] = tmp;
  }

  function ResearchPanel({ research, insertPos, editingKey, formState, setFormState, setEditingKey, onSaveResearch }) {
    const posts = (research && research.en && research.en.blog && research.en.blog.posts) || [];
    const projects = (research && research.en && research.en.projects && research.en.projects.items) || [];

    function placeItem(arr, item) {
      if (insertPos === "bottom") arr.push(item);
      else arr.unshift(item);
    }

    function handleSaveBlog(e) {
      e.preventDefault();
      const next = JSON.parse(JSON.stringify(research));
      const enItem = {
        date: formState.date || "2026",
        category: formState.enCategory || "Field Note",
        title: formState.enTitle || "Untitled",
        excerpt: formState.enExcerpt || "",
        readTime: "3 min note",
        imageUrl: formState.imageUrl || "",
        audioUrl: ""
      };
      const trItem = {
        date: formState.date || "2026",
        category: formState.trCategory || enItem.category,
        title: formState.trTitle || enItem.title,
        excerpt: formState.trExcerpt || enItem.excerpt,
        readTime: "3 dk okuma",
        imageUrl: formState.imageUrl || "",
        audioUrl: ""
      };
      if (typeof editingKey === "string" && editingKey.startsWith("blog:")) {
        const idx = Number(editingKey.split(":")[1]);
        next.en.blog.posts[idx] = enItem;
        next.tr.blog.posts[idx] = trItem;
      } else {
        placeItem(next.en.blog.posts, enItem);
        placeItem(next.tr.blog.posts, trItem);
      }
      onSaveResearch(next);
      setEditingKey(null);
      setFormState({});
    }

    function handleSaveProject(e) {
      e.preventDefault();
      const next = JSON.parse(JSON.stringify(research));
      const tags = (formState.tagsStr || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
      const enItem = {
        title: formState.enProjTitle || "New Project",
        status: formState.enProjStatus || "Ongoing",
        period: formState.enProjPeriod || "",
        meta: formState.enProjMeta || "",
        summary: formState.enProjSummary || "",
        tags: tags,
        links: [],
        imageUrl: "",
        audioUrl: ""
      };
      const trItem = {
        title: formState.trProjTitle || enItem.title,
        status: formState.trProjStatus || "Devam Ediyor",
        period: formState.trProjPeriod || enItem.period,
        meta: formState.trProjMeta || enItem.meta,
        summary: formState.trProjSummary || enItem.summary,
        tags: tags,
        links: [],
        imageUrl: "",
        audioUrl: ""
      };
      if (typeof editingKey === "string" && editingKey.startsWith("proj:")) {
        const idx = Number(editingKey.split(":")[1]);
        next.en.projects.items[idx] = enItem;
        next.tr.projects.items[idx] = trItem;
      } else {
        placeItem(next.en.projects.items, enItem);
        placeItem(next.tr.projects.items, trItem);
      }
      onSaveResearch(next);
      setEditingKey(null);
      setFormState({});
    }

    return h("div", { className: "space-y-8" },
      h("form", { onSubmit: handleSaveBlog, className: "p-6 rounded-2xl bg-[#111622] border border-gray-800 space-y-3" },
        h("h2", { className: "font-mono text-base font-bold text-blue-400" }, "Blog Yazısı (Ekle / Düzenle)"),
        h("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3" },
          h("input", { placeholder: "Title (EN)", required: true, value: formState.enTitle || "", onChange: function (e) { setFormState(Object.assign({}, formState, { enTitle: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Başlık (TR)", value: formState.trTitle || "", onChange: function (e) { setFormState(Object.assign({}, formState, { trTitle: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Category (EN)", value: formState.enCategory || "", onChange: function (e) { setFormState(Object.assign({}, formState, { enCategory: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Kategori (TR)", value: formState.trCategory || "", onChange: function (e) { setFormState(Object.assign({}, formState, { trCategory: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Date (e.g. Nov 2026)", value: formState.date || "", onChange: function (e) { setFormState(Object.assign({}, formState, { date: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Image URL (optional)", value: formState.imageUrl || "", onChange: function (e) { setFormState(Object.assign({}, formState, { imageUrl: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" })
        ),
        h("textarea", { rows: 2, placeholder: "Excerpt (EN)", required: true, value: formState.enExcerpt || "", onChange: function (e) { setFormState(Object.assign({}, formState, { enExcerpt: e.target.value })); }, className: "w-full p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
        h("textarea", { rows: 2, placeholder: "Özet (TR)", value: formState.trExcerpt || "", onChange: function (e) { setFormState(Object.assign({}, formState, { trExcerpt: e.target.value })); }, className: "w-full p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
        h("button", { type: "submit", className: "px-4 py-2 rounded-lg font-mono text-xs font-bold bg-blue-500 text-gray-950 cursor-pointer" }, "Blog Kaydet")
      ),
      h("div", { className: "space-y-2" },
        posts.map(function (p, idx) {
          return h("div", { key: idx, className: "p-3.5 rounded-xl bg-[#111622] border border-gray-800 flex items-center justify-between gap-3" },
            h("div", null, h("div", { className: "font-mono text-xs text-blue-400" }, p.date + " · " + p.category), h("div", { className: "font-bold text-white text-sm" }, p.title)),
            h("div", { className: "flex gap-1.5 shrink-0" },
              h("button", { type: "button", onClick: function () { const n = JSON.parse(JSON.stringify(research)); moveItem(n.en.blog.posts, idx, -1); moveItem(n.tr.blog.posts, idx, -1); onSaveResearch(n); }, className: "px-2 py-1 rounded bg-gray-800 font-mono text-xs cursor-pointer" }, "↑"),
              h("button", { type: "button", onClick: function () { const n = JSON.parse(JSON.stringify(research)); moveItem(n.en.blog.posts, idx, 1); moveItem(n.tr.blog.posts, idx, 1); onSaveResearch(n); }, className: "px-2 py-1 rounded bg-gray-800 font-mono text-xs cursor-pointer" }, "↓"),
              h("button", { type: "button", onClick: function () {
                const trP = research.tr.blog.posts[idx] || p;
                setEditingKey("blog:" + idx);
                setFormState({ date: p.date, enCategory: p.category, trCategory: trP.category, enTitle: p.title, trTitle: trP.title, enExcerpt: p.excerpt, trExcerpt: trP.excerpt, imageUrl: p.imageUrl || "" });
              }, className: "px-3 py-1 rounded bg-gray-800 font-mono text-xs text-white cursor-pointer" }, "Düzenle"),
              h("button", { type: "button", onClick: function () { const n = JSON.parse(JSON.stringify(research)); n.en.blog.posts.splice(idx, 1); n.tr.blog.posts.splice(idx, 1); onSaveResearch(n); }, className: "px-2.5 py-1 rounded bg-red-950 font-mono text-xs text-red-300 cursor-pointer" }, "Sil")
            )
          );
        })
      ),
      h("form", { onSubmit: handleSaveProject, className: "p-6 rounded-2xl bg-[#111622] border border-gray-800 space-y-3" },
        h("h2", { className: "font-mono text-base font-bold text-amber-400" }, "Proje / Çalışma (Ekle / Düzenle)"),
        h("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3" },
          h("input", { placeholder: "Title (EN)", required: true, value: formState.enProjTitle || "", onChange: function (e) { setFormState(Object.assign({}, formState, { enProjTitle: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Başlık (TR)", value: formState.trProjTitle || "", onChange: function (e) { setFormState(Object.assign({}, formState, { trProjTitle: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Status (EN)", value: formState.enProjStatus || "", onChange: function (e) { setFormState(Object.assign({}, formState, { enProjStatus: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Durum (TR)", value: formState.trProjStatus || "", onChange: function (e) { setFormState(Object.assign({}, formState, { trProjStatus: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Period (EN)", value: formState.enProjPeriod || "", onChange: function (e) { setFormState(Object.assign({}, formState, { enProjPeriod: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
          h("input", { placeholder: "Tags (comma-separated)", value: formState.tagsStr || "", onChange: function (e) { setFormState(Object.assign({}, formState, { tagsStr: e.target.value })); }, className: "p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" })
        ),
        h("textarea", { rows: 2, placeholder: "Summary (EN)", required: true, value: formState.enProjSummary || "", onChange: function (e) { setFormState(Object.assign({}, formState, { enProjSummary: e.target.value })); }, className: "w-full p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
        h("textarea", { rows: 2, placeholder: "Özet (TR)", value: formState.trProjSummary || "", onChange: function (e) { setFormState(Object.assign({}, formState, { trProjSummary: e.target.value })); }, className: "w-full p-2.5 rounded-lg bg-[#090B10] border border-gray-700 text-sm" }),
        h("button", { type: "submit", className: "px-4 py-2 rounded-lg font-mono text-xs font-bold bg-amber-500 text-gray-950 cursor-pointer" }, "Proje Kaydet")
      ),
      h("div", { className: "space-y-2" },
        projects.map(function (proj, idx) {
          return h("div", { key: idx, className: "p-3.5 rounded-xl bg-[#111622] border border-gray-800 flex items-center justify-between gap-3" },
            h("div", null, h("div", { className: "font-mono text-xs text-amber-400" }, proj.status + " · " + proj.period), h("div", { className: "font-bold text-white text-sm" }, proj.title)),
            h("div", { className: "flex gap-1.5 shrink-0" },
              h("button", { type: "button", onClick: function () { const n = JSON.parse(JSON.stringify(research)); moveItem(n.en.projects.items, idx, -1); moveItem(n.tr.projects.items, idx, -1); onSaveResearch(n); }, className: "px-2 py-1 rounded bg-gray-800 font-mono text-xs cursor-pointer" }, "↑"),
              h("button", { type: "button", onClick: function () { const n = JSON.parse(JSON.stringify(research)); moveItem(n.en.projects.items, idx, 1); moveItem(n.tr.projects.items, idx, 1); onSaveResearch(n); }, className: "px-2 py-1 rounded bg-gray-800 font-mono text-xs cursor-pointer" }, "↓"),
              h("button", { type: "button", onClick: function () {
                const trProj = research.tr.projects.items[idx] || proj;
                setEditingKey("proj:" + idx);
                setFormState({ enProjTitle: proj.title, trProjTitle: trProj.title, enProjStatus: proj.status, trProjStatus: trProj.status, enProjPeriod: proj.period, trProjPeriod: trProj.period, enProjMeta: proj.meta, trProjMeta: trProj.meta, enProjSummary: proj.summary, trProjSummary: trProj.summary, tagsStr: (proj.tags || []).join(", ") });
              }, className: "px-3 py-1 rounded bg-gray-800 font-mono text-xs text-white cursor-pointer" }, "Düzenle"),
              h("button", { type: "button", onClick: function () { const n = JSON.parse(JSON.stringify(research)); n.en.projects.items.splice(idx, 1); n.tr.projects.items.splice(idx, 1); onSaveResearch(n); }, className: "px-2.5 py-1 rounded bg-red-950 font-mono text-xs text-red-300 cursor-pointer" }, "Sil")
            )
          );
        })
      )
    );
  }

  return { ResearchPanel };
})();
