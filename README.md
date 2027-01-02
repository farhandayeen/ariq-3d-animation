# ariq-3d-animation

Versi 3.1.0 menambahkan [peninjauan storyboard dan frame](references/story-review.md).

Proyek baru memakai [DNA RONA 3D](references/rona.md) karya Farhan Ariq Fedayeen. “Ke mana bintangnya?” menjadi patokan visual lintas cerita. Subtitle putih kapital dan label emas mengikuti revisi Episode 1. Tambahkan cue [Earshot](references/earshot.md) untuk Foley dan ambience yang disinkronkan ke timeline.

## Studio Produksi Terpadu 3.0.0

Setelah instalasi, jalankan `python3 scripts/ariq.py produce demo --queue examples/production.json` lalu buka `demo/index.html`. [Panduan](references/production.md) · [Contoh antrean](examples/production.json) · [Dasbor](assets/dashboard.jpg)

Buat animasi kartun 3D vertikal dari prompt, dialog, naskah JSON, atau video referensi. Skill ini memakai karakter RONA dan menghasilkan MP4 H.264 **1080 × 1920 pada 30 fps**. Anda bisa mengedit setiap adegan sebelum merender.

![Ari mencari bintang, Rin menemukannya, lalu Ari melompat gembira di taman](assets/preview.jpg)

*Tiga adegan dari [Ke mana bintangnya?](examples/layang.json), contoh senyap berdurasi empat detik.*

[Instalasi](docs/instalasi.md) · [Contoh penggunaan](docs/penggunaan.md) · [Format JSON](references/format.md) · [Panduan agen](SKILL.md) · [Lisensi](LICENSE)

## Mulai cepat

Siapkan Git, Python 3.10+, Node.js 22, npm, FFmpeg dengan libx264, ffprobe, dan Chromium dengan WebGL2. Untuk penggunaan melalui Codex, ikuti [instalasi sebagai skill pribadi](docs/instalasi.md). Untuk mencoba langsung lewat terminal Linux atau WSL, jalankan perintah berikut.

```bash
git clone https://github.com/farhandayeen/ariq-3d-animation.git
cd ariq-3d-animation
npm ci
npm test
# Jalankan jika Chromium atau Google Chrome belum tersedia
npx playwright install chromium
python3 scripts/ariq.py plan ../demo-ariq --json examples/layang.json --preset original
python3 scripts/ariq.py qa ../demo-ariq
```

Buka `../demo-ariq/qa-000.jpg` untuk memeriksa awal, tengah, dan akhir setiap shot. Jika perlu, sunting `../demo-ariq/story.json` dan ulangi QA. Setelah hasilnya sesuai, lanjutkan ke render.

```bash
python3 scripts/ariq.py render ../demo-ariq --reviewed
python3 scripts/ariq.py verify ../demo-ariq
```

Video tersimpan di `../demo-ariq/film.mp4`. Periksa `final-000.jpg` dan `validation.json` untuk meninjau hasil. Tambahkan `--width 360` pada perintah render untuk membuat draf kecil.

## Pilih sumber cerita

| Sumber | Cara memulai | Hasil tahap perencanaan |
|---|---|---|
| Prompt | [Cerita pantai](examples/prompt.txt) dengan `--prompt` | Draf aksi dan ekspresi dari kata kunci |
| Naskah teks | [Dialog di kelas](examples/dialog.txt) dengan `--text` | Beat, durasi, pemeran, dan dialog |
| JSON | [Wisuda](examples/wisuda.json) dengan `--json` | Shot yang ditentukan langsung, termasuk topi dan fasad bangunan |
| Video lokal | `--video referensi.mp4` | Perkiraan potongan, keyframe, warna, audio dan subtitle teks jika tersedia |

Agen atau pengguna meninjau makna cerita dan mengatur adegan di `story.json`. Gunakan `--sfx` untuk efek Earshot dan `--audio` untuk narasi yang sudah direkam. [Lihat contoh keempat alur](docs/penggunaan.md).

## Ulasan Studio 2.9.0

Cari dialog, tinjau adegan berulang kali dan simpan keputusan serta catatan per frame. [Panduan](references/review.md) · [Tampilan Studio](assets/review.jpg)

## Teks dan subtitle 2.8.0

Aktifkan `typography` per shot. Studio mengekspor dialog WebVTT dan SRT. [Panduan](references/typography.md) · [Contoh](examples/typography.json) · [Galeri](assets/typography.jpg)

## Penyuntingan sinematik 2.7.0

Gunakan tujuh transisi dan letterbox animasi per shot. [Panduan](references/edit.md) · [Contoh JSON](examples/edit.json) · [Galeri](assets/edit.jpg)

## Efek lingkungan 2.6.0

Atur delapan efek per adegan melalui `atmosphere`. [Panduan](references/atmosphere.md) · [Contoh](examples/atmosphere.json) · [Galeri](assets/atmosphere.jpg)

## Cinematic Rendering 2.5.0

Aktifkan `"cinema": {}` untuk memakai Ariq Signature. [Panduan](references/cinematic.md) · [Contoh delapan adegan](examples/cinematic.json) · [Galeri](assets/cinematic.jpg)

## World Builder Pro 2.4.0

Bangun lokasi Indonesia dengan 18 preset, 11 pilihan interior dan 15 model lalu lintas latar. Simpan keadaan setiap lokasi sepanjang cerita. [Panduan](references/world-pro.md) · [Demo 24 adegan](examples/world-pro.json) · [Galeri](assets/world-pro.jpg)

## Facial Intelligence 2.3.0

Aktifkan `"facial": {}` per aktor untuk gerakan wajah 3D, kombinasi emosi, kedipan, arah mata dan reaksi dialog. [Galeri 48 ekspresi](assets/facial.jpg) · [Panduan](references/facial.md) · [Dialog dua karakter](examples/facial-dialogue.json)

## Advanced Motion Engine 2.2.0

Tambahkan `advanced` ke shot walk atau run untuk mengatur perpindahan beban, transisi dan rute di sekitar properti set. [Panduan](references/advanced-motion.md) · [12 contoh](examples/advanced-motion.json) · [Galeri](assets/advanced-motion.jpg)

## Character Evolution 2.1.0

[Dokumentasi](references/evolution.md) · [Katalog 16 adegan](examples/character-evolution.json) · [Galeri karakter](assets/character-evolution.jpg)

Simpan pemeran dalam cast.json dan gunakan kembali lewat --cast. Profil DNA menambahkan tujuh usia, kepala dan rambut parametrik, pakaian, aksesori, serta jari beruas.

## Studio Produksi 2.0.0

Susun [beat dan dialog](examples/studio.json), periksa kontinuitas dan putar storyboard bersuara secara offline. Jalankan `python3 scripts/ariq.py studio PATH` pada proyek hasil plan untuk membuat HTML, SRT dan ZIP proyek tanpa render MP4. Lihat [panduan Studio](references/studio.md).

## Audio Intelligence 1.9.0

Gunakan [panduan audio](references/audio.md) dan [contoh dua pembicara](examples/dialogue.json) untuk menguji suara Indonesia, ekspresi dan gerak bibir tanpa membuat video. Mode rekaman mendukung latar stereo terpisah. Proyek lama tetap memakai jalur sebelumnya.

## Cinematic Director 1.8.0

Atur komposisi dan gerak kamera per shot dengan director. Gunakan --direct pada tahap plan untuk memilih kamera otomatis. Naskah tanpa opsi ini tetap memakai kamera lama.

![Surat untuk Nara, awal dan akhir gerakan kamera](assets/director.jpg)

[Panduan kamera](references/director.md) · [Contoh 12 shot](examples/director.json)

## Advanced Character 1.7.0

Pilih profil tubuh dan atur intensitas emosi pada beberapa titik dalam satu adegan. Naskah lama tetap menggunakan wajah dan anatomi semula.

![Ekspresi dan anatomi RONA](assets/character.jpg)

[Panduan karakter](references/character.md) · [Contoh JSON](examples/character.json)

## Living World 1.6.0

Tambahkan warga, kendaraan, alam bergerak dan interaksi ke lokasi World Builder. Contoh Kampung Nara mencakup enam lokasi baru serta interaksi di rumah, kamar, dapur dan sekolah.

![Pratinjau Living World](assets/living.jpg)

[Panduan](references/living.md) · [Contoh 18 shot](examples/living.json)

## Visual Enhancement 1.5.0

Tambahkan `"quality": "high"` pada akar JSON untuk mengaktifkan material, pencahayaan dan efek kedalaman. Tanpa quality, naskah lama mempertahankan tampilannya.

![Perbandingan enam lokasi sebelum dan sesudah](assets/visual.jpg)

[Panduan preset](references/visual.md) · [12 adegan cinematic](examples/visual.json) · [Hujan dan kabut](examples/visual-weather.json)

## World Builder 1.4.0

Pilih rumah, kamar tidur, dapur, sekolah, jalan raya atau perkotaan dari naskah atau JSON. Sesuaikan warna aksen, tulisan papan dan komposisi kamera per adegan.

![Enam lokasi sebelum dan sesudah karakter masuk](assets/worlds.jpg)

[Rilis dan demo v1.4.0](https://github.com/farhandayeen/ariq-3d-animation/releases/tag/v1.4.0) · [Panduan World Builder](references/world-builder.md) · [Contoh 12 shot](examples/worlds.json)

## Gerak dan kontak 1.3

[Unduh paket dan video demo 14 adegan](https://github.com/farhandayeen/ariq-3d-animation/releases/tag/v1.3.0) · [Changelog](CHANGELOG.md)

Pada adegan motion, bayangan mengikuti sepatu dan roda. Kamera bergerak dalam busur pendek selama interaksi. Hapus demoLabel dari contoh untuk merender tanpa judul dan indikator progres.

Baca [panduan motion](references/physics.md) untuk pijakan kaki, genggaman dinamis, kendaraan bergerak, tabrakan, peralihan pose, gerak rambut dan pakaian, interaksi dua tokoh, serta pemeriksaan geometri otomatis.

~~~sh
python3 scripts/ariq.py plan ../gerak13 --json examples/physics.json
python3 scripts/ariq.py qa ../gerak13
~~~

![Empat belas adegan gerak dan kontak](assets/physics.jpg)

## Animation Behavior Library 1.2

[Petunjuk gerakan dan kendaraan](references/gerak.md) · [Naskah JSON](examples/gerak.json) · [Contoh teks](examples/gerak.txt)

~~~sh
python3 scripts/ariq.py plan ../gerak --json examples/gerak.json
python3 scripts/ariq.py qa ../gerak
~~~

![Gerakan, properti dan kendaraan RONA](assets/gerak.jpg)

## Katalog 1.1

Buka [panduan fitur](references/katalog.md) untuk 9 anggota keluarga, 12 gaya rambut, properti satu atau dua tangan, 5 kendaraan, waktu, cuaca, lokasi dan subtitle SRT. Contoh berikut menghasilkan gambar QA untuk diperiksa sebelum render.

~~~sh
python3 scripts/ariq.py plan ../keluarga --json examples/keluarga.json
python3 scripts/ariq.py qa ../keluarga
~~~

![Contoh anggota keluarga dan kendaraan](assets/keluarga.jpg)

![Dua belas pilihan rambut](assets/rambut.jpg)

## Fitur

- **Karakter RONA** dengan [24 ekspresi](assets/ekspresi.jpg), aksi dan variasi gerak, pilihan warna kulit, pakaian, rambut, dan aksesori. Setiap shot mendukung hingga dua tokoh.
- **Dunia dan kamera** dengan taman, pantai, kelas, pasar, studio, objek geometris tambahan, serta enam pilihan kamera.
- **Audio dan teks** dengan trek suara eksternal, caption, dan gerak mulut berdasarkan amplitudo.
- **Pemeriksaan hasil** melalui Playwright dan FFmpeg untuk error browser, durasi, jumlah frame, dan kandidat frame beku.

[Alur lima skill](references/integrasi.md) menjelaskan peran rea-video, claude-video/watch, threejs-skills, cinematic-skills, dan webapp-testing. Implementasi lokal dapat berjalan tanpa memasang kelima repositori tersebut.

## Pengembangan

Jalankan `npm test` untuk pengujian naskah. Setelah mengubah sumber JavaScript atau preset wajah, jalankan `npm run build` untuk memperbarui `assets/scene.js`. Ulangi QA sebelum render. Lihat [skema JSON](references/story.schema.json) dan [hasil pengujian versi 1.0](references/tests.json).

## Lisensi

Copyright 2026 **Farhan Ariq Fedayeen**. Kode dan aset asli tersedia di bawah [Apache License 2.0](LICENSE). Lihat [NOTICE](NOTICE) untuk atribusi. Three.js dalam bundle mengikuti [lisensi MIT](THREE-LICENSE.txt). Font Anton mengikuti [SIL OFL 1.1](assets/Anton-OFL.txt). Materi referensi dan audio yang Anda masukkan tetap mengikuti izin masing-masing.
