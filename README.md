# Lembar Kerja Praktikum (LKP) — Pertemuan 09: Git & GitHub

**Mata Kuliah:** Pemrograman Web | **Program Studi:** S1 Teknologi Informasi (Semester 3)
**Topik:** Rekayasa Kolaboratif & Version Control (Git & GitHub Workflow)

## Identitas Regu

| Keterangan | Isian |
|---|---|
| Nomor Regu / Kelas | Regu 05 / S1 TI - Pagi |
| Tautan Repositori Tim | https://github.com/YogaKarang/pemweb-lab09-regu-05 |
| Anggota 1 (Tech Lead) | I Wayan Yoga Karang Saputra / `YogaKarang` (NIM: 42530013) |
| Anggota 2 (Dev Buku) | Gede Bagus Indra Tanaya / `gusinpng` (NIM: 42530034) |
| Anggota 3 (Dev Anggota) | I Komang Dika Gus Septa / `I-Komang-Dika-Gus-Septa` (NIM: 42530015) |

## Ringkasan Pekerjaan

| Tahap | Pelaksana | Hasil |
|---|---|---|
| Setup repo, `.gitignore`, `.env.example`, kerangka Express | Anggota 1 | Komit `chore(init)` di `main` |
| Modul Buku (`/api/buku`) | Anggota 2 | Cabang `feature/modul-buku`, PR #1 (merged) |
| Modul Anggota (`/api/anggota`) | Anggota 3 | Cabang `feature/modul-anggota`, PR #4 (merged) |
| Resolusi merge conflict di `app.js` | Anggota 3 | Komit `fix(merge)` |
| Tantangan `git revert` | Anggota 1 | PR #6 (bug) dan PR #7 (revert) ter-merge |

## I. Bukti Output Audit Log & Kontribusi Tim

> Catatan: output diambil dari cabang `main` setelah PR #7 (revert) ter-merge dan `git pull origin main` dijalankan.

**`git shortlog -sn --no-merges`**

```
     6  YogaKarang
     2  I Komang Dika Gus Septa
     1  Gede Bagus Indra Tanaya
```

**`git log --oneline --graph --all --decorate`**

```
*   a93ba2d (HEAD -> main, origin/main, origin/HEAD) Merge pull request #7 from YogaKarang/fix/revert-simulasi-bug
|\
| * 4f32f57 (origin/fix/revert-simulasi-bug, fix/revert-simulasi-bug) Revert "fix(simulasi): tambah bug sengaja untuk latihan revert"
|/
*   bac7f37 Merge pull request #6 from YogaKarang/fix/simulasi-bug
|\
| * f493050 (origin/fix/simulasi-bug, fix/simulasi-bug) fix(simulasi): tambah bug sengaja untuk latihan revert
|/
* d8963c2 docs(lkp): perbarui informasi kelas pada README
*   4e07d0d Merge pull request #5 from YogaKarang/docs/lkp
|\
| * ee103a7 (origin/docs/lkp, docs/lkp) docs(lkp): tambah lembar kerja praktikum
|/
*   da28f21 Merge pull request #4 from YogaKarang/feature/modul-anggota
|\
| * feda469 fix(merge): gabungkan pendaftaran rute buku dan anggota pada app.js
| * 7481634 feat(anggota): tambah endpoint direktori anggota pada rute /api/anggota
|/
*   120ed8f Merge pull request #1 from YogaKarang/feature/modul-buku
|\
| * 4b0c21d feat(buku): tambah endpoint katalog buku pada rute /api/buku
|/
* f95db22 chore(init): inisialisasi kerangka server express dan higiene gitignore
* 396f887 Initial commit
```

## II. Analisis Penyelesaian Merge Conflict & Tantangan Lab

### 1. Fungsi penanda konflik

- `<<<<<<< HEAD` menandai awal blok perubahan dari cabang yang sedang aktif di komputer lokal (pada praktikum ini `feature/modul-anggota`).
- `=======` adalah pemisah antara versi cabang lokal (di atasnya) dan versi cabang yang digabungkan (di bawahnya).
- `>>>>>>> origin/main` menandai akhir blok sekaligus asal perubahan yang masuk, yaitu cabang `origin/main`.

Ketiga penanda hanya tanda dari Git, sehingga semuanya harus dihapus saat konflik diselesaikan dan kode yang tersisa harus valid. Pada kasus ini kedua rute dipertahankan agar `/api/buku` dan `/api/anggota` aktif bersamaan.

### 2. Perintah pembersihan indeks Git jika `.env` terlanjur ter-commit

```bash
git rm --cached .env
echo ".env" >> .gitignore
git add .gitignore
git commit -m "chore(security): hapus .env dari pelacakan git"
git push
```

Opsi `--cached` hanya menghapus berkas dari pelacakan Git, sedangkan berkas `.env` di komputer tetap ada. Jika `.env` sudah sempat di-push, isinya masih tersimpan di riwayat komit, sehingga semua kredensial di dalamnya harus diganti dan riwayat dapat dibersihkan dengan `git filter-repo` atau BFG. Jika komit belum di-push, cukup jalankan `git reset --soft HEAD~1`, perbaiki `.gitignore`, lalu komit ulang.

### 3. Mengapa `git revert` lebih direkomendasikan daripada `git reset --hard` pada cabang bersama

- `git revert` membuat komit baru yang membatalkan perubahan, sehingga riwayat tetap utuh dan dapat diaudit.
- `git reset --hard` menulis ulang riwayat dan membuang komit. Untuk mengirimnya ke remote diperlukan `--force`, yang dapat menimpa pekerjaan anggota lain.
- Anggota lain yang sudah menarik komit lama akan memiliki riwayat berbeda dari remote, sehingga muncul konflik dan kekacauan sinkronisasi.
- `git revert` aman dijalankan melalui Pull Request, sedangkan `git reset --hard` pada cabang bersama tidak.

### 4. Tantangan Pemulihan Aman (`git revert`)

Cabang `fix/simulasi-bug` berisi bug sengaja (`throw new Error('Simulasi Bug Produksi')` pada rute `/`) dan di-merge ke `main`. Pemulihan dilakukan lewat cabang `fix/revert-simulasi-bug`:

```bash
git switch main && git pull origin main
git switch -c fix/revert-simulasi-bug
git revert <hash-komit-bermasalah>
git push -u origin fix/revert-simulasi-bug
```

Setelah itu PR diajukan ke `main`, di-merge, dan server diuji kembali dengan `node app.js` hingga kembali normal.

| Item | Isian |
|---|---|
| Hash komit bermasalah | `f493050` |
| Hash komit revert | `4f32f57` |
| Tautan PR bug | https://github.com/YogaKarang/pemweb-lab09-regu-05/pull/6 |
| Tautan PR revert | https://github.com/YogaKarang/pemweb-lab09-regu-05/pull/7 |

## III. Rubrik Verifikasi Asisten Laboratorium (Skala 1 - 4)

| No | Kriteria | Bobot | Skor (1 / 2 / 3 / 4) |
|---|---|---|---|
| 1 | Higiene Repositori & Conventional Commits | 25% | [ ] |
| 2 | Feature Branching & Pull Request Review | 30% | [ ] |
| 3 | Resolusi Merge Conflict & Git Revert | 30% | [ ] |
| 4 | Pemerataan Kontribusi Log & Oral Check-off | 15% | [ ] |

Nilai Akhir Praktikum = ((K1×0.25) + (K2×0.30) + (K3×0.30) + (K4×0.15)) / 4 × 100

Nilai Akhir Regu: ......... / 100

Nama & Paraf Asisten Lab: ....................................

Tanggal Verifikasi: ..... / ..... / 2026
