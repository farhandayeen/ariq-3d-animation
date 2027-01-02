# Studio Produksi Terpadu 3.0

Jalankan dari direktori skill setelah instalasi di README. Perintah berikut memeriksa sistem, lalu membangun dua proyek contoh hingga siap ditinjau. Setiap perintah produce juga menjalankan doctor.

```sh
python3 scripts/ariq.py doctor
python3 scripts/ariq.py produce demo --queue examples/production.json
python3 scripts/ariq.py check-package demo/surat/project.zip
```

Buka demo/index.html setelah produksi. Pertahankan struktur folder saat menyalin dasbor. Gunakan filter untuk menemukan kegagalan. Setiap proyek yang siap memiliki Studio mandiri, laporan QA, subtitle dan ZIP. Dasbor adalah cuplikan status, jadi muat ulang untuk melihat perubahan. Angka geometri menghitung frame yang diperiksa tanpa menyimpan gambar. Hanya sampel QA yang tersedia sebagai gambar.

## Proyek tunggal

```sh
python3 scripts/ariq.py produce taman --prompt "Mia berjalan di taman." --preset high
python3 scripts/ariq.py produce surat --json examples/typography.json --preset signature
```

Hasil tunggal ada di subfolder main. Gunakan tepat satu sumber prompt, json, text, video atau beats. Opsi direct, audio, cast, srt, speech, ambience dan [sfx](earshot.md) mengikuti plan. Doctor memeriksa Python, Node, FFmpeg, FFprobe, aset dasar serta Playwright dengan WebGL2. Dependensi suara diuji saat dipakai.

| Preset | Pilihan visual |
|---|---|
| rona | [DNA RONA](rona.md) dengan subtitle Episode 1, pilihan bawaan proyek baru |
| original | Mempertahankan perilaku impor dan visual sebelum preset rona |
| draft | Mengganti cinema dengan quality draft pada salinan proyek |
| high | Mengganti cinema dengan quality high pada salinan proyek |
| signature | Mengaktifkan Ariq Signature dan mempertahankan opsi cinema yang tersedia |

## Antrean dan pemulihan

Berkas antrean berupa daftar JSON. Setiap entri memiliki id unik berisi huruf Latin, angka, tanda hubung atau garis bawah, maksimum 64 karakter, diawali huruf atau angka. Tulis opsi CLI tanpa awalan -- dan gunakan boolean untuk direct. Jalur relatif dihitung dari folder antrean. Proyek dijalankan berurutan. Proyek gagal tidak menghentikan proyek berikutnya. Kode keluar tidak nol menandakan setidaknya satu kegagalan atau kesalahan konfigurasi.

Setelah memperbaiki masukan yang gagal, jalankan lagi dengan folder dan ID yang sama.

```sh
python3 scripts/ariq.py produce demo --queue examples/production.json --resume
```

Pemulihan dimulai dari batas proyek. Pekerjaan yang belum selesai diulang dari awal. Hasil yang selesai digunakan lagi setelah pemeriksaan masukan, opsi, versi skill, ZIP, salinan lokal dan gambar awal. Gunakan folder baru jika proyek yang sudah selesai berubah. Jangan jalankan dua proses di folder yang sama.

report.json mencatat status, kegagalan, jumlah adegan, sampel, frame geometri dan peringatan. check-package memeriksa isi ZIP terhadap SHA-256 dalam manifest serta kelengkapan QA. Pemeriksaan ini tidak membuktikan identitas penerbit. Gunakan hanya paket tepercaya.

Produce berhenti pada tahap peninjauan tanpa MP4. Perintah lama plan, qa, studio, render dan verify tetap tersedia. Persetujuan akhir ada pada peninjau.
