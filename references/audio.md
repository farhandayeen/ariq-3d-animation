# Audio Intelligence 1.9.0

Gunakan folder proyek baru. Tanpa `audioSync` atau `--speech`, proyek memakai perilaku audio sebelumnya.

## Dialog sintetis lokal

Setelah instalasi dasar, pasang dependensi opsional dalam lingkungan Python yang sama. Mesin eksternal eSpeak NG (GPL-3.0 atau lebih baru) tidak dibundel. Kode asli skill tetap Apache-2.0. Suara sintetis cocok untuk memeriksa ritme dan terdengar mekanis.

```sh
python3 -m pip install -r requirements-speech.txt
python3 scripts/ariq.py plan demo-suara --json examples/dialogue.json
python3 scripts/ariq.py qa demo-suara
```

Untuk naskah berisi caption, tambahkan `--speech tts` pada langkah plan. Mesin memilih cues eksplisit, lalu subtitle termasuk SRT, lalu caption shot. Untuk subtitle, pembicara mengikuti shot saat teks mulai. Bila berganti pembicara dalam satu shot, tulis cues eksplisit seperti [contoh](../examples/dialogue.json).

## Rekaman dan latar terpisah

```sh
python3 scripts/ariq.py plan rekaman --json examples/dialogue.json --speech source --audio vokal.wav --ambience latar.wav
python3 scripts/ariq.py qa rekaman
```

Siapkan vokal sepanjang cerita (contoh 9,8 detik, toleransi satu frame). Opsi latar boleh dihilangkan. Vokal diproses mono, latar stereo dipotong atau diisi senyap sesuai durasi. Sistem tidak memisahkan sumber, mengenali pembicara, atau mentranskripsi rekaman. Kebisingan di trek vokal bisa membuka mulut. Mode source memperkirakan bentuk dari huruf sepanjang frame bersuara. Tanpa teks, rahang mengikuti energi dengan bentuk A. Gunakan marks untuk mengoreksi waktu.

## Pengaturan audioSync

- Pilih mode `source` atau `tts`. Profil `voices` per nama memakai voice seperti id+f3, pitch 0–99 dan speed 90–300 kata per menit. Hanya TTS yang memakai profil. Ucapan yang terlalu panjang untuk percepatan maksimal 1,55× perlu dipersingkat atau diberi waktu tambahan.
- Tulis satu giliran per cue. Frame global mulai nol pada 30 fps, start termasuk, end tidak termasuk. Pembicara harus hadir dan terjaga sepanjang cue. Tumpang tindih ditolak. Teks maksimal 96 karakter. Subtitle eksplisit diutamakan. Gunakan captions false untuk menyembunyikan trek subtitle.
- `emotion` memilih nama dalam emotions.json. Energi mengatur aksen alis, pipi dan kepala. Ekspresi kembali ke animasi dasar setelah suara berhenti. Hanya pembicara yang berartikulasi.
- Contoh `"marks":[[0,"MBP"],[3,"A"],[9,"rest"]]` mengganti seluruh jalur bentuk bibir satu cue. Offset relatif terhadap start. Pilihan rest, MBP, FV, A, E, I, O, U, L dan S. Jeda senyap selalu menutup rahang. TTS menggunakan waktu fonem mesin jika marks tidak diisi.
- `gate` mengatur ambang RMS dalam dBFS (bawaan −48, rentang −80 hingga −15). `duck` menurunkan latar selama vokal (bawaan 13 dB, rentang 0–36). Waktu respons turun 12 ms dan pulih 180 ms.

## Audit tanpa MP4

Dengarkan dialogue.wav dan mix.wav (48 kHz, 1.600 sampel per kanal per frame). Cocokkan audio-report.json dengan qa-*.jpg dan qa.json. Periksa awal, puncak, jeda dan perubahan pembicara. Ubah story.json lalu jalankan qa lagi setelah koreksi. Render berikutnya menggunakan mix.wav yang diperiksa.
