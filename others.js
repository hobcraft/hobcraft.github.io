// 各アプリの紹介ページで、共通の装飾（pages.css）を読み込み、「ほかのアプリ」の一覧を出す。
// apps.js のデータを使うので、アプリを足せば全ページに自動で出る。
// ページ側は次の1行だけ置く:
//   <div id="other-apps"></div><script src="https://hobcraft.github.io/apps.js"></script><script src="https://hobcraft.github.io/others.js"></script>
(function () {
  var css = document.createElement("link");
  css.rel = "stylesheet"; css.href = "https://hobcraft.github.io/pages.css";
  document.head.appendChild(css);
  if (!document.querySelector("link[rel~=icon]")) {
    var fav = document.createElement("link");
    fav.rel = "icon"; fav.type = "image/svg+xml"; fav.href = "https://hobcraft.github.io/favicon.svg";
    document.head.appendChild(fav);
  }

  var box = document.getElementById("other-apps");
  if (!box || !window.HOBCRAFT_APPS) return;
  var parts = location.pathname.split("/").filter(Boolean);
  var lang = parts.indexOf("en") > -1 ? "en" : "ja";
  var here = parts[0] || "";
  var title = lang === "en" ? "MORE APPS" : "ほかのアプリ";
  var all = lang === "en" ? "All apps →" : "一覧を見る →";
  var home = lang === "en" ? "https://hobcraft.github.io/en/" : "https://hobcraft.github.io/";

  // いま見ているアプリの App Store ボタンを、見出しの下とページの終わりに出す
  var me = null;
  window.HOBCRAFT_APPS.forEach(function (app) {
    var d = app[lang];
    if (d && d.page.split("/")[3] === here) me = { d: d, icon: app.icon, mac: app.platform === "Mac" };
  });
  if (me) {
    var label = lang === "en" ? "Download on the App Store" : "App Store でダウンロード";
    var mk = function (big) {
      var a = document.createElement("a");
      a.className = "store-cta" + (big ? " store-cta-big" : "");
      a.href = me.d.store;
      if (big) {
        var i = document.createElement("img");
        i.src = me.icon; i.alt = ""; i.width = 40; i.height = 40;
        a.appendChild(i);
      }
      a.appendChild(document.createTextNode(label));
      return a;
    };
    var h1 = document.querySelector(".markdown-body h1, h1");
    if (h1) {
      var hi = document.createElement("img");
      hi.className = "title-icon"; hi.src = me.icon; hi.alt = ""; hi.width = 64; hi.height = 64;
      h1.insertBefore(hi, h1.firstChild);
      var p = h1.nextElementSibling;
      var top = mk(false);
      (p && p.tagName === "P" ? p : h1).insertAdjacentElement("afterend", top);
      // スクショ（site-shots.sh が作る shots/<キー>/<言語>/1.jpg〜 と shots.js）
      var sj = document.createElement("script");
      sj.src = "https://hobcraft.github.io/shots.js";
      sj.onload = function () {
        var n = ((window.HOBCRAFT_SHOTS || {})[here] || {})[lang];
        if (!n) return;
        // 古い pages.css がスマホに残っていても1枚ずつになるよう、スマホ用の規則はここからも入れる（pages.css と同じ内容）
        var st = document.createElement("style");
        st.textContent = ".shots-count,.shots-nav{display:none}@media (max-width:719px){.shots{display:block!important;overflow:visible!important;text-align:center;position:relative;padding:8px 0 4px;-webkit-tap-highlight-color:transparent}.shots-nav{display:flex;position:absolute;top:50%;transform:translateY(-50%);width:40px;height:40px;border-radius:50%;border:0;padding:0;align-items:center;justify-content:center;background:rgba(255,255,255,.92);color:#0f1a33;box-shadow:0 2px 10px rgba(15,26,51,.3);cursor:pointer;z-index:2}.shots-nav svg{width:20px;height:20px}.shots-nav.prev{left:2px}.shots-nav.next{right:2px}.shots img{display:none!important;margin:0 auto;width:min(82vw,340px)!important;max-width:100%!important}.shots img.cur{display:block!important}.shots-mac img{width:100%!important}.shots-count{display:block;text-align:center;font-size:.85rem;color:#5b6784;margin:.2rem 0 .4rem}}";
        document.head.appendChild(st);
        var wrap = document.createElement("div");
        wrap.className = "shots" + (me.mac ? " shots-mac" : "");
        for (var k = 1; k <= n; k++) {
          var im = document.createElement("img");
          im.src = "https://hobcraft.github.io/shots/" + here + "/" + lang + "/" + k + ".jpg";
          im.alt = ""; if (k === 1) im.className = "cur";
          wrap.appendChild(im);
        }
        // スマホ（幅 719px 以下）は1枚ずつ表示。左右の矢印（キーボードの左右キーも）で前後へ、端はぐるっと回る。広い画面は全部並ぶので何も変わらない
        var cnt = document.createElement("p");
        cnt.className = "shots-count"; cnt.setAttribute("aria-live", "polite");
        var cur = 0;
        function show(i) {
          var ims = wrap.querySelectorAll("img");
          cur = (i + ims.length) % ims.length;
          for (var j = 0; j < ims.length; j++) ims[j].className = j === cur ? "cur" : "";
          cnt.textContent = (cur + 1) + " / " + ims.length;
        }
        function nav(cls, label, path, d) {
          var b = document.createElement("button");
          b.type = "button"; b.className = "shots-nav " + cls; b.setAttribute("aria-label", label);
          b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="' + path + '"/></svg>';
          b.addEventListener("click", function () { show(cur + d); });
          wrap.appendChild(b);
        }
        nav("prev", lang === "en" ? "Previous screenshot" : "前のスクリーンショット", "M15 5l-7 7 7 7", -1);
        nav("next", lang === "en" ? "Next screenshot" : "次のスクリーンショット", "M9 5l7 7-7 7", 1);
        show(0);
        wrap.tabIndex = 0;
        wrap.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { e.preventDefault(); show(cur + 1); } else if (e.key === "ArrowLeft") { e.preventDefault(); show(cur - 1); } });
        var note = document.createElement("p");
        note.className = "shots-note";
        var a = document.createElement("a"); a.href = me.d.store; a.textContent = "App Store";
        if (lang === "en") { note.append("See more screens on the ", a, "."); }
        else { note.append("ほかの画面は ", a, " で見られます。"); }
        top.insertAdjacentElement("afterend", note);
        top.insertAdjacentElement("afterend", cnt);
        top.insertAdjacentElement("afterend", wrap);
      };
      document.head.appendChild(sj);
    }
    // 紹介動画（apps.js の video）。押すまで YouTube とは通信しない（表紙はこのサイトの画像）
    var h2 = document.querySelector(".markdown-body h2, h2");
    if (me.d.video && /^[\w-]{11}$/.test(me.d.video) && h2) {
      var vt = document.createElement("h2");
      vt.textContent = lang === "en" ? "Video" : "動画で見る";
      var vb = document.createElement("button");
      vb.type = "button"; vb.className = "app-video";
      vb.setAttribute("aria-label", lang === "en" ? "Play the video (YouTube)" : "動画を再生（YouTube）");
      var vi = document.createElement("img");
      vi.src = "https://hobcraft.github.io/videos/" + me.d.video + ".jpg"; vi.alt = ""; vi.loading = "lazy";
      vb.appendChild(vi);
      vb.addEventListener("click", function () {
        var f = document.createElement("iframe");
        f.className = "app-video"; f.tabIndex = 0; f.title = me.d.name; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        f.referrerPolicy = "strict-origin-when-cross-origin"; f.allowFullscreen = true;
        f.src = "https://www.youtube-nocookie.com/embed/" + me.d.video + "?autoplay=1&playsinline=1&rel=0";
        vb.replaceWith(f); f.focus();
      });
      var vn = document.createElement("p");
      vn.className = "shots-note app-video-note";
      vn.textContent = lang === "en" ? "Plays from YouTube when you press it." : "押すと YouTube の動画を再生します（音が出ます）。";
      h2.before(vt, vb, vn);
    }
    box.parentNode.insertBefore(mk(true), box);
  }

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
