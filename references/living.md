# Living World 1.6.0

Lihat [Kampung Nara](../examples/living.json) untuk 18 shot. Keenam lokasi dapat disebutkan di naskah teks. Untuk mengatur gerak orang, lalu lintas dan benda, isi objek `living` pada tiap shot yang terlibat di story.json sebelum QA.

| Lokasi | world |
|---|---|
| Warung | warung |
| Minimarket | minimarket |
| Masjid | mosque |
| Rumah sakit | hospital |
| Terminal | terminal |
| Sawah | ricefield |

## Contoh dua shot

```json
{
  "quality": "standard",
  "characters": {"Nara": {"shirt": "#CB4258"}},
  "shots": [
    {"duration": 2, "world": "kitchen", "actors": [{"name": "Nara"}],
     "living": {"id": "rumah-A", "object": "fridge", "change": "open"}},
    {"duration": 2, "world": "kitchen", "actors": [{"name": "Nara"}],
     "living": {"id": "rumah-A", "change": "close"}}
  ]
}
```

## Pengaturan living

| Opsi | Cara kerja |
|---|---|
| npcs | Daftar maksimal empat figur latar sederhana. Pilih pedestrian, vendor, student atau resident. Satu vendor khusus warung. Gunakan actors untuk karakter utama dan dialog. |
| traffic | true untuk satu lajur di terminal, highway atau city tanpa pemain dan NPC. Empat kendaraan berjarak tetap menunggu merah, melaju saat hijau dan melambat saat kuning. Siklus 8 detik mengikuti waktu global. |
| nature | true untuk rumput dan pohon tertiup angin, burung dan kupu-kupu di luar ruang. |
| object | Pilih satu modul di sisi kanan karakter, door, window, wardrobe atau fridge. Gunakan change dengan open atau close dan satu aktor idle berskala default. Panel pintu dan jendela berdiri sendiri di depan latar. |
| activity | sofa atau eat memakai action sit. bed memakai sleep dan ranjang dari sistem kontak sebelumnya. Gunakan satu aktor dengan tangan kosong. Furnitur aksi hanya muncul selama aksi. |
| route | Gunakan satu aktor idle berskala default. path mengikuti jalur lurus, avoid memutari peti bawaan dan stairs mendaki empat anak tangga. Ketiganya memakai jalur yang ditentukan sebelumnya, tanpa pencarian rute bebas. Sediakan koridor tanpa set, props atau panel. |
| props | Peta posisi lantai, misalnya `{"plant":[-1.5,0.3],"crate":[1.4,0]}`. Urutan koordinat X dan Z. Nilai absolut X antara 0,95 dan 1,75. Z antara −1 dan 1. |
| id | Identitas lokasi, secara bawaan sama dengan world. Gunakan id terpisah untuk dua rumah berbeda. |
| reset | true untuk memulai ulang keadaan lokasi. |

State disusun sesuai urutan shot sebelum frame digambar. Gunakan kembali id dengan living pada shot berikutnya agar panel, posisi properti, NPC, lalu lintas, alam, set, builder, time dan weather terbawa. Timpa bidang yang berubah. Untuk props cukup kirim posisi baru benda terkait. Atur npcs ke daftar kosong untuk menghapus kerumunan. Perintah change, activity dan route hanya berlaku satu shot dan tidak bisa digabung dengan motion. Gunakan kamera wide untuk menjaga seluruh jalur tetap terlihat.

## Audit tanpa MP4

```bash
python3 scripts/ariq.py plan ../kampung --json examples/living.json
python3 scripts/ariq.py qa ../kampung
```

Periksa qa.json dan seluruh lembar qa-*.jpg. Browser menghitung pose untuk tiap frame living, memeriksa jarak tangan ke kenop selama interaksi dan pijakan kaki selama navigasi. Gambar diambil pada titik sampel. Periksa juga tumpang tindih NPC, aksesori dan dekorasi khusus secara visual.
