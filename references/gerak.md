# Animation Behavior Library

Pilih satu aksi utama per aktor per shot. Gunakan [contoh 28 adegan](../examples/gerak.json) dan daftar [parameter gerakan](behaviors.json). Durasi contoh dibuat pendek untuk QA. Untuk adegan percakapan, sesuaikan panjang tiap shot dengan suara.

## Pilihan aksi

| Tujuan | Nilai action dan efek |
|---|---|
| Berjalan | walk standar, stroll santai, march tegap, tiptoe langkah pendek dengan badan condong |
| Lari | run standar, jog santai, sprint cepat, interval dengan tempo berubah |
| Duduk | sit menempatkan kursi dan menekuk kaki |
| Menulis | write menyediakan meja, kursi, kertas dan pena. Tangan mengikuti tiga baris tulisan |
| Ponsel | readPhone melihat layar, readWA membaca pesan, replyWA mengetik dan mengirim, call memegang HP di telinga |
| Percakapan | chat mengarahkan kepala ke lawan bicara, menggerakkan mulut dan memberi gestur pada pembicara |
| Gestur | raise mengangkat tangan, point menunjuk. Pakai lookAt left untuk tangan kiri |
| Istirahat | lie rebahan, sleep tidur dengan mata terpejam. Satu aktor dan kamera dari atas |
| Membawa | hold membutuhkan prop. Untuk berjalan membawa barang, pilih action walk dengan prop |
| Hujan | weather rain mengaktifkan payung saat walk, stroll, tiptoe atau march jika tangan tersedia. run menambah kecepatan dan kemiringan badan |

Gaya jalan dan lari mengubah frekuensi, ayunan, kemiringan badan dan gerak vertikal. Parameter dalam gaits memakai satuan radian per detik, radian, radian dan unit dunia. Gerak kaki saat berjalan masih berupa ayunan dari panggul. Tidak ada simulasi kontak telapak dengan medan.

Tentukan lookAt dengan nama aktor lain dalam shot atau left, right, camera, up, down. Isi speaker dengan nama pembicara dan pecah dialog bergantian menjadi beberapa shot. Aksi WA menampilkan simulasi lokal tanpa akses ke akun. Isi message dan reply masing-masing hingga 64 karakter. Gunakan satu percakapan WA per shot. Balasan muncul setelah 68% durasi.

Gunakan umbrella false untuk menonaktifkan payung atau true untuk memaksanya pada idle, talk, jalan dan lari. Tangan kanan tetap bisa membawa phone atau flower. Kardus membutuhkan dua tangan sehingga payung otomatis tidak dibuka.

## Kendaraan

Pilih vehicle dan satu pengendara. Gunakan idle, nod atau talk. Nilai sit pada kendaraan dinormalisasi ke idle karena kursi mengikuti kendaraan. Jangan tambahkan prop. Varian kendaraan memakai geometri lokal dan dapat bekerja tanpa instalasi Oraurus.

| vehicle | Pilihan |
|---|---|
| motorcycle | model touring dengan boks, city dengan keranjang, classic dengan lampu bundar, sport dengan ekor miring. helmet otomatis true, gunakan false untuk melepas |
| bicycle | Engkol dan pedal terhubung dengan kaki. Pertahankan kedua tangan pada setang |
| car, angkot, bus | view exterior untuk kaca gelap dan kendaraan saja, window untuk kabin dengan pengendara, auto untuk memilih berdasarkan caption, subtitle aktif dalam shot atau action talk |

Tampilan exterior tetap memerlukan entri aktor sebagai acuan ukuran. Satu pengendara per kendaraan. Kamera membingkai kendaraan dalam posisi relatif tetap. Tidak ada penumpang tambahan, perpindahan jalur atau simulasi kecelakaan. Gunakan window untuk narasi audio yang belum diberi subtitle.

~~~json
{
  "subtitleStyle": "telolet",
  "characters": {"Rani": {"role":"ibu"}},
  "shots": [
    {"duration": 2, "world":"street", "weather":"rain",
     "actors":[{"name":"Rani","action":"walk"}]},
    {"duration": 2, "world":"market",
     "actors":[{"name":"Rani","action":"replyWA","message":"Sudah sampai?","reply":"Sudah!"}]},
    {"duration": 2, "world":"street",
     "actors":[{"name":"Rani","vehicle":"motorcycle","model":"classic","helmet":true}]},
    {"duration": 2, "world":"street", "caption":"Ayo ke pasar!",
     "actors":[{"name":"Rani","vehicle":"bus","view":"auto","action":"talk"}]}
  ]
}
~~~

## Pemeriksaan

Jalankan npm test dan npm run build saat mengubah rig. Periksa awal, tengah, akhir dan puncak gestur. Pastikan tangan menyentuh pena dan ponsel, payung tidak menutup wajah, helm mengikuti kepala, wajah terlihat melalui kaca saat berbicara, dan tidak ada properti yang tertinggal pada shot berikutnya. Periksa gambar sebelum mengizinkan render.

### Kontak kasur dan payung di 1.2.1

Untuk sleep dan lie, kamera latar dan karakter memakai proyeksi yang sama. Posisi kasur mengikuti tinggi lantai bawaan dunia dan skala karakter. Bantal menyangga kepala, dengan bayangan di bawah kasur dan tubuh. Permukaan khusus yang ditambah melalui set tidak dideteksi otomatis. Payung memakai satu sumbu untuk batang, pegangan, 12 panel, rusuk dan ujung atas.
