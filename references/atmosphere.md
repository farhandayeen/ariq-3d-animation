# Efek lingkungan 2.6.0

Tambahkan atmosphere pada setiap shot yang memerlukan efek. Opsi ini bisa dipakai dengan atau tanpa cinema. Tanpa atmosphere, jalur cuaca lama tetap berlaku.

```json
{
  "world": "city",
  "duration": 2,
  "weather": "rain",
  "actors": [],
  "atmosphere": {"rain": 0.7, "splash": 0.6, "ripples": 0.8, "wind": -0.5}
}
```

| Opsi | Fungsi | Nilai bawaan |
|---|---|---|
| rain | Tiga lapis hujan dengan jarak dan kecepatan berbeda | Mengikuti World Builder Pro atau weather |
| splash | Percikan di titik jatuh hujan | 0.55 |
| ripples | Lingkaran mengembang pada bidang tanah saat hujan | 0.6 |
| mist | Kabut tipis bergerak | 1 saat fog, selain itu 0 |
| leaves | Daun jatuh dan berputar | 0 |
| dust | Debu melayang termasuk di interior | 0 |
| fireflies | Kunang-kunang berpendar, paling jelas saat malam | 0 |
| wind | Arah dan kekuatan angin serta garis hembusan | Mengikuti World Builder Pro atau 0 |

Rentang intensitas 0–1. Wind berkisar dari −1 ke kiri hingga 1 ke kanan pada sumbu X dunia. Untuk mengikuti interpolasi cuaca World Builder Pro, hilangkan rain dan wind dari atmosphere. Rain positif mengisi weather yang kosong dengan rain. Perubahan intensitas hanya mengatur partikel. Untuk mengganti cuaca dasar, ubah weather.

Di interior hanya dust yang aktif. Percikan dan riak memakai bidang lantai datar pada ketinggian dunia. Efek tidak mendeteksi permukaan properti, atap tambahan, payung atau genangan aktual. Gunakan cinema untuk pengujian kedalaman bersama latar dan aktor.

## Demo Studio

```sh
python3 scripts/ariq.py plan demo260 --json examples/atmosphere.json
python3 scripts/ariq.py studio demo260
python3 tests/seek_atmosphere.py demo260
```

Buka demo260/studio.html. Periksa titik jatuh, keterbacaan wajah, arah angin dan perpindahan ke interior. Gerak dihitung dari nomor frame absolut sehingga melompat ke waktu sebelumnya tidak membutuhkan pemutaran ulang.
