# Studio Produksi 2.0

Studio membuat pratinjau offline tanpa MP4. Jalankan dari folder skill setelah instalasi dasar. Untuk contoh bersuara, gunakan Python dengan dependensi sintesis opsional.

```sh
python3 -m pip install -r requirements-speech.txt
python3 scripts/ariq.py plan ../proyek --beats examples/studio.json
python3 scripts/ariq.py studio ../proyek
```

Untuk contoh senyap tanpa dependensi suara, gunakan folder baru.

```sh
python3 scripts/ariq.py plan ../taman --json examples/layang.json
python3 scripts/ariq.py studio ../taman
```

## Menyusun dan merevisi

1. Gunakan [contoh beat](../examples/studio.json) atau jalur plan yang sudah ada untuk JSON, teks, prompt dan video. Objek defaults menyediakan nilai awal untuk setiap beat. Nilai eksplisit mengganti seluruh bidang terkait. Kamera director aktif otomatis pada jalur beats.
2. Isi duration dalam detik. Isi lines dengan speaker, text, emotion opsional serta start dan end relatif terhadap awal beat dalam frame 30 fps. Batas akhir eksklusif. Jika waktu dihilangkan, dialog memakai seluruh beat. Beberapa dialog perlu rentang terpisah. Gunakan lines atau audioSync.cues global secara terpisah. Mode bawaan lines adalah tts. Untuk rekaman, gunakan --speech source --audio vokal.wav. Lihat [audio](audio.md).
3. Tinjau story.json hasil konversi sebelum QA. Waktu di sini sudah global. Untuk mengubah durasi beat tanpa menghitung ulang offset dialog, ubah berkas beats lalu plan ke folder baru.
4. Perintah studio mengulang qa dan memperbarui keluaran studio.html, storyboard.json, dialog.srt dan project.zip. Jika gagal, abaikan hasil lama sampai QA berhasil. Periksa qa.json, gambar QA dan storyboard. Kolom checked menghitung frame yang menjalani pemeriksaan geometri tambahan pada shot yang memenuhi syarat. Kolom done menghitung gambar sampel.
5. Buka studio.html di peramban modern. Pilih shot, putar audio, geser waktu atau pindah sampel. Gambar tetap tampil hingga sampel berikutnya. Subtitle yang terlihat mengikuti gambar. Gunakan dialog.srt untuk waktu teks aktual. SRT kosong jika tidak ada subtitle. Catatan disimpan sementara per shot. Unduh revisi.json sebelum menutup halaman dan terapkan keputusan secara manual.
6. Tinjau perubahan cuaca, waktu, urutan pemeran, properti, kendaraan dan helm pada dua shot berurutan di dunia yang sama. Deteksi membandingkan atribut naskah. Perubahan yang disengaja boleh dipertahankan. Periksa sendiri kontak fisik, arah gerak dan peralihan lokasi.
7. Periksa izin media sebelum membagikan project.zip atau HTML yang memuat audio. ZIP memuat naskah hasil konversi, timeline, gambar di dalam HTML, keluaran QA, audio bila ada dan manifest SHA-256. Video asli dan dependensi tidak disertakan. Ekstrak ke folder baru, pasang skill dan jalankan studio lagi untuk membangun ulang. Simpan juga berkas beats sumber jika ingin menyunting waktu relatif.
