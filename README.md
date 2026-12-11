# Kinaa Studio — Landing Page

Laman statik (HTML + CSS + sedikit JavaScript). Tiada pakej npm. Terbit di GitHub Pages, kemudian boleh ditukar ke tema Blogger.

## Fail
- `index.html` — semua kandungan halaman (hero, hasil kerja, pakej, add-on, FAQ, CTA).
- `styles.css` — reka bentuk mobile-first (ungu malam, krim, aksen coral/emas).
- `og-image.jpg` — gambar preview 1200×630 bila pautan dikongsi di WhatsApp/Facebook (Promo RM250, asal RM350).
- `demo/katering/index.html` — salinan landing page Katering Aisyah Empire (dari `Desktop\katering`). Ia dimainkan hidup dalam telefon di bahagian Hasil Kerja dan menatal sendiri. Gambarnya dimuat dari jsDelivr, jadi perlu internet. **Jika awak ubah halaman katering asal, salin semula fail itu ke sini.**
- `demo/live.html` — pembungkus yang menatal demo sendiri (supaya berfungsi juga di Blogger).
- `build-blogger.js` → `blogger/blogger-theme.xml` — tema Blogger (jalankan `node build-blogger.js`).
- `.nojekyll`, `.gitignore` — fail kecil untuk GitHub Pages.
- `assets/` — hasil kerja sebenar Kinaa (video 540×960 H.264, 1.4–4.7 MB setiap satu, bawah had 25 MB Cloudflare Pages):
  | Fail | Sumber asal (dalam Downloads / Desktop) |
  |---|---|
  | `hero-reel.mp4` + `.jpg` (latar hero & penutup, senyap) | Montaj 17 saat tanpa kapsyen dari `Video2`, `Video3`, `Video4_V1_preview.mp4` dan video aksi |
  | `video-sambal-asrama.mp4` (juga butang "Tonton contoh penuh") | `Video2_V1_preview.mp4` |
  | `video-titanx.mp4` | `titanx-scene-1-no-watermark.mp4` |
  | `video-kopi-majlis.mp4` | `Video3_V1_preview.mp4` |
  | `video-aksi.mp4` | `WhatsApp Video 2026-12-11 at 6.44.20 AM.mp4` (asal 360×640) |
  | `video-clone.mp4` | `V7_preview.mp4` — **dipotong pada 18.3 s**, sebelum bahagian "Promo RM20 / RM100 untuk 6 video" |
  | `video-hibah.mp4` | `V1_preview.mp4` |
  | `video-sambal-rindu.mp4` (juga dalam telefon hero desktop) | `Video4_V1_preview.mp4` |
  | `video-yks.mp4` | `YKS 5.mp4` |
  | `video-trex.mp4` | `1000948935.mp4` |
  | `video-ibrah.mp4` | `1 Minit 1 Ibrah Episod 02 gaya kartun.mp4` — 30 saat pertama |
  | `video-diri.mp4` | `Past-Me-vs-Future-Me-Narrated.mp4` (16:9, diletak atas latar kabur) |
  | `video-stem.mp4` | `Kinaa_STEM_Hub_Teaser_V1.mp4` |
  | `portfolio-katering-*.jpg` | Tangkapan skrin telefon `Desktop\katering\index.html` (Katering Aisyah Empire) |

## Lihat preview
Paling tepat: buka melalui alamat web (GitHub Pages selepas terbit). Jika klik dua kali `index.html`, semuanya
berfungsi kecuali demo hidup tidak menatal sendiri (pelayar menyekat fail tempatan).

## Alamat sekarang
- Blog (untuk dikongsi): https://kinaastudio.blogspot.com/
- GitHub Pages (simpan video, gambar & demo): https://sakinahsuzuri-lab.github.io/kinaa-studio/
- Repo: https://github.com/sakinahsuzuri-lab/kinaa-studio

## Langkah 1 — Naikkan ke GitHub & hidupkan GitHub Pages (percuma)
1. Log masuk GitHub → **New repository** → nama: `kinaa-studio` → **Public** → **Create repository**.
   (Jika guna nama lain, tukar alamat dalam `build-blogger.js` (SITE) dan `og:image` dalam `index.html`.)
2. Dalam repo kosong itu, klik **uploading an existing file**. Seret **semua isi folder ini**
   (`index.html`, `styles.css`, `og-image.jpg`, `.nojekyll`, folder `assets/`, `demo/`, `blogger/`, dll.) → **Commit changes**.
   Had GitHub: 25 MB satu fail, 100 fail satu kali muat naik — folder ini ~31 MB, 35+ fail, setiap fail bawah 5 MB.
   (Jika fail bermula dengan titik seperti `.nojekyll` tak kelihatan dalam Explorer, hidupkan View → Hidden items.)
3. Repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → **Save**.
4. Tunggu 1–2 minit. Laman siap di: `https://sakinahsuzuri-lab.github.io/kinaa-studio/`
   Uji: video bermain, butang WhatsApp, demo katering menatal sendiri.

## Langkah 2 — Tukar ke Blogger (macam katering)
1. Pastikan Langkah 1 siap dan laman GitHub Pages sudah dibuka dengan betul (Blogger ambil video & gambar dari situ).
2. Jika ada perubahan pada `index.html` / `styles.css`, jalankan: `node build-blogger.js`
   → fail baharu `blogger/blogger-theme.xml`.
3. Blogger → pilih blog → **Tema** → anak panah sebelah **Sesuaikan** → **Edit HTML**.
4. Padam semua kod lama, tampal **seluruh** isi `blogger/blogger-theme.xml` → **Simpan**.
5. Buka blog anda. Jika video atau gambar tak keluar, semak alamat GitHub Pages dalam Langkah 1.

Nota Blogger: demo hidup menatal melalui `demo/live.html` di GitHub Pages — sebab itu ia berfungsi walaupun blog di blogspot.com.

## Selepas terbit
1. **Gambar preview WhatsApp:** sudah ditetapkan ke `https://sakinahsuzuri-lab.github.io/kinaa-studio/og-image.jpg`.
   WhatsApp simpan preview lama untuk sementara — uji dengan menghantar pautan kepada diri sendiri.
2. **Kira pelawat:** Blogger → **Statistik** menunjukkan bilangan pelawat (bukan bilangan klik WhatsApp).
   Untuk anggaran klik, bandingkan pelawat dengan mesej WhatsApp yang masuk (mesej Launch bermula "Hai Kinaa Studio, saya berminat…").
## Tukar atau tambah video
Dalam `index.html`, cari bahagian `<!-- Video AI sebenar -->`. Salin satu blok `<figure class="reel-item">`, tukar `src`, `poster` dan kapsyen.
Video untuk butang "Tonton contoh penuh" ditetapkan pada `data-video` butang `.watch-btn` di hero.

## Nota
- Video main senyap bila kelihatan dan berhenti bila keluar skrin; butang 🔇 menghidupkan suara (satu video pada satu masa).
- Butang "Tonton contoh penuh" membuka pemain video dengan suara dan butang tempah.
- Muzik latar: dijana terus oleh pelayar (Web Audio), jadi tiada fail muzik dan tiada isu hak cipta. Ia hanya bermain bila pengunjung tekan butang 🎵 (pelayar menyekat bunyi automatik), dan berhenti sendiri bila video dihidupkan suaranya.
- Fon "Plus Jakarta Sans" dimuat dari Google Fonts. Jika tiada internet, fon sistem digunakan.
- Pengguna yang memilih "kurangkan gerakan" tidak melihat animasi; video dipaparkan dengan butang main biasa.

## Perkara yang perlu awak sahkan sebelum terbit
- Pelanggan yang videonya dipaparkan (Tasha — Sambal Garing Bilis / te.coffeee, hibah, YKS, klon digital) tahu karya mereka dijadikan contoh.
- `video-diri.mp4` ada ikon kecil ✦ di bucu kanan bawah dari alat penjana asal.
- Bahagian "Sebelum & selepas" masih ilustrasi dan dilabel "Contoh konsep".
- Bahagian "Bayangkan esok pagi…" memaparkan mesej WhatsApp **bayangan** (dilabel begitu), bukan mesej pelanggan sebenar.
- Bahagian "Kenapa boleh yakin" hanya guna fakta yang boleh disemak (12 video, 1 demo hidup, harga RM250). Bila ada testimoni sebenar (dengan izin), boleh ditambah di situ.
- Tiada testimoni, statistik, tarikh tamat promosi atau tempoh siap — sengaja tidak direka.
- Harga add-on tidak dipaparkan (butang "Tanya harga" ke WhatsApp).
- Harga: **Promo RM250**, harga asal RM350 dipotong (Jimat RM100). Mesej WhatsApp Launch berbunyi "…Promo Pakej Launch RM250…". Bila promo tamat, cari `RM250` dalam `index.html` dan tukar semula, dan buat semula `og-image.jpg`.
