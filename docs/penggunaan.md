# Contoh penggunaan

Jalankan perintah dari folder repositori setelah [instalasi](instalasi.md). Pilih satu sumber dan gunakan folder baru untuk setiap cerita. Contoh di bawah memakai nama folder berbeda agar bisa dicoba satu per satu.

## Melalui agen

> Gunakan $ariq-3d-animation untuk membuat video enam detik tentang Dita yang mencari buku di kelas. Bimo menemukannya dan Dita tersenyum lega. Buat tiga shot, gunakan dialog bahasa Indonesia, dan simpan JSON beserta MP4 vertikal.

> Gunakan $ariq-3d-animation dengan video terlampir. Pertahankan durasi dan suara, lalu adaptasikan adegan ke karakter RONA di pantai. Tinjau perpindahan kamera dan ekspresi sebelum merender.

## 1. Prompt

```bash
python3 scripts/ariq.py plan ../pantai --prompt "Di pantai, Nara berjalan membawa bola. Lalu Nara terkejut. Akhirnya Nara melompat gembira!"
```

Periksa `../pantai/story.json`. Parser lokal memetakan kata kunci per kalimat. Untuk menjaga bola tetap terlihat, isi `"prop": "ball"` di setiap shot yang relevan. Agen dapat mengerjakan penyuntingan ini berdasarkan konteks cerita.

## 2. Naskah dialog

```bash
python3 scripts/ariq.py plan ../kelas --text examples/dialog.txt
```

Dalam [naskah contoh](../examples/dialog.txt), angka di awal baris menentukan durasi dalam detik. Teks setelah titik dua menjadi caption. Untuk menambahkan rekaman sendiri, sertakan `--audio narasi.wav` saat membuat rencana. Pastikan panjang seluruh shot sesuai rekaman.

## 3. Naskah JSON

```bash
python3 scripts/ariq.py plan ../taman --json examples/layang.json
```

[Contoh taman](../examples/layang.json) memakai dua tokoh dan tiga shot. [Contoh wisuda](../examples/wisuda.json) menambahkan topi dan fasad bangunan. [Contoh pasar](../examples/lokasi.json) dimulai dengan shot lingkungan tanpa tokoh. Untuk menulis cerita sendiri, mulai dengan JSON berikut.

```json
{
  "title": "Sapaan pagi",
  "characters": {"Rani": {"shirt": "#C05238", "style": "bun"}},
  "shots": [
    {
      "duration": 2.4,
      "world": "park",
      "camera": "arc",
      "actors": [{"name": "Rani", "pose": "Senyum ramah", "action": "wave"}],
      "caption": "Selamat pagi!"
    }
  ]
}
```

Lihat [daftar aksi, pose, dan kamera](../references/format.md) serta [skema untuk editor](../references/story.schema.json).

## 4. Video referensi

```bash
python3 scripts/ariq.py plan ../adaptasi --video referensi.mp4
```

Gunakan berkas lokal yang Anda miliki atau diizinkan untuk dipakai. Opsi `--srt dialog.srt` mengimpor teks ke subtitles untuk dirender sesuai [panduan](../references/katalog.md). Langkah berikutnya dapat dilakukan oleh agen atau secara manual.

1. Tinjau gambar `key-*.jpg`, waktu potongan, dan audio bila tersedia.
2. Ganti tokoh dan gerakan contoh di `story.json`. Sesuaikan lokasi, ekspresi, kamera, dan caption tiap shot. Periksa kontinuitas antarshot.
3. Pertahankan `referenceFrames` bila durasi asli harus sama. Setelah meninjau seluruh adegan, ubah `needsReview` menjadi `false`.
4. Lanjutkan ke QA. Jika subtitle atau audio mengandung data pribadi, simpan folder proyek di luar repositori.

## QA, render, dan verifikasi

Sesuaikan variabel berikut dengan folder yang dipilih.

```bash
PROYEK=../taman
python3 scripts/ariq.py qa "$PROYEK"
```

Periksa `qa-*.jpg` dan `qa.json` sebelum melanjutkan. Bila tangan terpotong, coba kamera wide. Jika caption terlalu panjang, bagi dialog menjadi dua shot. Setelah menyunting `story.json`, ulangi QA.

```bash
python3 scripts/ariq.py render "$PROYEK" --reviewed
python3 scripts/ariq.py verify "$PROYEK"
```

Render sudah menjalankan verifikasi. Perintah verify tersedia untuk mengecek ulang tanpa membuat frame baru. Tinjau `film.mp4`, cuplikan `final-*.jpg`, dan daftar `freezeCandidates` di `validation.json`. Kandidat tersebut menandai rentang minim gerak yang perlu diperiksa, termasuk jeda yang disengaja.
