# Foley dan ambience Earshot

[Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) menyiapkan efek suara lokal untuk Ariq. Integrasi diuji dengan revisi `613c86743cc912c1dbbbf7a8c54ac472184b5b05`. Pasang di lingkungan Python terpisah lalu aktifkan lingkungan itu, atau isi `ARIQ_EARSHOT` dengan jalur absolut executable.

```sh
python3 -m venv .venv-earshot
. .venv-earshot/bin/activate
pip install "earshot @ git+https://github.com/Leonxlnx/earshot@613c86743cc912c1dbbbf7a8c54ac472184b5b05"
earshot --version
earshot sounds --search "footstep on grass"
```

Baca skill Earshot pada repositorinya. Cocokkan permukaan, ukuran, sumber suara dan lokasi dengan gambar. Gunakan ID katalog untuk desain yang telah ditinjau. Susun efek satu kali dalam satu daftar dan gunakan seed tetap untuk hasil berulang. Tetapkan cue pada frame kontak yang dilihat di storyboard atau Studio Review. Beri jeda ketika cerita membutuhkan keheningan.

```sh
python3 scripts/ariq.py plan ../contoh-bintang --json examples/layang.json --sfx examples/layang-sfx.json
python3 scripts/ariq.py studio ../contoh-bintang
python3 scripts/ariq.py render ../contoh-bintang --reviewed
```

Gunakan `--sfx` juga pada `produce`, atau `"sfx": "efek.json"` pada entri antrean. Lokasi berkas dihitung dari folder antrean. Cue juga dapat ditulis langsung sebagai objek `sfx` di naskah JSON atau naskah beats. Perubahan cue perlu menjalankan QA lagi.

- `sounds` mendaftarkan `name`, ID katalog `sound`, dan pilihan `seed`, `dur`, `events`, `loop`.
- `cues` menempatkan nama efek internal `sound` pada `frame` dengan nomor mulai nol. Gunakan `end` opsional sebagai batas eksklusif. `gainDb` berkisar −60 hingga −6 dB dan bakunya −18 dB. Untuk ambience berdurasi panjang, buat rekaman dengan `dur` sesuai panjang segmen, lalu pisahkan segmen pada pergantian lokasi. `loop` meminta Earshot keluaran yang bisa diloop, sedangkan cue Ariq memutar satu kali.
- QA membuat `sfx.wav`, `soundtrack.wav`, dan `sfx-report.json`. Lip-sync dibangun dari narasi sebelum efek ditambahkan. Volume efek turun saat narasi aktif dan dibatasi saat mendekati puncak. Studio dan render memakai soundtrack yang sama.
- Periksa transien langkah, akses pintu, getaran ponsel, dan efek lain pada gambar serta waktu bunyinya. Tinjau kualitas dan laporan Earshot ketika desain tidak cocok atau tidak bersih. Jika proyek meminta efek, kegagalan Earshot muncul sebagai kegagalan tahap QA.
