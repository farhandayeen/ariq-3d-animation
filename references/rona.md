# DNA visual RONA 3D

Acuan produksi ini milik Farhan Ariq Fedayeen. RONA memakai rig, dunia, dan pustaka produksi ariq-3d-animation yang terkumpul hingga v3.1.0. [Ke mana bintangnya?](../examples/layang.json) adalah naskah pembanding. [Cuplikan render asli](../assets/rona-reference.jpg) memperlihatkan komposisi taman, gerak dan tampilan bahan. Subtitle baku produksi baru mengikuti revisi Episode 1.

## Pakai ketika membuat cerita baru

- Mulai dengan preset `rona`, bawaan `plan` dan `produce`. Preset ini memakai pencahayaan dan material dasar renderer yang menghasilkan contoh taman. Pastikan naskah baru memakai `styleProfile: "rona-3.1"`. Setelan visual eksplisit dalam naskah tetap dapat dipakai apabila pengguna memintanya.
- Karakter punya kepala membulat dengan sudut lembut, siluet tubuh ringkas, mata dan alis terbaca, serta rambut berkelompok. Mulai dari rig RONA. Tetapkan warna, gaya rambut, proporsi, dan aksesori tokoh berulang di pustaka [Character Evolution](evolution.md). Gunakan pose dan ekspresi v3.1.0 sesuai perubahan emosi. Pertahankan arah pandang dan kontak tangan saat berganti shot.
- Gunakan warna permukaan yang mudah dibedakan, sorot lembut pada rambut dan kulit, serta cahaya lingkungan yang menjaga wajah terbaca. Pilih lokasi, waktu, dan [efek lingkungan](atmosphere.md) sesuai cerita. Saat memakai [World Builder Pro](world-pro.md), pertahankan denah, pintu, properti, dan orientasi antarpotongan.
- Gunakan ukuran gambar sesuai fungsi beat. Shot lebar menetapkan ruang, medium memperjelas interaksi, dan close-up memberi perhatian pada reaksi atau petunjuk. Jaga rambut, wajah dan bagian tubuh yang sedang beraksi dalam bingkai vertikal. Gunakan [Cinematic Director](director.md) bila framing dan arah pandang perlu dikunci.
- Gunakan [pustaka gerak](gerak.md), [fisika kontak](physics.md), dan [Advanced Motion](advanced-motion.md) saat aksi membutuhkannya. Periksa pijakan, genggaman, kendaraan dan pose per frame di Studio Review. Hilangkan gerak idle yang mengganggu fokus shot saat diperlukan.
- Subtitle `rona` memakai Anton 53 px, teks putih kapital, tepi gelap, bayangan tipis dan label pembicara emas. Bagi dialog ke frasa pendek berdasarkan jeda bicara. Pisahkan dua pembicara pada cue yang berbeda. Gunakan `subtitleSpeaker` untuk nama narator tetap, `speaker` pada cue untuk pembicara tertentu, atau pembicara shot. Periksa teks terhadap aksi dan wajah dalam bingkai.
- Tambahkan langkah, benturan, suara benda, dan suasana lokasi melalui [Earshot](earshot.md) saat bunyi membantu cerita. Pertahankan narasi dan lip-sync yang telah dikunci. Gunakan [Studio Review](review.md) untuk meninjau cue, subtitle, framing, dan set sebelum render.
- Bandingkan sedikitnya satu shot pembuka, satu shot aksi, dan satu shot reaksi dengan acuan visual pada ukuran ponsel. Periksa siluet, wajah, keterbacaan bahan, warna, pijakan dan area subtitle.

Preset `original` mereproduksi contoh pembanding dengan subtitle klasik. Contoh bawaan mengambil sudut arc, push, dan crane dari naskahnya. Fitur v3.1.0 seperti Signature, bloom, depth of field, dan grade sinematik dapat dipilih untuk kebutuhan adegan atau arahan produksi.

Atribusi dan ketentuan distribusi kode, contoh, serta aset mengikuti LICENSE dan NOTICE. Aset atau audio dari pihak lain mengikuti lisensinya masing-masing.
