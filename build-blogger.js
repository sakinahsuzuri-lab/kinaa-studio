/*
  Tukar index.html + styles.css -> blogger/blogger-theme.xml (tema Blogger)
  Cara guna:  node build-blogger.js

  PENTING: Blogger tidak boleh simpan video & gambar. Semua fail dalam assets/ dan demo/
  dimuat dari GitHub Pages. Jadi naikkan folder ini ke GitHub dan hidupkan Pages DAHULU,
  kemudian pastikan SITE di bawah sama dengan alamat GitHub Pages anda.
*/
const fs = require("fs");
const path = require("path");

// ====== TUKAR INI jika nama akaun / repo GitHub berbeza ======
const SITE = process.env.KINAA_SITE || "https://sakinahsuzuri-lab.github.io/kinaa-studio/";
// =============================================================

const root = __dirname;
const src = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8").replace(/^﻿/, "");

const between = (s, a, b, from = 0) => {
  const i = s.indexOf(a, from), j = s.indexOf(b, i + a.length);
  if (i < 0 || j < 0) throw new Error(`Tak jumpa ${a} ... ${b}`);
  return s.slice(i + a.length, j);
};
const meta = (re) => (src.match(re) || [])[1] || "";

const title = between(src, "<title>", "</title>").trim();
const desc = meta(/<meta name="description" content="([^"]*)"/);
const ogTitle = meta(/<meta property="og:title" content="([^"]*)"/);
const ogDesc = meta(/<meta property="og:description" content="([^"]*)"/);
const fonts = meta(/<link href="(https:\/\/fonts\.googleapis\.com\/css2[^"]*)"/);
const bodyStart = src.indexOf("<body>") + "<body>".length;
const scriptStart = src.lastIndexOf("<script>");
let body = src.slice(bodyStart, scriptStart).trim();
const js = between(src, "<script>", "</script>", scriptStart).trim();

// --- Alamat relatif -> alamat penuh GitHub Pages ---
const abs = (u) => (/^(https?:|#|mailto:|tel:|data:|\/\/)/i.test(u) ? u : SITE + u.replace(/^\.?\//, ""));
body = body
  .replace(/<!--[\s\S]*?-->/g, "") // buang komen (XML tak benarkan "--" dalam komen)
  .replace(/\b(src|href|poster|data-video|data-poster)="([^"]*)"/g, (m, a, u) => `${a}="${abs(u)}"`)
  .replace(/url\('([^']+)'\)/g, (m, u) => `url('${abs(u)}')`);

// --- HTML -> XHTML ---
const VOID = "img|br|hr|input|meta|link|source|wbr";
const BOOL = "hidden|inert|muted|loop|playsinline|autoplay|controls|defer|async|crossorigin|open|selected|checked|disabled|required|readonly|multiple|autofocus";
const xmlEsc = (s) => s.replace(/&(?!(?:[a-zA-Z][a-zA-Z0-9]*|#\d+|#x[0-9a-fA-F]+);)/g, "&amp;");
const attrEsc = (s) => xmlEsc(s).replace(/'/g, "&apos;");
function toXhtml(html) {
  // tutup tag kosong: <img ...> -> <img .../>
  let h = html.replace(new RegExp(`<(${VOID})(\\b[^>]*?)\\s*/?>`, "gi"), "<$1$2/>");
  // atribut boolean tanpa nilai: muted -> muted="muted" (ulang sampai semua dalam satu tag selesai)
  const boolRe = new RegExp(`(<[a-zA-Z][^>]*?\\s)(${BOOL})(?=[\\s/>])(?!\\s*=)`, "g");
  let prev;
  do { prev = h; h = h.replace(boolRe, '$1$2="$2"'); } while (h !== prev);
  return xmlEsc(h);
}
const cdataSafe = (s, label) => {
  if (s.includes("]]>")) throw new Error(`${label} mengandungi "]]>" — tak boleh masuk CDATA`);
  return s;
};

const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE html>
<html b:css='false' b:defaultwidgetversion='2' b:layoutsVersion='3' b:responsive='true' b:templateVersion='1.0.0' lang='ms' xmlns='http://www.w3.org/1999/xhtml' xmlns:b='http://www.google.com/2005/gml/b' xmlns:data='http://www.google.com/2005/gml/data' xmlns:expr='http://www.google.com/2005/gml/expr'>
<!-- =========================================================
     Tema Kinaa Studio, dijana dari index.html + styles.css oleh build-blogger.js
     Video, gambar & demo dimuat dari: ${SITE}
     Untuk ubah kandungan: edit index.html, jalankan "node build-blogger.js", tampal semula tema ini.
     ========================================================= -->
<head>
<meta charset='UTF-8'/>
<meta content='width=device-width, initial-scale=1' name='viewport'/>
<b:include data='blog' name='all-head-content'/>
<title>${xmlEsc(title)}</title>
<meta content='${attrEsc(desc)}' name='description'/>
<meta content='${attrEsc(ogTitle)}' property='og:title'/>
<meta content='${attrEsc(ogDesc)}' property='og:description'/>
<meta content='${SITE}og-image.jpg' property='og:image'/>
<meta content='1200' property='og:image:width'/>
<meta content='630' property='og:image:height'/>
<meta content='summary_large_image' name='twitter:card'/>
<meta content='#24124A' name='theme-color'/>
<link href='https://fonts.googleapis.com' rel='preconnect'/>
<link crossorigin='anonymous' href='https://fonts.gstatic.com' rel='preconnect'/>
<link href='${attrEsc(fonts)}' rel='stylesheet'/>
<script>//<![CDATA[
document.documentElement.classList.add('js');
//]]></script>
<b:skin><![CDATA[
${cdataSafe(css, "CSS")}
/* sorok elemen lalai Blogger */
.blogger-hidden,#blog-main,.Blog,.navbar,#navbar-iframe{display:none!important}
body{margin:0}
]]></b:skin>
</head>
<body>
${toXhtml(body)}

<div class='blogger-hidden'>
<b:section class='blog-main' id='blog-main' maxwidgets='1' showaddelement='no'>
<b:widget id='Blog1' locked='true' title='Catatan Blog' type='Blog' version='2' visible='true'>
<b:includable id='main'/>
</b:widget>
</b:section>
</div>

<script>//<![CDATA[
${cdataSafe(js, "JS")}
//]]></script>
</body>
</html>
`;

const outDir = process.env.KINAA_OUT || path.join(root, "blogger");
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "blogger-theme.xml");
fs.writeFileSync(outFile, xml, "utf8");
console.log(`Siap: ${outFile} (${(Buffer.byteLength(xml) / 1024).toFixed(1)} KB)`);
console.log(`Aset dimuat dari: ${SITE}`);
