# Cinematic Director 1.8.0

Tambahkan `"director": {}` pada shot pilihan. Untuk mengarahkan semua shot sekaligus, gunakan `--direct` saat plan. Opsi ini berlaku untuk prompt, teks, JSON dan draf dari video. Arahan director yang sudah ada tetap dipakai. Saat director aktif, camera lama disimpan sebagai cadangan. Hapus director untuk kembali ke camera.

## Contoh

```json
{
  "duration": 2.4,
  "world": "school",
  "actors": [{"name":"Nara","pose":"Terkejut"}],
  "director": {
    "beat":"tension", "size":"medium", "move":"dollyZoom",
    "angle":"eye", "fov":32, "ease":"smooth", "hold":0.1
  }
}
```

Ukuran waktu hold adalah bagian dari durasi pada setiap ujung shot. Nilai 0,1 menahan gerak selama 10% pertama dan 10% terakhir. Durasi, urutan adegan, audio dan subtitle tetap mengikuti story.json.

| Pilihan | Pengaturan |
|---|---|
| beat | auto, reveal, dialogue, reaction, tension, action, resolve |
| size | auto, establish, full, two, medium, close |
| move | auto, static, push, pull, arc, crane, pan, tilt, track, dollyZoom |
| target | Nama aktor di shot. Prioritas bawaan pada speaker, lalu aktor pertama. |
| angle | eye, low, high, overhead. Untuk posisi berbaring, kamera memakai sudut khusus kasur. |
| side | left atau right untuk arah arc, pan dan sudut track |
| ease | smooth, linear, in, out |
| fov | Sudut pandang vertikal 24–52 derajat. Dolly zoom mengubahnya bersama jarak kamera. |
| power | Besar gerak 0,1–1,5. Default 1. |
| hold | 0–0,4 per ujung shot |
| margin | 0,03–0,15 per sisi. Default 0,065 atau 0,11 untuk caption dan demoLabel. |
| resetAxis | true untuk sengaja membalik urutan dua pemeran di lokasi yang sama |

## Menyusun adegan

1. Gunakan reveal untuk memperlihatkan lokasi. Pilih action untuk pergerakan. Kamera track mengikuti posisi karakter atau kendaraan. Gunakan static bila kamera harus diam.
2. Mulai dialog dengan two, lalu pilih medium atau close untuk pembicara dan reaction untuk pendengar. Pertahankan urutan actors pada shot berurutan di lokasi yang sama. Ubah speaker atau target untuk memilih pemeran. Pada medium dan close hanya target digambar. Posisi lawan bicara menentukan arah sudut kamera.
3. Gunakan tension untuk dolly zoom dan resolve untuk menarik kamera menjauh. Pengaturan size dan move eksplisit mengesampingkan pilihan otomatis. Pemilihan otomatis memakai aksi, pose, dialog dan jumlah pemeran, tanpa analisis semantik percakapan.
4. Untuk motion, kendaraan, rute Living World dan posisi berbaring, gunakan full atau two. Kamera melindungi seluruh tubuh dan properti yang terpasang. Pada medium dan close, batas aman berlaku untuk kepala serta rambut. NPC dan properti latar tidak termasuk. Periksa secara visual apakah objek dan subtitle menutupi subjek.

## QA tanpa MP4

```bash
python3 scripts/ariq.py plan ../surat --json examples/director.json
python3 scripts/ariq.py qa ../surat
```

Lihat [contoh lengkap](../examples/director.json). Sistem mengukur batas geometri tiap frame dan memakai satu faktor jarak aman untuk satu shot. Pengukuran awal ini menambah waktu proses. QA mengambil lima sampel per shot berdurasi memadai, ditambah titik ekspresi dan subtitle. Periksa qa-*.jpg, qa.json, shotlist.json dan director.json. Daftar shot memakai frame awal inklusif dan akhir eksklusif. minBorder menunjukkan jarak terdekat subjek ke tepi dalam proporsi gambar. director.json mencatat posisi, titik bidik, jarak, sudut lensa dan batas proyeksi tiap frame. Jangan mengisi lens di story.json.
