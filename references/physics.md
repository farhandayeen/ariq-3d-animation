# Gerak dan kontak v1.3.0

Aktifkan per shot melalui `motion`. Shot tanpa kolom ini memakai jalur animasi lama. [Contoh 14 adegan](../examples/physics.json) memperlihatkan semua pilihan gerak, lima kendaraan, kursi dan rintangan. Untuk melihat aksi berpasangan saja, gunakan [interaksi.json](../examples/interaksi.json).

~~~json
{
  "characters": {"Nara":{"style":"ponytail"},"Adi":{"style":"sidepart"}},
  "shots": [
    {"world":"studio","duration":3,"motion":"depart","distance":2,
     "actors":[{"name":"Nara"}]},
    {"world":"studio","duration":2,"motion":"handoff",
     "actors":[{"name":"Nara"},{"name":"Adi"}]},
    {"world":"street","duration":3,"motion":"drive","distance":6,
     "actors":[{"name":"Adi","vehicle":"bicycle"}]}
  ]
}
~~~

## Pilihan gerak

| motion | Efek |
|---|---|
| walk, run | Kaki bergantian menapak pada titik tetap di lantai. Lutut menekuk mengikuti target. Langkah lari lebih panjang dan tinggi. Pilih prop box, phone atau flower untuk membawa barang. |
| sitDown, standUp | Kursi tetap di tempat. Panggul merendah atau naik, badan condong, kedua kaki tetap menapak. |
| depart | Mulai dari kursi, bangkit, jeda singkat, berjalan lalu melambat sampai berhenti. Gunakan durasi tiga detik atau lebih. |
| handshake | Kedua tangan bertemu dan bergerak mengikuti ritme yang sama. |
| handoff | Tokoh pertama menyerahkan satu kardus ke tokoh kedua. Jangan menambahkan prop lain. |
| hug | Kedua karakter mendekat, menggeser kepala ke sisi berlawanan, merangkul dan melepaskan. |
| drive | Kendaraan dan pengendara bergerak bersama. Sudut roda mengikuti jarak tempuh dibagi jari-jari. Engkol sepeda berputar setengah putaran per putaran roda. |

Gunakan dua tokoh dengan skala sama untuk tiga interaksi. Dua karakter tanpa role memakai skala satu. Semua motion lainnya membutuhkan satu aktor. Gunakan pose untuk ekspresi. Biarkan action kosong untuk gerak utama. Gerakan tangan, pose kepala, kamera dan aksesorinya dikendalikan oleh motion. Payung otomatis tidak diterapkan pada jalur ini. Gunakan aksi walk biasa untuk payung. Untuk dialog, isi speaker dan caption.

Gerak tambahan memakai fase langkah, waktu, dan rotasi badan untuk mengayun kelompok rambut, ujung baju, syal dan lencana. Helai rambut dan kain tidak disimulasikan satu per satu. Posisi awal dan akhir dapat dihitung ulang di sembarang frame. Perpindahan antar-shot tetap berupa cut.

## Jarak dan tabrakan

Atur distance dalam rentang lebih dari nol hingga 12 satuan relatif terhadap ukuran aktor. Default 1,8 untuk gerak kaki dan 5 untuk kendaraan. Perpanjang durasi untuk menurunkan kecepatan. Kamera mengikuti gerak di sumbu X. Gunakan street untuk kendaraan, studio untuk ruang gerak tanpa halangan. Shot dengan motion memakai kamera pelacak sendiri.

Objek set pada jalur gerak memperpendek lintasan sebelum tabrakan. Jika posisi awal terhalang atau batas model masih bersinggungan, QA menghentikan proses. Gunakan grounded true hanya pada objek set tanpa rotasi yang wajib bertumpu di lantai. Untuk street, village, mountains tinggi permukaan 0,03, park 0,0205 dan lokasi lain 0. Isi at[1] dengan tinggi permukaan ditambah setengah size[1]. Contoh paling akhir di physics.json memperlihatkan karakter berhenti di depan peti.

Sistem ini menghitung gerak kinematik di lantai datar dengan batas berbentuk kotak. Tidak ada simulasi benturan, rute berbelok, tangga, atau jaminan bebas penetrasi setiap segitiga mesh. Batas konservatif dapat menolak objek berputar yang berdekatan. Periksa lagi jarak, lokasi, dan dimensi bila ini terjadi.

## QA

Jalankan plan, qa, periksa gambar dan qa.json, lalu render dengan --reviewed. Browser menghitung setiap frame motion sebelum mengambil gambar. Nilai checked menghitung frame geometri dan done menghitung gambar. Lima waktu sampel per shot baru diperiksa secara visual, termasuk seperempat dan tiga perempat durasi. Hasil QA lama tidak berlaku setelah mengubah naskah, audio atau renderer.

Pemeriksaan otomatis mencakup batas layar model, posisi terhadap lantai, jangkauan sendi, permukaan sepatu, perpotongan kepala dan badan antartokoh, serta hambatan lingkungan. Kursi yang ditinggalkan saat depart boleh keluar dari layar. Jika QA gagal, baca nomor frame dan penyebab dalam qa.json, perbaiki naskah atau geometri dan ulangi QA. Periksa secara manual kontak jari, pandangan, kain, dan teks.

## Tampilan demo

Tambahkan `"demoLabel": "Membawa kardus"` dalam shot untuk menampilkan nomor, judul (1–48 karakter), dan indikator progres per adegan. Hilangkan demoLabel untuk tampilan biasa. Jangan gabungkan dengan caption atau subtitle di bagian bawah. Pada motion, bayangan mengikuti titik kontak roda dan sepatu. Kamera interaksi bergerak dalam busur pendek selama shot.
