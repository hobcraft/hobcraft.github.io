// 各アプリの紹介ページで、共通の装飾（pages.css）を読み込み、「ほかのアプリ」の一覧を出す。
// apps.js のデータを使うので、アプリを足せば全ページに自動で出る。
// ページ側は次の1行だけ置く:
//   <div id="other-apps"></div><script src="https://hobcraft.github.io/apps.js"></script><script src="https://hobcraft.github.io/others.js"></script>
(function () {
  var css = document.createElement("link");
  css.rel = "stylesheet"; css.href = "https://hobcraft.github.io/pages.css";
  document.head.appendChild(css);

  var box = document.getElementById("other-apps");
  if (!box || !window.HOBCRAFT_APPS) return;
  var parts = location.pathname.split("/").filter(Boolean);
  var lang = parts.indexOf("en") > -1 ? "en" : "ja";
  var here = parts[0] || "";
  var title = lang === "en" ? "MORE APPS" : "ほかのアプリ";
  var all = lang === "en" ? "All apps →" : "一覧を見る →";
  var home = lang === "en" ? "https://hobcraft.github.io/en/" : "https://hobcraft.github.io/";

  box.className = "other-apps";
  var h = document.createElement("div");
  h.className = "oa-title"; h.textContent = title;
  var row = document.createElement("div");
  row.className = "oa-row";

  window.HOBCRAFT_APPS.forEach(function (app) {
    var d = app[lang];
    if (!d) return;
    if (d.page.split("/")[3] === here) return; // いま見ているアプリは除く
    var a = document.createElement("a");
    a.className = "oa-app"; a.href = d.page;
    var img = document.createElement("img");
    img.src = app.icon; img.alt = ""; img.width = 26; img.height = 26; img.loading = "lazy";
    a.appendChild(img);
    a.appendChild(document.createTextNode(d.name));
    row.appendChild(a);
  });

  var more = document.createElement("a");
  more.className = "oa-all"; more.href = home; more.textContent = all;
  row.appendChild(more);
  box.appendChild(h); box.appendChild(row);
})();
