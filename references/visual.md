# Visual Enhancement 1.5.0

Tambahkan properti `quality` di akar naskah, sejajar dengan `shots`. Untuk proyek lama, biarkan properti ini kosong dengan menghapusnya. Untuk prompt, teks atau video, tambahkan setelah tahap plan ke story.json lalu jalankan QA ulang.

| Pilihan | Hasil |
|---|---|
| tanpa properti | Tampilan v1.4.0 |
| draft | Karakter baru, warna dan tekstur dasar, tanpa bayangan peta kedalaman |
| standard | Menambah detail lingkungan World Builder |
| high | Menambah bump, bayangan 1024, oklusi layar, kabut kedalaman dan pascaproses |
| cinematic | Bayangan 2048, MSAA 4 sampel pada latar, bloom dan kedalaman fokus lebih kuat |

Preset tidak mengubah durasi, frame rate atau resolusi keluaran. Cinematic memerlukan lebih banyak memori GPU. Untuk pratinjau cepat gunakan draft dan lebar 360.

## Contoh minimal

```json
{
  "quality": "high",
  "characters": {"Nara": {"style": "ponytail"}},
  "shots": [{"duration": 2, "world": "house", "time": "morning",
             "actors": [{"name": "Nara", "action": "wave"}]}]
}
```

## Tampilan

- Tekstur warna dan bump dibuat secara deterministik. Material kulit, kain, rambut, kayu, aspal, genteng, bata dan keramik memakai pola berbeda. Kaca dan logam memakai respons cahaya khusus.
- Karakter mempertahankan titik sendi lama. Sudut kepala, bentuk baju, kilau mata, detail telinga, jari, lipatan dan sepatu disesuaikan pada model dasar. Rig khusus genggaman tetap memakai ujung tangan sederhana.
- World Builder menambah tanaman, batu, rak buku, tiang dan kabel. Bayangan PCF, sorot jendela, cahaya tepi karakter dan permukaan bercahaya malam melengkapi bayangan kontak.
- Shader latar menyatukan oklusi, bloom, fokus berbasis kedalaman, gradasi warna dan pemetaan nada. Karakter, subtitle dan dialog tetap tajam. Vignette dan anti-aliasing karakter dipertahankan.
- Awan dan daun bergerak menurut waktu animasi. Jalan hujan memakai refleksi layar dan percikan. Kabut memakai kedalaman. Sinar pagi dan sore cerah disimulasikan dengan sampel kedalaman layar. Refleksi dan sinar ini merupakan pendekatan visual, dengan keterbatasan pada objek di luar kamera.

## Perbandingan dan QA

Jalankan dari folder skill dengan dua direktori proyek baru.

```bash
python3 scripts/ariq.py plan ../lama --json examples/worlds.json
python3 scripts/ariq.py qa ../lama
python3 scripts/ariq.py plan ../baru --json examples/visual.json
python3 scripts/ariq.py qa ../baru
python3 scripts/compare.py ../lama ../baru
```

Baca compare.json dan compare-*.jpg di proyek kedua. Setiap pasangan menempatkan gambar lama di kiri. Opsi --strict menolak perbedaan berkas JPEG apa pun pada uji regresi dengan browser dan GPU yang sama. Untuk hujan dan kabut gunakan [contoh cuaca](../examples/visual-weather.json).

QA memeriksa tekstur, rata-rata luminans gambar, batas kepala dan tubuh di luar close-up, kontak tanah untuk pose berdiri sederhana, serta tumpang tindih tubuh dan properti set. Pemeriksaan memakai batas geometri konservatif dan bisa memberi tanda pada kontak yang disengaja. Pemeriksaan motion per frame tetap aktif. Tinjau juga tangan, rambut, aksesori, proporsi dan pencahayaan lokal pada lembar QA sebelum render.
