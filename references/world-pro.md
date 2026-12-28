# World Builder Pro 2.4.0

Gunakan worldPro per shot dengan world studio atau hilangkan world agar otomatis memakai studio. Shot lama dengan builder dan living tetap terpisah. Buka [contoh lengkap](../examples/world-pro.json) atau [galeri](../assets/world-pro.jpg).

```json
{
  "characters": {"Ari": {}},
  "shots": [
    {"duration": 2, "actors": [], "worldPro": {"id": "rumah01", "place": "rumah", "floors": 2, "door": true, "awning": true}},
    {"duration": 2, "actors": [{"name": "Ari"}], "worldPro": {"id": "rumah01", "view": "living", "fan": true, "lamp": true}},
    {"duration": 2, "actors": [], "weather": "rain", "worldPro": {"id": "rumah01", "view": "outside", "rain": 0.8, "wind": 0.5, "door": false}}
  ]
}
```

## Pilihan lokasi

| place | view selain outside |
|---|---|
| rumah | living, bath, garage |
| sekolah | class, books, food |
| perpustakaan | books |
| kantin, warteg, bakso | food |
| kelontong | shop |
| puskesmas, polsek | clinic dan office sesuai lokasi |
| musala, stasiun | prayer dan station sesuai lokasi |
| simpang, halte, spbu, kompleks | luar dengan opsi traffic |
| sawah, sungai, taman | luar dengan gerak tanaman, air atau ayunan |

- Isi id dan place pada kunjungan pertama. Atur floors 1–3, roof tile atau flat, sign maksimal 22 karakter dan accent warna heksadesimal pada bangunan. Seed 0–4294967295 mengatur susunan blok kota dan variasi bukit.
- Untuk satu id, pertahankan konfigurasi bangunan. Gunakan reset true bersama place untuk memulai ulang. Ruang dalam dan luar dihubungkan lewat pergantian shot dengan status pintu bersama. Setiap ruang memakai set tersendiri. Tidak ada simulasi berjalan bebas melewati ambang.
- door dan lamp mengubah kondisi pintu dan lampu. awning di luar mengatur kanopi dan fan di dalam mengatur kipas. Perubahan mengikuti durasi shot. Kontrol ini digerakkan oleh naskah. Untuk kontak tangan dengan panel gunakan interaksi living di proyek lama.
- wind bernilai −1 sampai 1. Pada weather rain, rain mengatur intensitas 0–1. Ganti weather menjadi clear untuk mengakhiri hujan. Hujan tidak digambar di dalam.
- Pada empat lokasi jalan, gunakan misalnya `"traffic":["schoolBus","angkot","bajaj","bike"]`. Pilih maksimal enam dari [katalog](world-pro.json). Kendaraan latar mengikuti satu lajur, siklus sinyal 10 detik, rotasi roda, lampu rem dan gerak suspensi. Bus dan angkot memiliki pintu geser. Untuk karakter pengendara gunakan katalog vehicle yang sudah ada.
- Posisi objek, keadaan lampu, cuaca, waktu, dan ruangan ditentukan dari urutan shot. QA menyimpan status komponen per ID di world-state.json untuk ditinjau. Kontinuitas otomatis berlaku dalam satu naskah. Untuk episode baru, salin pilihan desain dari status terakhir ke shot awal.

## Pemeriksaan tanpa MP4

```sh
python3 scripts/ariq.py plan ../demo-kota --json examples/world-pro.json
python3 scripts/ariq.py studio ../demo-kota
```

Periksa qa.json, world-state.json dan studio.html. Pratinjau menggunakan sampel gambar. Untuk revisi, sunting story.json lalu ulangi studio. Uji semua modul dengan npm test.
