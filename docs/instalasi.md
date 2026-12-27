# Panduan instalasi

Gunakan Linux atau WSL dengan Git, Python 3.10+, Node.js 22 dan npm. Jalankan semua perintah di terminal yang sama. Python hanya memakai pustaka standar. Periksa versi terlebih dahulu.

```bash
git --version
python3 --version
node --version
npm --version
ffmpeg -version
ffprobe -version
```

Pada Debian atau Ubuntu, pasang paket sistem yang belum tersedia. Perintah berikut memerlukan akses administrator. Pasang [Node.js 22](https://nodejs.org/en/download) secara terpisah jika diperlukan.

```bash
sudo apt-get update
sudo apt-get install -y git python3 ffmpeg fonts-dejavu-core
```

## 1. Pilih lokasi

Untuk memasang sebagai skill pribadi di Codex, gunakan lokasi berikut.

```bash
mkdir -p ~/.agents/skills
git clone https://github.com/farhandayeen/ariq-3d-animation.git ~/.agents/skills/ariq-3d-animation
cd ~/.agents/skills/ariq-3d-animation
```

Untuk CLI saja, klon ke folder kerja biasa. Jika sudah mengunduh ZIP, ekstrak dan masuk ke folder yang berisi `SKILL.md` dan `package.json`.

## 2. Siapkan mesin render

```bash
npm ci
npm test
```

Enam pengujian memeriksa naskah contoh, parser, waktu, ekspresi, dan masukan yang tidak valid. Pengujian browser dijalankan terpisah pada langkah 3.

Playwright mencari Chromium di `/usr/bin/chromium` atau Chrome di `/usr/bin/google-chrome`. Jika tidak ada, pasang Chromium Playwright dengan `npx playwright install chromium`. Pada Linux yang belum memiliki dependensi browser, gunakan `npx playwright install --with-deps chromium` dengan izin administrator. Untuk memakai browser khusus, atur `export CHROMIUM=/jalur/ke/chromium`. Browser harus mendukung WebGL2.

## 3. Uji dari awal hingga akhir

Gunakan direktori baru di luar repositori. Pengaturan ini menyimpan keluaran di folder pengguna, terpisah dari skill.

```bash
PROYEK="$HOME/ariq-demo-pertama"
python3 scripts/ariq.py plan "$PROYEK" --json examples/layang.json
python3 scripts/ariq.py qa "$PROYEK"
```

Periksa `qa-000.jpg` dan `qa.json` di folder proyek. Setelah ekspresi, framing, dan properti terlihat benar, buat draf berukuran 360 × 640.

```bash
python3 scripts/ariq.py render "$PROYEK" --width 360 --reviewed
python3 scripts/ariq.py verify "$PROYEK"
```

Hasil contoh berupa `film.mp4` senyap sepanjang empat detik atau 120 frame. Untuk membuat versi 1080 × 1920, jalankan kembali render tanpa `--width 360`. Salin draf dahulu jika ingin menyimpannya karena render menulis ulang hasil di folder yang sama.

## 4. Gunakan dari agen

Muat ulang daftar skill atau mulai sesi baru. Panggil `$ariq-3d-animation` dan jelaskan adegan, durasi, karakter, serta suara yang diinginkan. Lihat [contoh penggunaan](penggunaan.md).

## Pemecahan masalah

| Gejala | Tindakan |
|---|---|
| Folder proyek tidak kosong | Gunakan nama baru untuk plan. Untuk revisi proyek yang ada, edit story.json lalu jalankan qa. |
| Browser gagal dibuka | Periksa CHROMIUM dan instalasi browser Playwright. |
| WebGL tidak tersedia | Gunakan Chromium yang mendukung WebGL2 dan pastikan sistem menyediakan GPU atau perender perangkat lunak. |
| Render meminta QA ulang | Jalankan qa lagi setelah mengubah naskah, sumber audio, atau bundle. |
| Suara terpotong | Bandingkan audioSeconds dengan jumlah durasi shot. Audio mengikuti panjang video. |
| Perubahan kode tidak terlihat | Jalankan npm run build setelah mengubah JavaScript atau poses.json, lalu ulangi QA. |
