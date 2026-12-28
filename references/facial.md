# Facial Intelligence 2.3.0

Aktifkan facial pada aktor yang dipilih per shot. Aktor tanpa opsi ini tetap memakai jalur lama. Gunakan [galeri](../assets/facial.jpg) untuk memilih nama dari [12 emosi dasar](emotions.json) dan [36 tambahan](facial.json).

```json
{
  "name": "Ari",
  "pose": 2,
  "facial": {
    "gaze": "auto",
    "blink": true,
    "micro": 0.6,
    "listen": true,
    "exaggeration": 1.2
  },
  "expression": [
    {"at": 0, "emotion": "Netral"},
    {"at": 0.5, "emotion": "Penasaran", "secondary": "Gugup", "blend": 0.3},
    {"at": 1, "emotion": "Terpukau", "intensity": 0.9}
  ]
}
```

## Kontrol

1. Rig mengubah permukaan kepala dan lapisan wajah bersama pada rahang, bibir, pipi, alis dan mata. Detail mata dan bibir dilukis di tekstur dinamis.
2. Atur titik expression dengan at menaik dari 0 hingga 1 dalam shot. blend adalah porsi emosi kedua (0–1, bawaan 0,5). intensity mengatur kekuatan campuran terhadap Netral.
3. micro mengatur gerak singkat alis, pipi dan kemiringan kepala (0–1, bawaan 0,5).
4. gaze menerima auto, partner, prop, camera atau free. Dalam mode auto, arahan lookAt eksplisit dipertahankan, lalu prioritas diberikan ke properti dan lawan bicara. Jika objek genggaman tidak terdeteksi, arah prop memakai perkiraan ke bawah. Gunakan free untuk mempertahankan lirikan bawaan ekspresi.
5. blink mengaktifkan kedipan dengan selang yang berubah mengikuti aktivitas dan durasi buka kembali mengikuti kelopak. Katalog mematikannya agar bentuk mata mudah dibandingkan. Untuk sleep gunakan pose tidur bawaan tanpa facial.
6. Dengan audioSync, penutur yang memakai facial mendapat tambahan CH, TH, R, KG, N dan W. Bentuk saat ini dipadukan dengan frame tetangga. rest dan MBP tetap tertutup. Gunakan marks untuk mengoreksi waktu. Penyelarasan rekaman tetap perkiraan berdasarkan teks dan energi suara, sebagaimana dijelaskan di [panduan audio](audio.md).
7. listen mengaktifkan tanggapan terhadap aksen dan kategori emosi lawan bicara empat frame sebelumnya. Memerlukan audioSync dan dua pemeran. Rahang pendengar tetap tertutup. Reaksi tidak menafsirkan isi kalimat.
8. exaggeration menguatkan atau melembutkan mata, alis dan mulut (0,5–1,6, bawaan 1). Saat berdialog, viseme mengambil alih bukaan mulut.

## Uji tanpa MP4

```sh
python3 scripts/ariq.py plan ../wajah --json examples/facial.json
python3 scripts/ariq.py studio ../wajah
python3 -m pip install -r requirements-speech.txt
python3 scripts/ariq.py plan ../percakapan --json examples/facial-dialogue.json
python3 scripts/ariq.py studio ../percakapan
```

Buka studio.html dan periksa qa.json serta audio-report.json untuk percakapan. Studio memakai gambar sampel, sehingga kedipan dan gerak singkat dapat terjadi di antara dua gambar.
