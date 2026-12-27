## ariq-3d-animation v1.0.0

Rilis stabil pertama untuk membuat animasi kartun vertikal dengan karakter RONA 3D. Demo **Ke mana bintangnya?** menampilkan Ari dan Rin dalam tiga adegan di taman. Video senyap ini dibuat dari [naskah JSON bawaan](https://github.com/farhandayeen/ariq-3d-animation/blob/v1.0.0/examples/layang.json) dan berdurasi 4 detik pada 1080 × 1920, 30 fps.

### Fitur baru

- Susun rencana adegan yang bisa diedit dari prompt, dialog teks, JSON, atau video lokal.
- Atur hingga dua karakter per shot dengan 24 ekspresi, delapan aksi, aksesori, dan properti.
- Pilih lima lingkungan dan enam mode kamera, atau susun objek tambahan lewat JSON.
- Tambahkan caption, trek audio, dan gerak mulut berdasarkan amplitudo suara.
- Periksa frame di Chromium melalui Playwright sebelum render. FFmpeg menghasilkan MP4 H.264 dan memeriksa durasi, jumlah frame, serta kandidat frame beku.

### Instalasi dari aset rilis

Unduh [ariq-3d-animation-v1.0.0.skill.zip](https://raw.githubusercontent.com/farhandayeen/ariq-3d-animation/72461c46fa0bb5071fc11587beb7abac5f386454/ariq-3d-animation-v1.0.0.skill.zip). Siapkan Node.js 22, npm, Python 3.10+, FFmpeg, ffprobe, dan Chromium dengan WebGL2. Untuk pemasangan baru di Codex pada Linux atau WSL, jalankan dari folder unduhan.

```bash
mkdir -p ~/.agents/skills
unzip ariq-3d-animation-v1.0.0.skill.zip -d ~/.agents/skills
cd ~/.agents/skills/ariq-3d-animation
npm ci
npm test
```

Jika Chromium belum tersedia, jalankan `npx playwright install chromium`. Mulai sesi baru dan panggil `$ariq-3d-animation`.

[Panduan instalasi](https://github.com/farhandayeen/ariq-3d-animation/blob/v1.0.0/docs/instalasi.md) · [Contoh penggunaan](https://github.com/farhandayeen/ariq-3d-animation/blob/v1.0.0/docs/penggunaan.md)

### Batasan

Draf dari video memerlukan tinjauan agen atau pengguna untuk menentukan pemeran dan aksi. CLI tidak menyediakan transkripsi suara otomatis. Tanpa sumber audio, hasil render senyap.

Copyright 2026 Farhan Ariq Fedayeen. [Apache License 2.0](https://github.com/farhandayeen/ariq-3d-animation/blob/v1.0.0/LICENSE).
