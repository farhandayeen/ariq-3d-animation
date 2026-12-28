# Ulasan Studio 2.9.0

Buat Studio dari contoh delapan adegan setelah mengikuti instalasi di README.

```sh
python3 scripts/ariq.py plan review --json examples/typography.json
python3 scripts/ariq.py studio review
node tests/studio.cjs review/studio.html
node tests/review.cjs review/studio.html
```

Buka studio.html secara lokal. Studio menampilkan sampel QA pada timeline 30 fps. Nomor frame adalah posisi ulasan, sedangkan nomor sampel adalah gambar terakhir yang tersedia.

1. Cari lokasi, nomor adegan, tokoh, aksi, judul atau dialog.
2. Filter daftar menurut status. Filter tidak membatasi pemutaran timeline.
3. Pilih adegan dan ubah statusnya menjadi Belum ditinjau, Revisi atau Disetujui. Status merupakan keputusan peninjau lokal.
4. Geser waktu atau gunakan tombol panah saat penggeser aktif. Isi catatan frame terpisah dari catatan adegan.
5. Tekan Tandai lalu pilih penanda waktu untuk kembali. Menghapus tanda tetap mempertahankan catatan.
6. Centang Ulangi adegan lalu tekan Putar untuk memulai dari awal adegan terpilih.
7. Ekspor ulasan JSON sebelum memuat ulang atau menutup halaman. Perubahan disimpan dalam memori tab saja.
8. Impor revisi.json untuk memulihkan status, tanda dan catatan. Impor mengganti seluruh ulasan setelah konfirmasi bila sudah ada data. Simpan salinan terlebih dahulu.

Studio memeriksa kecocokan timeline, gambar dan audio melalui identitas proyek. Ekspor lama tanpa identitas hanya diperiksa berdasarkan judul dan nomor adegan serta memerlukan konfirmasi. Gunakan berkas dari sumber tepercaya. Ulasan tidak mengubah naskah, QA atau hasil render.
