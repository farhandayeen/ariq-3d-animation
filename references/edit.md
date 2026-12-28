# Penyuntingan sinematik 2.7.0

Tambahkan transition pada shot masuk mulai shot kedua. Contoh untuk membuka adegan dari kanan ke kiri selama 15 frame pada 30 fps.

```json
{
  "duration": 2,
  "world": "park",
  "actors": [],
  "transition": {"type":"wipe","direction":"left","frames":15},
  "letterbox": {"height":0.08,"frames":8,"color":"#000000"}
}
```

| type | Gerak | Opsi |
|---|---|---|
| dissolve | Mencampur gambar secara bertahap | — |
| fade | Melewati satu warna | color, bawaan #000000 |
| wipe | Membuka gambar dengan batas lurus | direction |
| iris | Membuka lingkaran dari tengah | — |
| slide | Mendorong kedua gambar bersama | direction |
| zoom | Memperbesar gambar lama sambil memperkenalkan gambar baru | — |
| flash | Satu kilatan singkat | color, bawaan #fff5dc |

Gunakan left, right, up atau down untuk direction. Arah bawaan left. Warna memakai #RRGGBB. Gunakan flash secukupnya dan hindari kilatan berulang.

Transisi memakai gambar terakhir adegan sebelumnya tanpa teks. Adegan baru berjalan dari frame pertamanya. Audio, subtitle dan durasi tidak bergeser. Teks mengikuti adegan aktif, sehingga dialog baru bisa terlihat saat gambar lama masih dominan. Pilih 3 frame sampai panjang shot. Gunakan jumlah ganjil agar puncak warna jatuh tepat pada satu frame.

Letterbox berdiri sendiri, termasuk pada shot pertama. Height adalah bagian tinggi layar untuk **setiap** bilah, lebih dari 0 hingga 0.2. Frames adalah durasi masuk dan keluar masing-masing, minimal 1 dan kurang dari separuh panjang shot. Bilah menutupi tepi gambar. Periksa kepala dan kaki sebelum menyetujui framing.

## Pemeriksaan Studio tanpa MP4

```sh
python3 scripts/ariq.py plan demo270 --json examples/edit.json
python3 scripts/ariq.py studio demo270
python3 tests/seek_edit.py demo270
```

Periksa studio.html dan gambar QA. Pemeriksaan batas kecerahan dilewati di dekat puncak fade dan flash agar layar hitam atau terang yang disengaja tidak dianggap gagal. Pemeriksaan error WebGL tetap berjalan.
