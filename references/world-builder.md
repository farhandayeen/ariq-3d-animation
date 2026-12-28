# World Builder 1.4.0

Pilih lokasi per shot melalui `world`. Untuk naskah teks, tulis lokasi secara eksplisit, misalnya “Nara berdiri di kamar tidur.” Tambahkan kata kerja tidur jika karakter perlu berbaring.

| Naskah | world | Isi lokasi |
|---|---|---|
| rumah | house | Tampak depan, teras, pagar dan tanaman |
| kamar tidur | bedroom | Ranjang, lemari, nakas dan lampu |
| dapur | kitchen | Kabinet, panci, kulkas dan jendela |
| sekolah | school | Halaman, bendera dan papan nama |
| jalan raya | highway | Marka lajur, penerangan dan rambu |
| perkotaan | city | Gedung, toko dan zebra cross |

Gunakan `classroom` untuk ruang kelas dan `street` untuk jalan lingkungan. Setiap lokasi merupakan set terpisah. Gunakan potongan antar-shot untuk berpindah dari teras ke dapur.

## Contoh shot

```json
{
  "duration": 2,
  "world": "school",
  "camera": "push",
  "builder": {"sign": "SD MELATI", "accent": "#A84038", "overview": true},
  "actors": []
}
```

- `builder` opsional, khusus enam lokasi baru. `accent` mengubah warna detail utama dengan format #RRGGBB.
- `sign` menerima 1–22 karakter untuk sekolah, rambu jalan raya atau toko pusat kota.
- Tanpa pemain, kamera otomatis memperlihatkan latar lebar.
- Kamera mendekat perlahan pada shot tanpa pemain di enam lokasi baru. Tetapkan `"camera": "wide"` untuk tampilan tetap. Dengan pemain, gunakan `overview` untuk memperlebar komposisi biasa. Kamera khusus tidur, close-up, kendaraan dan motion memiliki prioritas.
- Di kamar dan dapur, hujan muncul sebagai guratan di jendela. Payung otomatis dan efek hujan di depan kamera dinonaktifkan. Saat tidur atau rebahan, kasur aksi menggantikan ranjang dekoratif.
- Untuk mempertahankan warna dan tulisan saat berganti shot, salin pengaturan builder ke shot berikutnya.

## Uji 12 shot

Dari direktori skill, pilih direktori proyek baru dan jalankan

```bash
python3 scripts/ariq.py plan ../demo-worlds --json examples/worlds.json
python3 scripts/ariq.py qa ../demo-worlds
```

Periksa papan, kontak kaki, ranjang, cuaca serta kendaraan pada lembar QA. Lihat [contoh lengkap](../examples/worlds.json) dan [pratinjau](../assets/worlds.jpg).
