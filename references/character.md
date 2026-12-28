# Advanced Character 1.7.0

Gunakan [galeri](../assets/character.jpg) dan [contoh 18 shot](../examples/character.json). Pengaturan ini opsional dan terpisah dari quality. Pada naskah teks atau video, tambahkan bidang berikut ke story.json setelah tahap plan.

## Contoh satu shot

```json
{
  "quality": "standard",
  "characters": {
    "Nara": {"anatomy":"balanced", "style":"ponytail", "iris":"#257371"}
  },
  "shots": [{
    "world":"park", "duration":3, "camera":"close",
    "actors":[{
      "name":"Nara", "pose":"Menyimak",
      "expression":[
        {"at":0.35,"emotion":"Takjub"},
        {"at":0.72,"emotion":"Terharu","intensity":0.8},
        {"at":1,"emotion":"Senyum ramah"}
      ]
    }]
  }]
}
```

## Tubuh

Pilih anatomy per karakter. soft memperbesar kepala, melembutkan rahang dan mempertahankan lebar pinggang. balanced merampingkan pinggang dan membentuk dagu. athletic memperlebar bahu dengan kepala sedikit lebih kecil. Skala role, tinggi panggul dan panjang jangkauan mengikuti rig asli.

Lengan bebas memiliki siku, telapak, ibu jari dan empat jari yang merenggang saat melambai. Untuk walk dan run dengan tangan kosong, lutut menekuk dan pergelangan menjaga telapak sejajar lantai. Gunakan motion untuk langkah dengan posisi kaki terkunci di dunia. Aksi khusus seperti membawa kardus, memegang panel, mengemudi dan menaiki tangga tetap menggunakan rig kontak masing-masing. Jari individual hanya tersedia pada tangan dasar.

## Wajah

- anatomy atau iris mengaktifkan wajah baru untuk seluruh shot karakter. iris menerima warna #RRGGBB. expression dapat mengaktifkan wajah baru untuk satu shot tanpa mengubah bentuk tubuh.
- pose tetap menerima nama atau nomor 1–24 dari katalog lama. Untuk emotion, gunakan pose lama atau satu dari 12 nama baru di bawah. Kapitalisasi nama baru mengikuti katalog.
- expression berisi 1–32 titik. Nilai at meningkat dari 0 hingga 1 sebagai proporsi durasi shot. Titik pertama boleh sesudah 0, sehingga ekspresi berawal dari pose. Nilai titik terakhir dipertahankan sampai akhir shot.
- intensity dari 0 hingga 1 mencampur keadaan netral dengan emosi tujuan. Nilai bawaan 1. Atur lookAt seperti biasa. Kedipan dan perubahan kecil pandangan mengikuti waktu animasi.
- Biarkan action sleep tanpa expression agar mata tetap terpejam. Gerak bibir tetap memanfaatkan amplitudo suara atau gerak bicara bawaan.

| Kelompok | Nama emotion |
|---|---|
| Tenang dan positif | Netral, Bangga, Mengedip, Terbahak |
| Reaksi | Takjub, Curiga, Kesal, Takut |
| Perasaan dan kondisi | Terharu, Menangis, Gugup, Mengantuk |

## Pemeriksaan tanpa video

```bash
python3 scripts/ariq.py plan ../uji-karakter --json examples/character.json
python3 scripts/ariq.py qa ../uji-karakter
```

Periksa qa.json dan seluruh lembar qa-*.jpg. QA mengambil sampel titik ekspresi selain awal, tengah dan akhir shot. Pemeriksaan pose per frame berlaku untuk anatomy dan expression. Kontak telapak diuji untuk pose dasar idle, wave, walk dan run tanpa properti atau kendaraan. Kontak motion dan Living World menggunakan pengujian khusus sebelumnya.
