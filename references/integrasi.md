# Alur lima skill

Integrasi berbasis tahapan dan berkas perantara. Jika skill sumber terpasang, baca SKILL.md terkait dan gunakan panduannya pada tahap berikut. Implementasi lokal tetap berjalan bila kelima repositori tidak tersedia. Paket ini tidak memasang plugin, mengunduh kode saat rendering atau menggabungkan seluruh isi repositori.

| Panduan dan revisi yang ditinjau | Penerapan lokal | Pemeriksaan agen |
|---|---|---|
| [rea-video](https://github.com/JuneYaooo/rea-video) 497b363 | scripts/plan.py mendeteksi potongan berdasarkan skor perubahan piksel FFmpeg di atas 0,27 dan membuat rentang frame serta warna rata-rata | Cek komposisi, tokoh, emosi, tempo, mood dan cut yang terlewat |
| [claude-video / watch](https://github.com/bradautomates/claude-video/tree/main/skills/watch) 03ceb42 | Keyframe tengah, WAV, subtitle teks bila tersedia, amplitudo per frame, final-*.jpg, cek durasi dan freeze | Dengar dialog, susun transkrip bila perlu, tinjau sinkronisasi hasil |
| [threejs-skills](https://github.com/CloudAI-X/threejs-skills) 9dd1234 | scripts/scene.js dan market.js membangun karakter RONA, shader standar, geometri, lampu dan lingkungan lokal | Nilai kontras, outline, tekstur, kontak dan properti |
| [cinematic-skills](https://github.com/AustinZ21/cinematic-skills) 0e5b3fe | shot-director dan still-to-film memandu pilihan shot, lintasan kamera dan easing | Periksa kontinuitas arah pandang dan bingkai gerak ekstrem |
| [webapp-testing](https://github.com/anthropics/skills/tree/main/skills/webapp-testing) 719bc4d | scripts/browser.cjs menjalankan Chromium Playwright, merekam peringatan, menolak kegagalan WebGL, aset dan JS | Tinjau gambar dan perbaiki sebelum --reviewed |

## Batas teknis

- Deteksi visual tidak memahami plot. Cut yang berdekatan kurang dari delapan frame, fade dan gerak kamera memerlukan tinjauan agen. Pengenalan ucapan mandiri tidak disertakan. Subtitle gambar perlu transkripsi terpisah.
- Suara diambil dari trek pertama dan dikodekan ulang menjadi AAC, dipotong atau ditambah senyap sesuai panjang film. Gerak bibir mengikuti amplitudo seluruh campuran pada aktor speaker. Musik dapat ikut menggerakkan mulut. Gunakan dialog terisolasi untuk hasil lebih akurat.
- Latar 3D diproyeksikan sekali per shot lalu bergeser dan membesar sedikit. Kamera utama bergerak pada karakter 3D. Bayangan kontak dan kabur latar adalah simulasi. Kontak objek antarkarakter tidak dihitung secara fisik.
- Klip panjang memerlukan ruang untuk satu JPEG per frame dan tenaga CPU/GPU yang cukup. Render memakai waktu berdasarkan indeks frame, tanpa sumber acak di kode animasi. Hasil antarperangkat dapat sedikit berbeda.
