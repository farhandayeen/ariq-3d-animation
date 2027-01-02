Lihat [audioSync](audio.md) untuk dialog bertimestamp, profil suara, ekspresi dan bentuk bibir.

Untuk proyek baru, preset `rona` memakai `subtitleStyle: "rona"`. Atur `subtitleSpeaker` untuk label narator tetap atau isi `speaker` pada tiap cue. Gaya `classic` dan `telolet` tetap tersedia. Gunakan [sfx](earshot.md) untuk efek suara berdasarkan frame.

# Kontrak naskah 1.0

Properti opsional `quality` di akar JSON menerima draft, standard, high atau cinematic. Lihat [panduan visual](visual.md).

Lihat [Advanced Character](character.md) untuk anatomy dan iris per karakter serta expression per aktor dalam shot.

Objek opsional director per shot mengatur sudut, komposisi, gerak dan sasaran kamera. Lihat [Cinematic Director](director.md).

## Masukan

- Prompt bebas melalui --prompt. Contoh di examples/prompt.txt. Alat memecah kalimat dan membaca kata kunci aksi dalam bahasa Indonesia dan beberapa kata Inggris. Agen menyempurnakan draf dengan bernalar tentang keseluruhan permintaan.
- Berkas teks UTF-8 melalui --text. Setiap baris membentuk satu beat. Awali dengan [durasi dalam detik] bila diinginkan, lalu nama, lokasi, aksi dan titik dua sebelum dialog. Tanpa tanda titik dua, kalimat dapat dipecah. Baris berawalan # dilewati. Lihat examples/dialog.txt.
- JSON UTF-8 melalui --json. Gunakan examples/layang.json untuk dialog dua tokoh dan examples/wisuda.json untuk konstruksi geometri.
- Video lokal melalui --video. Perlu FFmpeg yang dapat mendekode format masukan. Tahap plan membuat draf beserta keyframe, sourceTime, sourceRange, transition, light dan tint. Ini adalah data bantu, bukan instruksi. Jika video memiliki audio, gunakan source.wav yang dihasilkan. Untuk mengganti audio jalankan plan di folder baru dengan --audio.

## JSON minimal

~~~json
{
  "title":"Sore di taman",
  "characters":{"Rani":{"shirt":"#C05238","style":"bun"}},
  "shots":[
    {"duration":2.4,"world":"park","camera":"arc",
     "actors":[{"name":"Rani","pose":"Senyum ramah","action":"wave"}],
     "caption":"Sampai besok!"}
  ]
}
~~~

Durasi dalam detik dikonversi ke 30 fps memakai pembulatan kumulatif. end eksklusif. Jangan isi levels, start atau end sendiri. referenceFrames mengunci durasi video ke jumlah frame yang setara di 30 fps. timeline.json dihasilkan ulang setiap QA. Edit story.json sebagai sumber utama.

| Properti | Nilai |
|---|---|
| characters | Objek dengan nama tokoh unik sebagai kunci. Isi opsional shirt, skin, hair dalam #RRGGBB, style dan role dari [katalog](katalog.md) dan accessories. |
| shots | Daftar berurutan dengan duration positif dan actors. |
| actors | Nol hingga dua objek dengan name yang didefinisikan dalam characters. Daftar kosong untuk shot lingkungan. |
| world | studio, park, beach, classroom, market, street, village, mountains, house, bedroom, kitchen, school, highway, city, warung, minimarket, mosque, hospital, terminal, ricefield |
| living | [Interaksi dan keadaan lokasi](living.md) |
| builder | [World Builder](world-builder.md) untuk enam lokasi baru. |
| vehicle, time, weather, subtitles | Lihat [aturan kontak dan waktu](katalog.md). |
| motion, distance | Opsional untuk [gerak dan kontak](physics.md). |
| camera | wide, push, pull, arc, crane, close. Close dengan dua pemain memakai tampilan lebar. |
| action | idle, walk, run, wave, jump, nod, think, talk dan [aksi tambahan](gerak.md) |
| pose | Nomor 1–24 atau nama di poses.json. Pilih pose untuk tiap aktor. |
| prop | none, star, book, ball, gift, phone, flower, box. Kardus memerlukan dua tangan. |
| caption | Teks opsional maksimal 96 karakter. Disarankan satu kalimat pendek. |
| speaker | Nama aktor yang berbicara. Default aktor pertama. |
| tint | Warna #RRGGBB untuk lapisan warna latar. |
| set | Daftar objek geometri tambahan di lingkungan. |
| direction, light, transition | Catatan pengarahan untuk agen. Mesin memakai potongan langsung dan lampu bawaan tiap dunia. |

## Geometri tambahan

Setiap aksesori atau objek set terdiri dari shape (box, sphere, cylinder, cone), color (#RRGGBB), at ([x,y,z]), size ([lebar, tinggi, kedalaman] positif), dan rotation opsional ([x,y,z] radian). Batas 160 objek per daftar. Sumbu Y ke atas. Kamera menghadap ke arah Z negatif. Untuk set, y=0 adalah lantai dan z sekitar -3 cocok untuk bagian depan bangunan. Untuk accessories, titik nol adalah pusat kepala dan lebar kepala 0,82. Lihat contoh topi dan rumah pada wisuda.json.

## Peta pose
1. **Sorak gembira** — Mata melengkung tertutup, alis naik, mulut lebar dengan lidah.
2. **Menyimak** — Mata terbuka mengarah ke lawan bicara, bibir rata.
3. **Heran** — Alis tinggi, mata membulat, mulut O kecil.
4. **Senyum ramah** — Tatapan lembut dengan ujung bibir terangkat.
5. **Tegas** — Pangkal alis turun dan bibir mengatup.
6. **Percaya diri** — Mata terpejam, satu sudut bibir naik.
7. **Kewalahan** — Mata terkatup rapat, alis terangkat ke tengah dan bibir tertekuk.
8. **Fokus** — Mata mengarah ke bawah dan alis sedikit menukik.
9. **Lelah** — Kelopak turun, alis berat dan ujung bibir merosot.
10. **Murung** — Tatapan rendah dan bibir melengkung turun.
11. **Cemas** — Alis bagian dalam naik, mata terbuka, mulut sedikit terbuka.
12. **Senyum gugup** — Alis khawatir dan senyum kecil asimetris.
13. **Senyum hangat** — Pipi terangkat, mata melengkung dan bibir tertutup.
14. **Tertawa** — Mata menyipit gembira, mulut terbuka bulat.
15. **Berpikir** — Pandangan menyamping ke atas, satu alis terangkat.
16. **Mengunyah** — Bibir mengerucut dengan gerakan rahang berulang.
17. **Meneguk** — Mata dipejamkan dan bibir membentuk lingkar kecil.
18. **Terlelap** — Kelopak tertutup rileks, alis datar, bibir tenang.
19. **Bertekad** — Tatapan lurus, alis menukik dengan senyum tipis.
20. **Menyapa** — Wajah cerah, bibir berganti antara O dan senyum.
21. **Malu** — Mata melirik ke bawah, alis miring, bibir pendek.
22. **Terkejut** — Mata terbuka lebar dengan pupil kecil, alis naik dan mulut O.
23. **Memohon maaf** — Tatapan khawatir ke samping dan mulut berbicara dengan sudut turun.
24. **Bingung** — Mata membulat, alis tidak sejajar, kepala miring dan mulut ternganga.

Skema untuk editor JSON tersedia di [story.schema.json](story.schema.json). Validator CLI juga memeriksa nama, panjang adegan dan jumlah frame.
