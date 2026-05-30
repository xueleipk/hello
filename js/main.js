/* 纱线汇 前端交互脚本 */
(function () {
  const data = window.YARNHUB || { categories: [], listings: [], regions: [] };
  const catName = (id) => (data.categories.find((c) => c.id === id) || {}).name || id;

  /* ---- 移动端导航 ---- */
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", () => links.classList.toggle("open"));
  }

  /* ---- 首页：数字滚动动画 ---- */
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target)) return;
    const start = performance.now();
    const dur = 1400;
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target).toLocaleString("zh-CN");
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });

  /* ---- 首页：品类卡片 ---- */
  const catGrid = document.getElementById("categoryGrid");
  if (catGrid) {
    catGrid.innerHTML = data.categories
      .map(
        (c) => `
      <a class="cat" href="marketplace.html?cat=${c.id}">
        <div class="icon">${c.icon}</div>
        <h3>${c.name}</h3>
        <p>${c.desc}</p>
        <span class="tag">查看服务商 →</span>
      </a>`
      )
      .join("");
  }

  /* ---- 服务市场页 ---- */
  const listEl = document.getElementById("listings");
  if (listEl) initMarketplace();

  function initMarketplace() {
    const countEl = document.getElementById("resultCount");
    const searchEl = document.getElementById("searchInput");
    const catBox = document.getElementById("catFilters");
    const regionBox = document.getElementById("regionFilters");
    const sortEl = document.getElementById("sortSelect");

    // 渲染筛选项
    catBox.innerHTML = data.categories
      .map(
        (c) => `<label class="filter-item">
          <input type="checkbox" value="${c.id}" data-filter="cat" /> ${c.icon} ${c.name}
        </label>`
      )
      .join("");
    regionBox.innerHTML = data.regions
      .map(
        (r) => `<label class="filter-item">
          <input type="checkbox" value="${r}" data-filter="region" /> ${r}
        </label>`
      )
      .join("");

    // URL 预选品类
    const params = new URLSearchParams(location.search);
    const preCat = params.get("cat");
    if (preCat) {
      const box = catBox.querySelector(`input[value="${preCat}"]`);
      if (box) box.checked = true;
    }

    function selected(name) {
      return Array.from(
        document.querySelectorAll(`input[data-filter="${name}"]:checked`)
      ).map((i) => i.value);
    }

    function render() {
      const q = (searchEl.value || "").trim().toLowerCase();
      const cats = selected("cat");
      const regions = selected("region");

      let rows = data.listings.filter((l) => {
        if (cats.length && !cats.includes(l.cat)) return false;
        if (regions.length && !regions.includes(l.region)) return false;
        if (q) {
          const hay = (l.title + l.company + l.desc + l.tags.join("")).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const sort = sortEl.value;
      if (sort === "rating") rows.sort((a, b) => b.rating - a.rating);
      else if (sort === "orders") rows.sort((a, b) => b.orders - a.orders);

      countEl.textContent = `共 ${rows.length} 个服务`;

      if (!rows.length) {
        listEl.innerHTML = `<div class="empty">没有匹配的服务，试试调整筛选条件。</div>`;
        return;
      }

      listEl.innerHTML = rows
        .map(
          (l) => `
        <article class="listing">
          <div class="listing-top">
            <h3>${l.title}</h3>
            <span class="pill">${catName(l.cat)}</span>
          </div>
          <p class="meta">${l.verified ? "✅ 已核验 · " : ""}${l.company} · ${l.region} · ${l.capacity}</p>
          <p class="desc">${l.desc}</p>
          <div class="chips">${l.tags.map((t) => `<span class="chip">${t}</span>`).join("")}</div>
          <div class="listing-foot">
            <span class="rating">★ ${l.rating} <small>(${l.orders} 单)</small></span>
            <span class="price">${l.price}${l.unit ? `<small> ${l.unit}</small>` : ""}</span>
          </div>
        </article>`
        )
        .join("");
    }

    document.addEventListener("change", (e) => {
      if (e.target.matches("input[data-filter], #sortSelect")) render();
    });
    searchEl.addEventListener("input", render);
    const clearBtn = document.getElementById("clearFilters");
    if (clearBtn)
      clearBtn.addEventListener("click", () => {
        document
          .querySelectorAll("input[data-filter]")
          .forEach((i) => (i.checked = false));
        searchEl.value = "";
        render();
      });

    render();
  }

  /* ---- 表单提交（演示，前端模拟） ---- */
  document.querySelectorAll("form[data-demo-form]").forEach((form) => {
    const catSelect = form.querySelector('select[data-fill="categories"]');
    if (catSelect) {
      catSelect.innerHTML =
        `<option value="">请选择服务品类</option>` +
        data.categories.map((c) => `<option>${c.name}</option>`).join("");
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const alert = form.querySelector(".alert");
      if (alert) {
        alert.classList.remove("hidden");
        alert.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      form.reset();
    });
  });
})();
