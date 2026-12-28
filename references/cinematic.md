# Cinematic Rendering 2.5.0

Tambahkan properti berikut di tingkat teratas naskah JSON untuk mengaktifkan Ariq Signature.

```json
{"cinema":{"style":"ariq-signature","ao":0.72,"rays":0.8,"bloom":0.16,"dof":0.68,"warmth":0.64,"exposure":1.04,"shadowSize":1024}}
```

Nilai di atas merupakan bawaan. Objek kosong juga mengaktifkan preset. Hapus properti cinema untuk kembali ke jalur quality lama. Saat aktif, cinema mengambil alih pengaturan visual dari quality.

1. Material PBR prosedural mengatur kekasaran, metalness dan relief. Pada set atau accessories gunakan surface dengan nilai plastic, wood, fabric, skin, metal, glass, hair, ceramic, road, brick atau roof. Contoh bola plastik ada di adegan dapur.
2. Shader toon-PBR melembutkan batas gradasi cahaya pada aktor.
3. Warna hangat pada tepi kulit menyimulasikan hamburan cahaya di bawah kulit.
4. Panorama prosedural menyediakan refleksi lingkungan yang disaring sesuai kekasaran. Objek bergerak tidak dipantulkan secara langsung.
5. Aktor dan dunia berbagi bayangan lembut. Pilih shadowSize 512, 1024 atau 2048 sesuai memori GPU.
6. Oklusi ambien dari kedalaman layar mempertegas kontak objek. Atur ao antara 0 dan 1.
7. Berkas cahaya memakai kedalaman layar dengan sumber di kiri atas saat pagi atau sore cerah di luar ruangan. Atur rays antara 0 dan 1.5. Objek di luar layar tidak memengaruhi efek.
8. Pascaproses menghaluskan tepi dan mengatur bloom (0–1), dof (0–1.5), warmth (−1 sampai 1) dan exposure (0.45–1.8). Fokus otomatis mengikuti kamera. Untuk menguncinya, beri focus dalam satuan dunia (0.1–100).

## Pratinjau tanpa MP4

Jalankan dari direktori skill setelah instalasi sesuai README.

```sh
python3 scripts/ariq.py plan demo250 --json examples/cinematic.json
python3 scripts/ariq.py studio demo250
```

Buka demo250/studio.html. Periksa mata, tepi rambut, bayangan kaki, detail malam dan lampu. Untuk mengisolasi efek, ubah satu nilai menjadi nol lalu ulangi pada folder baru. Resolusi gambar memengaruhi biaya GPU. Opsi render --width 2160 bersifat eksperimental dan belum diuji di 4K.
