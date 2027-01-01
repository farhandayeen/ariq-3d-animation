# Peninjauan storyboard dan frame 3.1.0

```sh
python3 scripts/ariq.py plan produksi --json examples/typography.json --storyboard-gate
python3 scripts/ariq.py storyboard produksi
# Tinjau preproduction.json, termasuk tokoh, urutan adegan, waktu, lokasi dan dialog.
python3 scripts/ariq.py approve-storyboard produksi
python3 scripts/ariq.py studio produksi
```

Jika memakai narasi rekaman, masukkan `--audio` saat plan. Persetujuan mencakup naskah, audio sumber, ambience, dan transkrip yang tersedia. Jika masukan berubah, buat storyboard baru dan tinjau lagi. Jalankan perintah persetujuan setelah peninjau menyetujui desain dan tempo.

Dengan gerbang aktif, QA memeriksa geometri seluruh frame dan mengambil sampel tambahan di sekitar cut serta pada awal, tengah, dan akhir aksi yang terdeteksi. Jendela aksi memakai posisi relatif dalam shot, sehingga waktu kontak tangan, kaki, atau kendaraan tetap memerlukan peninjauan manusia.

Studio menautkan peringatan eksposur dan gambar berulang ke frame terkait. Klik temuan untuk membuka frame dan isi catatan untuk menjelaskan efek yang disengaja. Catatan tersimpan melalui ekspor ulasan JSON. Jika pemeriksaan geometri atau render gagal, lihat rincian frame di qa.json, perbaiki adegan, lalu ulangi. Catatan tidak menonaktifkan pemeriksaan tersebut.

Kode serta aset fitur ini dibuat di Ariq. Alur peninjauannya terinspirasi oleh dokumentasi Kisalora.
