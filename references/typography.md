# Teks dan subtitle 2.8.0

Tambahkan speakerColors pada tingkat proyek dengan nama karakter dan warna #RRGGBB. Aktifkan typography pada shot yang membutuhkan tampilan baru. Shot lain tetap memakai subtitleStyle lama.

```json
{
  "duration": 3,
  "world": "park",
  "actors": [{"name":"Ari","pose":4}],
  "speaker": "Ari",
  "caption": "Aku tahu tempatnya!",
  "typography": {"name":"Ari","location":"Taman kota","mode":"highlight"}
}
```

- title hingga 48 karakter. Untuk kartu pembuka di tengah layar, kosongkan actors dan caption serta hilangkan name.
- name hingga 32 karakter untuk label di atas dialog. location hingga 40 karakter di kiri atas.
- mode plain menampilkan teks penuh. type menampilkan karakter bertahap selama 80% waktu dialog. highlight membagi durasi rata per kata tampilan tanpa analisis suara.
- Warna aksen mengikuti speaker pada cue subtitle, lalu speaker shot. Warna bawaan #ffcd58. Kontras tulisan pada label dan sorotan menyesuaikan warna.
- Teks dibungkus dan diperkecil dengan ruang untuk letterbox dan demoLabel. Periksa wajah dan properti secara visual karena posisi teks tidak mengikuti objek.
- Jika subtitles tersedia, waktunya memakai frame awal inklusif dan akhir eksklusif. Daftar kosong menyembunyikan dialog.

## Demo tanpa MP4

```sh
python3 scripts/ariq.py plan demo280 --json examples/typography.json
python3 scripts/ariq.py studio demo280
```

Buka studio.html. Studio juga menulis dialog.vtt di folder proyek dan project.zip, bersama dialog.srt. WebVTT menyimpan dialog dan waktu saja. Judul, label, warna dan animasi ada pada gambar.
