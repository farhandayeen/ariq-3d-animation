# Character Evolution 2.1.0

Gunakan blok dna hanya pada pemeran baru yang memerlukan profil. Pemeran tanpa dna tetap memakai jalur sebelumnya. Lihat [galeri](../assets/character-evolution.jpg) dan [16 adegan](../examples/character-evolution.json).

```sh
python3 scripts/ariq.py plan ../katalog --json examples/character-evolution.json
python3 scripts/ariq.py studio ../katalog
```

## Identitas

```json
{
  "characters": {
    "Ari": {
      "dna": {
        "id": "ari_01",
        "seed": 200,
        "ageGroup": "child",
        "head": {"shape": "softAngular", "cheek": 0.65, "jaw": 0.45},
        "cut": "messyFringe",
        "outfit": {"top": "schoolUniform", "bottom": "shorts", "shoes": "school"},
        "gear": ["backpack", "watch"]
      }
    }
  },
  "shots": [{"duration": 3, "actors": [{"name": "Ari", "turn": "spin"}], "director": {"size": "full"}}]
}
```

Isi minimal dna dengan id unik berisi 1–48 huruf ASCII, angka, garis bawah atau tanda hubung. Seed bilangan bulat 0–4294967295, bawaan 0. Generator memilih nilai kosong berdasarkan id, seed dan nama bidang. Warna eksplisit hair, shirt, iris, skin dan profil anatomy pada karakter dipertahankan. Ganti seed pada naskah sumber untuk menghasilkan variasi baru. Nilai yang sudah tersimpan eksplisit tetap terkunci.

Plan menyimpan profil lengkap di cast.json. Untuk memakai kembali profil di proyek lain, isi definisi karakter dengan `{"dnaRef":"ari_01"}` saja lalu gunakan `python3 scripts/ariq.py plan ../episode2 --json episode2.json --cast ../katalog/cast.json`. Simpan cast.json terpisah bersama sumber. Jika story.json disunting setelah plan, perbarui pustaka dengan menjalankan plan dari naskah itu ke folder baru.

## Pilihan model

- ageGroup meliputi baby, toddler, child, teen, youngAdult, adult dan senior. Profil mengatur skala total, ukuran kepala, posisi kepala dan lebar anggota tubuh. Gunakan ageGroup tanpa role. Pose bayi di katalog hanya untuk membandingkan proporsi.
- head.shape menerima softAngular, round dan square. cheek dan jaw bernilai 0–1. Kontur wajah mengikuti perubahan geometri kepala.
- cut menerima messyFringe, waves, coils, layeredBob, braids, tuft, sidepart, bun, buzz, ponytail, long dan receding.
- outfit.top menerima tee, sweater dan schoolUniform. bottom menerima shorts atau trousers. shoes menerima sneakers, school atau boots. Motif dan lipatan dibuat dari geometri statis.
- gear menerima glasses, watch, backpack, cap dan hijab. Pilih salah satu dari cap dan hijab. Helm menyembunyikan grup rambut dan penutup kepala.
- turn pada aktor idle menerima front, side dan spin. Gunakan kamera static dan ukuran full untuk memeriksa siluet.
- Lima jari masing-masing punya dua ruas. Tekukan mengikuti pose dan jenis pegangan. Gunakan prop box untuk dua tangan, phone atau flower untuk satu tangan. Genggaman menggunakan pose terprogram. Aksi khusus yang mengganti lengan dengan rig tersendiri dapat memakai tangan sederhana. Tinjau kontak di QA.
