# Advanced Motion Engine 2.2.0

Gunakan mode ini untuk satu karakter di permukaan datar. Tanpa advanced, shot tetap memakai perilaku sebelumnya. [Contoh lengkap](../examples/advanced-motion.json) dan [galeri](../assets/advanced-motion.jpg).

```json
{
  "duration": 3,
  "world": "studio",
  "motion": "walk",
  "distance": 3.2,
  "advanced": {
    "to": "run",
    "emotion": "happy",
    "load": 0.35,
    "size": 0.9,
    "secondary": 1.1
  },
  "actors": [{"name": "Ari", "prop": "box", "pose": 4}]
}
```

## Mengatur gerakan

1. IK menghitung lutut dan siku dengan dua segmen per anggota gerak. Ketinggian panggul mengikuti jarak kedua pergelangan kaki. Bahu mengikuti kemiringan torso.
2. Saat menapak, posisi sepatu dikunci dalam koordinat dunia. Kaki berikutnya bergerak ke pijakan baru. Lari bergaya kartun mempertahankan minimal satu pijakan.
3. motion menentukan gaya awal walk atau run. to menentukan gaya akhir dalam shot yang sama. Transisi mengubah kecepatan, tinggi langkah, ayunan dan kemiringan secara halus. Durasi dan distance tetap menentukan kecepatan rata-rata. Beri waktu cukup untuk melangkah.
4. load antara 0 dan 1 menurunkan panggul dan mengimbangi beban. Nilai bawaan 0,5 untuk kardus dan 0 untuk lainnya. Nilai ini relatif, bukan satuan kilogram.
5. secondary antara 0 dan 1,5 mengatur ayunan rambut, tepi pakaian dan gantungan. Nilai bawaan 1. Perhitungan memakai fase langkah sehingga urutan akses frame tidak mengubah hasil.
6. size antara 0,75 dan 1,18 mengatur ukuran box, flower atau phone. Kardus memakai dua tangan dan posisi bersama yang dibatasi jangkauan kedua lengan. Tangan kanan membawa bunga atau ponsel. Aksesori lengan khusus seperti jam tangan belum dipasang pada rig ini.
7. Untuk properti set statis, sistem mencoba jalur paralel dengan peralihan halus dan ruang bebas untuk siku. Jalur dapat dimulai dari posisi menyamping bila rintangan dekat titik awal. Periksa lintasan dari awal hingga akhir. Bila kedua sisi tertutup, ubah tata letak. Tabrakan dengan bangunan bawaan diperiksa saat QA. Mode ini belum merencanakan jalur di sekitar NPC bergerak, tangga atau beberapa belokan kompleks.
8. emotion menerima calm, happy, sad, afraid, angry atau tired. Gaya mengubah postur, anggukan kepala, ayunan dan tinggi kaki. Pilih pose atau expression untuk wajah secara terpisah.

Jangan gabungkan dengan living, kendaraan atau aksi berpasangan pada shot yang sama. Untuk duduk, interaksi berpasangan dan berkendara, lihat [panduan fisika](physics.md).

## Uji tanpa MP4

```sh
npm test
python3 scripts/ariq.py plan ../demo-gerak --json examples/advanced-motion.json
python3 scripts/ariq.py studio ../demo-gerak
```

Periksa qa.json, qa-000.jpg dan studio.html. Pratinjau memakai gambar sampel. Uji numerik tests/advanced.cjs mengukur titik referensi kaki dan tangan pada rig uji skala satu. Hasil ini tidak mengukur kontak setiap ruas jari dengan permukaan.
