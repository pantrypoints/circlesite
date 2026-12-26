(() => {
  const script = document.currentScript;
  const input = document.getElementById("search-input");
  const list = document.getElementById("search-results");
  let index;

  // Fetch the index once, on first use; retry later if it fails.
  const load = () =>
    (index ||= fetch(script.dataset.index)
      .then((r) => {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
      .catch((e) => {
        index = undefined;
        throw e;
      }));

  const note = (text) => {
    const li = document.createElement("li");
    li.className = "px-3 py-2 text-slate-600";
    li.textContent = text;
    list.replaceChildren(li);
    list.hidden = false;
  };

  const render = async () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) {
      list.hidden = true;
      return;
    }
    let pages;
    try {
      pages = await load();
    } catch {
      note("Search is unavailable right now.");
      return;
    }
    // Every word must appear in the title or the description.
    const hits = pages.filter((p) => {
      const text = `${p.title} ${p.description}`.toLowerCase();
      return words.every((w) => text.includes(w));
    });
    if (!hits.length) {
      note("No results");
      return;
    }
    list.replaceChildren(
      ...hits.slice(0, 8).map((p) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        const title = document.createElement("strong");
        const desc = document.createElement("span");
        a.className = "block rounded-md px-3 py-2 text-slate-800 hover:bg-teal-100 focus:bg-teal-100";
        title.className = "block";
        desc.className = "block text-sm text-slate-600";
        a.href = p.url;
        title.textContent = p.title;
        desc.textContent = p.description;
        a.append(title, desc);
        li.append(a);
        return li;
      })
    );
    list.hidden = false;
  };

  input.addEventListener("input", render);
  input.addEventListener("focus", render);
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-search]")) list.hidden = true;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") list.hidden = true;
  });
})();
