// apps.js のデータからカードを描く。<body data-lang="ja|en"> を見て言語を決める。
(function () {
  var lang = document.body.dataset.lang === "en" ? "en" : "ja";
  var T = {
    ja: { page: "くわしく", store: "App Store で見る", all: "すべて", support: "サポート", privacy: "プライバシーポリシー" },
    en: { page: "Learn more", store: "View on the App Store", all: "All", support: "Support", privacy: "Privacy Policy" }
  }[lang];
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  var apps = window.HOBCRAFT_APPS.filter(function (a) { return a[lang]; });
  var list = document.getElementById("apps");

  apps.forEach(function (app, i) {
    var d = app[lang];
    var li = el("li", "card");
    li.dataset.platform = app.platform;
    li.style.animationDelay = (i * 60) + "ms";

    var head = el("div", "card-head");
    var img = el("img", "icon");
    img.src = app.icon; img.alt = ""; img.width = 72; img.height = 72; img.loading = "lazy";
    var title = el("div");
    title.appendChild(el("span", "tag tag-" + app.platform.toLowerCase(), app.platform));
    var h2 = el("h2"); var ha = el("a", "card-link", d.name); ha.href = d.page; h2.appendChild(ha);
    title.appendChild(h2);
    var ia = el("a", "icon-link"); ia.href = d.page; ia.setAttribute("aria-label", d.name); ia.appendChild(img);
    head.appendChild(ia); head.appendChild(title);

    var ul = el("ul", "points");
    (d.points || []).forEach(function (p) { ul.appendChild(el("li", null, p)); });

    var links = el("div", "links");
    var s = el("a", "btn btn-primary", T.store); s.href = d.store;
    var p = el("a", "btn", T.page + " →"); p.href = d.page;
    links.appendChild(s); links.appendChild(p);

    // サポート・プライバシーポリシー（紹介ページの下にある）
    var sub = el("div", "sublinks");
    [[d.page + "support/", T.support], [d.page + "privacy/", T.privacy]].forEach(function (l) {
      var a = el("a", null, l[1]); a.href = l[0]; sub.appendChild(a);
    });

    li.appendChild(head);
    li.appendChild(el("p", "desc", d.desc));
    li.appendChild(ul);
    li.appendChild(links);
    li.appendChild(sub);
    list.appendChild(li);
  });

  // iPhone / Mac の絞り込み
  var bar = document.getElementById("filter");
  [T.all, "iPhone", "Mac"].forEach(function (name, i) {
    var count = i === 0 ? apps.length : apps.filter(function (a) { return a.platform === name; }).length;
    // 「iPhone 5」だと機種名に読めるので、数は別の見た目にする
    var b = el("button", i === 0 ? "on" : null, name);
    b.appendChild(el("span", "count", String(count)));
    b.type = "button";
    b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
    b.onclick = function () {
      [].forEach.call(bar.children, function (x) { x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); });
      b.classList.add("on"); b.setAttribute("aria-pressed", "true");
      [].forEach.call(list.children, function (c) {
        c.hidden = i !== 0 && c.dataset.platform !== name;
      });
    };
    bar.appendChild(b);
  });
})();

// ヘッダーの背景に、アプリのアイコンをふわっと流す（装飾。読み上げ対象外）
(function () {
  var hero = document.querySelector(".hero");
  if (!hero || !window.HOBCRAFT_APPS) return;
  var box = document.createElement("div");
  box.className = "floaters"; box.setAttribute("aria-hidden", "true");
  // そのページの言語で出しているアプリだけを、毎回ランダムな順で最大12個
  var lang = document.body.dataset.lang === "en" ? "en" : "ja";
  var list = window.HOBCRAFT_APPS.filter(function (a) { return a[lang]; });
  list.sort(function () { return Math.random() - .5; });
  list = list.slice(0, 12);
  var n = list.length;
  list.forEach(function (app, i) {
    var img = document.createElement("img");
    img.src = app.icon; img.alt = "";
    img.style.left = (6 + (i * 88 / n) + (i % 2 ? 4 : 0)) + "%";
    img.style.animationDuration = (16 + (i * 7) % 9) + "s";
    img.style.animationDelay = (-(i * 2.3) % 16) + "s";
    var s = 36 + (i * 13) % 20; img.style.width = img.style.height = s + "px";
    box.appendChild(img);
  });
  hero.insertBefore(box, hero.firstChild);
})();
