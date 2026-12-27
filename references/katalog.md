# Katalog RONA 1.1

Lihat [contoh keluarga](../examples/keluarga.json), [contoh gaya rambut](../examples/rambut.json) dan [data preset](catalog.json). Pilih karakter di characters, gerak dan bawaan di actors, lalu lingkungan di shots.

~~~json
{
  "subtitleStyle": "telolet",
  "characters": {"Rani": {"role": "ibu", "style": "long"}},
  "shots": [
    {"duration": 2, "world": "village", "time": "morning",
     "actors": [{"name": "Rani", "prop": "box", "action": "walk"}]},
    {"duration": 2, "world": "street", "time": "evening", "weather": "rain",
     "actors": [{"name": "Rani", "vehicle": "bicycle", "pose": 4}],
     "caption": "Ayo pulang!"}
  ]
}
~~~

## Pemeran

| role | Gaya bawaan |
|---|---|
| kakek | receding |
| nenek | bun |
| bapak | sidepart |
| ibu | bob |
| tante | ponytail |
| om | spiky |
| adik_laki_laki | curly |
| adik_perempuan | pigtails |
| bayi | tuft |

Semua tokoh dapat memakai semua gaya di tabel serta crop, buzz dan long. Isi style untuk potongan, hair dan shirt untuk warna heksadesimal. Dalam data family, tiap baris berisi gaya, warna rambut, warna baju dan skala. Saat plan, nilai eksplisit mengalahkan preset. Bila mengganti role setelah plan, hapus style, shirt dan hair agar preset baru diterapkan.

## Kontak dan gerak

Baca [panduan perilaku](gerak.md) untuk variasi gerakan, helm, tampilan kabin dan payung otomatis.

- HP memakai prop phone, bunga memakai flower. Keduanya memakai satu tangan. Kardus memakai box dan mengunci dua tangan pada sisi berlawanan. Hindari wave dan think saat membawa ketiga benda ini. Properti lama tetap memakai perilaku lama.
- Untuk mengendarai sepeda, motor, mobil, bus atau angkot pilih vehicle bicycle, motorcycle, car, bus atau angkot. Satu pengendara per shot, tanpa properti, dengan action idle, talk atau nod. Bayi tidak dapat mengemudi. Buat shot terpisah untuk turun, mengambil barang atau melambai.
- Rig menghitung siku serta lutut dari posisi target. Bagian bawah badan bertemu permukaan sadel. Telapak sepatu mengikuti pedal horizontal. Engkol sepeda berputar sekali per detik dengan selisih 180 derajat. Motor memakai pijakan tetap. Kamera menjaga kendaraan di tengah, termasuk bila close dipilih. Roda berputar di tempat dalam tampilan ini. Belum ada simulasi lintasan di jalan atau tabrakan.
- Untuk menambah prop baru, tentukan banyak tangan dalam hands, geometri dalam item dan titik genggam dalam rig di scripts/motion.js. Perbarui skema, parser, dan uji kontak sebelum build.

## Lingkungan

world menerima studio, classroom, market, beach, park, village, street dan mountains. Pilih time morning, noon, evening atau night. Pilih weather clear, cloudy, rain, fog atau snow. Setelan berlaku per shot. Waktu memberi warna pada adegan, hujan dan salju memakai partikel deterministik. Pakai set untuk dekorasi tambahan.

## Subtitle

Opsi --srt dialog.srt mengimpor subtitle UTF-8 ke story.json saat plan. Setiap entri memakai waktu masuk dan keluar, lalu teks maksimal 96 karakter. Hindari entri tumpang tindih, di luar durasi, atau kurang dari satu frame. Perubahan setelah plan dilakukan di story.json. Kolom subtitles memuat daftar seperti berikut.

~~~json
[{"start": 0, "end": 24, "text": "Selamat pagi!"}]
~~~

Frame 0 sampai 23 menampilkan teks pada 30 fps. Di luar rentang teks kosong. Track ini menggantikan caption di layar. Pertahankan speaker dan caption untuk gerak bicara tanpa suara. Untuk proyek tanpa track gunakan caption tiap shot. QA memeriksa batas setiap entri dan pergantian shot.

Gaya telolet memakai Anton putih kapital dengan garis gelap, bayangan tipis, pusat horizontal 48,1% dan garis dasar 81,1% untuk satu baris. Utamakan frasa pendek. Font referensi tidak teridentifikasi. JSON lama memakai classic kecuali dipilih gaya lain atau SRT baru. Prompt dan teks baru memakai telolet. Dalam proyek video, pilih gaya secara eksplisit. Gunakan subtitle hanya dari sumber yang diizinkan. Periksa ketepatan teks dan tanda baca di video asli.
