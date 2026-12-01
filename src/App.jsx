import React, { useState, useEffect } from "react";

// ============================================================
// TAUTAN MODUL PDF JUZ 2 (GOOGLE DRIVE)
// Format wajib: https://drive.google.com/file/d/ID_FILE_ANDA/preview
// ============================================================
const DEFAULT_PDF_DRIVE_URL =
  "https://drive.google.com/file/d/GANTI_DENGAN_ID_FILE_PDF_JUZ_2/preview";

const INITIAL_TEACHERS = [
  {
    id: "t1",
    name: "Ust. Hasan Basri, S.Pd.I",
    role: "Guru Mapel Kelas 3",
    code: "MLM-001",
    email: "hasan@ishlah.sch.id",
    password: "123",
    defaultClass: "Kelas 3A",
  },
  {
    id: "t2",
    name: "Ustzh. Fatimah Az-Zahra",
    role: "Guru Mapel Kelas 4",
    code: "MLM-002",
    email: "fatimah@ishlah.sch.id",
    password: "123",
    defaultClass: "Kelas 4A",
  },
  {
    id: "t3",
    name: "Ust. Fauzi Rahman, M.Pd",
    role: "Guru Mapel Kelas 5 & 6",
    code: "MLM-003",
    email: "fauzi@ishlah.sch.id",
    password: "123",
    defaultClass: "Kelas 5A",
  },
];

const CLASSES = [
  "Kelas 3A",
  "Kelas 3B",
  "Kelas 4A",
  "Kelas 4B",
  "Kelas 5A",
  "Kelas 5B",
  "Kelas 6A",
  "Kelas 6B",
];

const INITIAL_STUDENTS = [
  { id: "s1", name: "Ahmad Zaki", className: "Kelas 3A", page: 1, status: "Lancar", note: "Dengung ghunnah stabil 2 harokat" },
  { id: "s2", name: "Aisyah Humaira", className: "Kelas 3A", page: 6, status: "Lancar", note: "Iqlab sudah tepat berubah bunyi mim" },
  { id: "s3", name: "Muhammad Rayyan", className: "Kelas 4A", page: 15, status: "Perlu Pengulangan", note: "Perhatikan panjang Mad Layyin saat waqof" },
  { id: "s4", name: "Naila Putri", className: "Kelas 5A", page: 27, status: "Lancar", note: "Saktah dan Imalah sudah sesuai talqin" },
  { id: "s5", name: "Fathan Al-Farizi", className: "Kelas 6A", page: 44, status: "Lancar", note: "Siap lanjut praktik surat panjang Al-Mulk" },
];

const SYLLABUS_JUZ_2 = [
  {
    part: 1,
    grade: "Kelas 3 SD",
    fase: "Fase B",
    title: "Bagian 1 (Kelas 3 SD): Ghunnah, Nun Sukun/Tanwin, Mim Sukun & Jenis Idgham",
    range: "Hal. 1–12",
    summary: "Fondasi tajwid tingkat lanjut untuk Kelas 3 SD (Semester 1: Hal. 1–6 | Semester 2: Hal. 7–12).",
    items: [
      { page: "1", grade: "Kelas 3 SD", fase: "Fase B", semester: "Semester 1", title: "Ghunnah (الْغُنَّةُ)", focus: "Huruf Nun dan Mim bertasydid (نّ - مّ) seperti pada إِنَّهُ dan وَلَمَّا dibaca berdengung merdu selama 2 harokat. Latihan QS. An-Nas, Al-Insan: 3, Ad-Duha: 9–11, Al-Fath: 1.", tp: "Peserta didik mampu melafalkan bacaan Ghunnah pada huruf Nun dan Mim bertasydid dengan dengung 2 harokat secara tepat dalam potongan ayat." },
      { page: "2", grade: "Kelas 3 SD", fase: "Fase B", semester: "Semester 1", title: "Peta 4 Hukum Nun Sukun (نْ) dan Tanwin", focus: "Pemetaan pertemuan Nun sukun/tanwin dengan 28 huruf hijaiyah: Idzhar (6 huruf), Idgham (6 huruf), Iqlab (ب), dan Ikhfa (15 huruf).", tp: "Peserta didik mampu mengklasifikasikan 4 hukum bacaan Nun sukun dan Tanwin beserta kelompok hurufnya." },
      { page: "3", grade: "Kelas 3 SD", fase: "Fase B", semester: "Semester 1", title: "Idzhar", focus: "Hukum Idzhar dibaca jelas tanpa dengung saat bertemu 6 huruf tenggorokan (ء ه ع ح غ خ), disertai 11 baris latihan ayat.", tp: "Peserta didik mampu membaca bacaan Idzhar secara jelas tanpa dengung pada 11 baris latihan ayat." },
      { page: "4", grade: "Kelas 3 SD", fase: "Fase B", semester: "Semester 1", title: "Idgham & Pengecualian (Idzhar Mutlaq)", focus: "Memasukkan bunyi Nun sukun/tanwin dengan hentakan halus 1–2 harokat (ي ن م و), tanpa ghunnah (ل ر), serta 4 pengecualian (Idzhar Mutlaq): دُنْيَا، بُنْيَانٌ، صِنْوَانٌ، قِنْوَانٌ.", tp: "Peserta didik mampu menerapkan hukum Idgham dan membedakannya dengan 4 kata pengecualian Idzhar Mutlaq." },
      { page: "5", grade: "Kelas 3 SD", fase: "Fase B", semester: "Semester 1", title: "Idgham Bighunnah vs. Idgham Bilaghunnah", focus: "Perbandingan langsung contoh Idgham berdengung (وَمَنْ يَعْمَلْ، عَامِلَةٌ نَاصِبَةٌ) dan tanpa dengung (أَشْتَاتًا لِيُرَوْا، مِنْ رَبِّهِمْ), ditutup 7 baris latihan identifikasi.", tp: "Peserta didik mampu membedakan pelafalan Idgham Bighunnah dan Idgham Bilaghunnah secara praktis." },
      { page: "6", grade: "Kelas 3 SD", fase: "Fase B", semester: "Semester 1", title: "Iqlab", focus: "Nun sukun/tanwin bertemu huruf Ba (ب) diganti bunyi Mim (م) dan mendengung, disertai 11 baris latihan ayat (مِنْ بَيْنِ، بِذَنْبِهِمْ، مِنْ بَعْدِ, dll.).", tp: "Peserta didik mampu melafalkan hukum Iqlab dengan mengubah bunyi Nun sukun/tanwin menjadi Mim berdengung." },
      { page: "7", grade: "Kelas 3 SD", fase: "Fase B", semester: "Semester 2", title: "Ikhfa (Bagian 1)", focus: "Nun sukun/tanwin bertemu huruf Ikhfa dibaca berdengung merdu. Memuat 11 baris contoh untuk huruf ص، د، ث، ك، ج، س، ق، ش، ذ، ط، dan ز.", tp: "Peserta didik mampu menyamarkan bunyi Nun sukun/tanwin dengan dengung merdu pada 11 huruf pertama Ikhfa." },
      { page: "8", grade: "Kelas 3 SD", fase: "Fase B", semester: "Semester 2", title: "Ikhfa (Bagian 2)", focus: "Lanjutan 4 huruf tersisa (ف، ت، ض، ظ) beserta 8 baris latihan campuran hukum Ikhfa dalam potongan ayat.", tp: "Peserta didik mampu menguasai seluruh 15 huruf Ikhfa dan menerapkannya pada latihan campuran ayat." },
      { page: "9", grade: "Kelas 3 SD", fase: "Fase B", semester: "Semester 2", title: "3 Hukum Bacaan Mim Sukun (مْ)", focus: "Idzhar Syafawi (jelas), Ikhfa Syafawi (bertemu ب, dengung 2 harokat), dan Idgham Miimi (bertemu م, dengung 2 harokat) + 8 baris latihan.", tp: "Peserta didik mampu membedakan hukum Idzhar Syafawi, Ikhfa Syafawi, dan Idgham Miimi." },
      { page: "10", grade: "Kelas 3 SD", fase: "Fase B", semester: "Semester 2", title: "Latihan Mim Sukun", focus: "10 contoh tambahan Idzhar Syafawi serta perbandingan berpasangan antara 6 contoh Ikhfa Syafawi dan 6 contoh Idgham Miimi.", tp: "Peserta didik mampu melafalkan perbandingan Ikhfa Syafawi dan Idgham Miimi dengan ketukan dengung yang stabil." },
      { page: "11", grade: "Kelas 3 SD", fase: "Fase B", semester: "Semester 2", title: "Idgham Mutamatsilain (إِدْغَامُ الْمُتَمَاثِلَيْنِ)", focus: "Pertemuan dua huruf yang sama (ب، ت، د، ذ، ع، ف، ك، ل، ه) sehingga huruf pertama dimasukkan ke huruf kedua + hadis keutamaan belajar Al-Qur'an (HR. Bukhari & Muslim).", tp: "Peserta didik mampu mengidghamkan dua huruf identik yang bertemu dalam bacaan Al-Qur'an." },
      { page: "12", grade: "Kelas 3 SD", fase: "Fase B", semester: "Semester 2", title: "Idgham Mutajanisain & Idgham Mutaqaribain", focus: "Idgham Mutajanisain (ت→ط، ت→د، ط→ت، د→ت، ث→ذ، ذ→ظ) dan Idgham Mutaqaribain (ق→ك، ب→م، ل→ر): huruf pertama dianggap tidak ada dan dimasukkan ke huruf kedua.", tp: "Peserta didik mampu menerapkan kaidah peleburan huruf pada Idgham Mutajanisain dan Idgham Mutaqaribain." },
    ],
  },
  {
    part: 2,
    grade: "Kelas 4 SD",
    fase: "Fase B",
    title: "Bagian 2 (Kelas 4 SD): Hukum Waqof, Huruf Muqotho'ah, Tasydid & Tanda Waqof",
    range: "Hal. 13–26",
    summary: "Penguasaan teknik berhenti (waqof), fawatihus suwar, dan makhraj untuk Kelas 4 SD (Semester 1: Hal. 13–19 | Semester 2: Hal. 20–26).",
    items: [
      { page: "13", grade: "Kelas 4 SD", fase: "Fase B", semester: "Semester 1", title: "Mad 'Aridh Lissukun", focus: "Waqof di akhir ayat saat Mad Thobi'i bertemu huruf yang disukunkan karena berhenti, dibaca panjang 6 harokat. Latihan QS. Al-Fatihah & 5 contoh perubahan akhir ayat.", tp: "Peserta didik mampu melafalkan Mad 'Aridh Lissukun sepanjang 6 harokat saat berhenti di akhir ayat." },
      { page: "14", grade: "Kelas 4 SD", fase: "Fase B", semester: "Semester 1", title: "Mad 'Iwad", focus: "Tanwin fathah di akhir ayat (waqof) diubah menjadi fathah dan dibaca panjang 2 harokat (تَوَّابًا → تَوَّابَا). Dilengkapi 7 contoh dan latihan QS. Al-Fath: 1–3.", tp: "Peserta didik mampu mengubah bunyi tanwin fathah menjadi mad 2 harokat ketika waqof." },
      { page: "15", grade: "Kelas 4 SD", fase: "Fase B", semester: "Semester 1", title: "Mad Layyin vs. Mad 'Aridh Lissukun", focus: "Perbandingan Mad Layyin (الْبَيْتِ، خَوْفٍ — QS. Quraisy) dan Mad 'Aridh Lissukun (لَكَنُودٌ، لَشَهِيدٌ — QS. Al-'Adiyat: 6–11), panjang 6 harokat.", tp: "Peserta didik mampu membedakan struktur dan bacaan Mad Layyin serta Mad 'Aridh Lissukun saat waqof." },
      { page: "16", grade: "Kelas 4 SD", fase: "Fase B", semester: "Semester 1", title: "Doa Qunut (دُعَاءُ الْقُنُوتِ)", focus: "Latihan khusus memperhatikan akhir kalimat yang bukan Mad Thobi'i (pola bunyi Layyin seperti هَدَيْتَ، عَافَيْتَ، قَضَيْتَ) hingga lancar dan hafal.", tp: "Peserta didik mampu membaca dan menghafal Doa Qunut dengan ketepatan panjang-pendek akhir kalimat." },
      { page: "17", grade: "Kelas 4 SD", fase: "Fase B", semester: "Semester 1", title: "Waqof Pendek & Pantulan Qolqolah", focus: "Huruf terakhir yang disukunkan dibaca pendek karena tidak didahului mad, disertai pantulan Qolqolah (أَحَدٌ، الْفَلَقِ). Latihan QS. Al-Ikhlas dan QS. Al-Falaq.", tp: "Peserta didik mampu menghentikan bacaan secara pendek tanpa memanjangkan harokat disertai pantulan Qolqolah." },
      { page: "18", grade: "Kelas 4 SD", fase: "Fase B", semester: "Semester 1", title: "Waqof Sukun Tipis (Tidak Dihentakkan)", focus: "Contoh akhir ayat yang disukunkan dan dibaca tipis tanpa hentakan keras (وَالْفَجْرِ، وَلَيَالٍ عَشْرٍ، وَالْفَتْحُ), dilanjutkan latihan QS. Al-Qadr.", tp: "Peserta didik mampu mewaqofkan huruf non-qolqolah secara tipis dan bersih tanpa pantulan." },
      { page: "19", grade: "Kelas 4 SD", fase: "Fase B", semester: "Semester 1", title: "Ta Marbuthoh (ة → هْ) & Ro Bertasydid di Akhir Ayat", focus: "Perubahan Ta Marbuthoh menjadi Ha sukun saat waqof (الْقِيَامَةُ → الْقِيَامَهْ), waqof pendek, serta Ro bertasydid (الْمُسْتَقَرُّ) ditahan 1 harokat. Latihan QS. Al-Qiyamah: 1–12.", tp: "Peserta didik mampu mewaqofkan Ta Marbuthoh menjadi Ha sukun dan menahan Ro tasydid dengan tepat." },
      { page: "20", grade: "Kelas 4 SD", fase: "Fase B", semester: "Semester 2", title: "14 Huruf Muqotho'ah", focus: "Daftar 14 huruf (ا ح ر س ص ط ع ق ك ل م ن ه ي) di 29 awal surat beserta rincian harokat tiap pola (الم، المص، الر، المر، طه، يس، عسق، كهيعص, dll.).", tp: "Peserta didik mampu mengenali 14 huruf Muqotho'ah dan panjang harokat setiap polanya." },
      { page: "21", grade: "Kelas 4 SD", fase: "Fase B", semester: "Semester 2", title: "Latihan Huruf Muqotho'ah", focus: "Membaca dengan suara keras tanpa ragu pada awal surat Yasin, Asy-Syura, An-Naml, Asy-Syu'ara/Al-Qasas, Maryam, Qaf, Shad, dan Al-Qalam.", tp: "Peserta didik mampu melafalkan pembuka surat (Fawatihus Suwar) dengan suara lantang dan durasi mad yang tepat." },
      { page: "22", grade: "Kelas 4 SD", fase: "Fase B", semester: "Semester 2", title: "Tasydid (Syiddah) & Makhraj (Bagian 1)", focus: "Pengelompokan sifat bunyi huruf bertasydid/sukun: Ghunnah 2 harokat (م، ن), memantul Qolqolah (ق، ط، ب، ج، د), dan berhembus halus (ت، ث، ح).", tp: "Peserta didik mampu mempraktikkan penekanan huruf bertasydid sesuai sifat ghunnah, qolqolah, dan hams." },
      { page: "23", grade: "Kelas 4 SD", fase: "Fase B", semester: "Semester 2", title: "Tasydid & Makhraj (Bagian 2)", focus: "Lanjutan latihan kategori berhembus halus untuk 14 huruf: خ، ذ، ر، ز، س، ش، ص، ظ، ع، غ، ف، ك، ل، dan ه.", tp: "Peserta didik mampu melafalkan huruf-huruf bertasydid dengan aliran suara/nafas yang proporsional." },
      { page: "24", grade: "Kelas 4 SD", fase: "Fase B", semester: "Semester 2", title: "Tasydid & Makhraj (Bagian 3)", focus: "Kategori tidak berhembus (ء، ض), dibaca halus Layyin (و، ي), latihan doa untuk orang tua, potongan QS. Nuh: 21–22, dan kutipan QS. Al-Insyiqaq: 6.", tp: "Peserta didik mampu membedakan pelafalan huruf syiddah (ء، ض) dan layyin (و، ي) saat bertasydid." },
      { page: "25", grade: "Kelas 4 SD", fase: "Fase B", semester: "Semester 2", title: "Tanda Waqof", focus: "Pengenalan 5 tanda berhenti: لا (dilarang berhenti), ج (boleh berhenti/sambung), صلے (sambung lebih utama), قلی (berhenti lebih utama), م (harus berhenti). Latihan QS. At-Tin.", tp: "Peserta didik mampu memahami dan mematuhi 5 tanda waqof utama dalam surat Al-Qur'an." },
      { page: "26", grade: "Kelas 4 SD", fase: "Fase B", semester: "Semester 2", title: "Tanda Waqof Muroqobah", focus: "Kaidah berhenti di salah satu dari dua tanda titik tiga (لَا رَيْبَ ۛ فِيهِ ۛ). Latihan QS. Al-Baqarah: 1–5, QS. Al-Insyiqaq: 14–15, dan QS. Al-Baqarah: 96.", tp: "Peserta didik mampu menerapkan kaidah berhenti pada salah satu tanda Waqof Muroqobah." },
    ],
  },
  {
    part: 3,
    grade: "Kelas 5 SD",
    fase: "Fase C",
    title: "Bagian 3 (Kelas 5 SD): Bacaan Ghorib, Qolqolah, Hukum Ro & Ragam Hukum Mad",
    range: "Hal. 27–39",
    summary: "Pendalaman bacaan khusus (ghorib), tafkhim-tarqiq, dan hukum mad cabang untuk Kelas 5 SD (Semester 1: Hal. 27–33 | Semester 2: Hal. 34–39).",
    items: [
      { page: "27", grade: "Kelas 5 SD", fase: "Fase C", semester: "Semester 1", title: "Bacaan Ayat-Ayat Ghoribah", focus: "6 bacaan khusus (wajib talqin Mu'allim): Imalah (مَجْرِيهَا), Isymam (لَا تَأْمَنَّا), Naql (بِئْسَ الِاسْمُ), Tashil (أَأَعْجَمِيٌّ), Saktah (4 tempat), dan Badal (اِيتُونِي).", tp: "Peserta didik mampu melafalkan 6 bacaan ghoribah dalam Al-Qur'an sesuai bimbingan talaqqi Mu'allim." },
      { page: "28", grade: "Kelas 5 SD", fase: "Fase C", semester: "Semester 1", title: "Badal Shod menjadi Sin & Kata 'Ana' (أَنَا)", focus: "4 tempat khusus huruf Shod terkait bacaan Sin (QS. 2:245, 7:69, 88:22, 52:37) serta kata أَنَا yang dibaca pendek.", tp: "Peserta didik mampu mengenali 4 tempat khusus bacaan Shod/Sin dan membaca pendek lafadz أَنَا." },
      { page: "29", grade: "Kelas 5 SD", fase: "Fase C", semester: "Semester 1", title: "Nun Wiqoyah (نُونُ الْوِقَايَةِ)", focus: "Tanwin disambung Hamzah Washol diganti Nun kasrah (مُحَمَّدٍ الَّذِي → مُحَمَّدِنِ الَّذِي; أَحَدٌ اللَّهُ → أَحَدُنِ اللَّهُ) — 11 contoh latihan.", tp: "Peserta didik mampu menyambung bacaan tanwin yang bertemu Hamzah Washol menggunakan Nun Wiqoyah." },
      { page: "30", grade: "Kelas 5 SD", fase: "Fase C", semester: "Semester 1", title: "Hamzah Washol & Tulisan Panjang Dibaca Pendek", focus: "Alif di awal kalimat dibaca jelas (اِسْتَغْفِرِ) vs. di tengah kalimat tidak dibaca (وَاسْتَغْفِرِ), serta kata khusus dibaca pendek (أَنَا، لٰكِنَّا، ثَمُودَا، مِائَةُ، قَوَارِيرَا).", tp: "Peserta didik mampu membedakan pelafalan Hamzah Washol di awal/tengah kalimat serta kata bertanda shifir." },
      { page: "31", grade: "Kelas 5 SD", fase: "Fase C", semester: "Semester 1", title: "Qolqolah Shughro & Qolqolah Kubro", focus: "Pembedaan Qolqolah Shughro (tipis, sukun asli di tengah) dengan Qolqolah Kubro (tebal, disukunkan karena waqof). Latihan QS. Al-Insyirah lengkap.", tp: "Peserta didik mampu membedakan pantulan Qolqolah Shughro dan Qolqolah Kubro dalam surat pendek." },
      { page: "32", grade: "Kelas 5 SD", fase: "Fase C", semester: "Semester 1", title: "Hukum Huruf Ro (Tafkhim & Tarqiq)", focus: "Ro dibaca tebal (رَ، رُ، أَرْ، أُرْ) vs. tipis (رِ، إِرْ). Dilengkapi latihan ayat singkat serta bacaan tartil QS. Saba': 36–37.", tp: "Peserta didik mampu melafalkan huruf Ro secara tebal (Tafkhim) maupun tipis (Tarqiq) sesuai harokatnya." },
      { page: "33", grade: "Kelas 5 SD", fase: "Fase C", semester: "Semester 1", title: "Latihan Tartil & Merdu", focus: "Praktik membaca tartil QS. Al-Ahzab: 35 (إِنَّ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ...) disertai tugas identifikasi nama surat dan nomor ayat.", tp: "Peserta didik mampu membaca ayat panjang secara tartil dengan memperhatikan seluruh hukum tajwid sebelumnya." },
      { page: "34", grade: "Kelas 5 SD", fase: "Fase C", semester: "Semester 2", title: "Mad Wajib Muttashil", focus: "Mad bertemu Hamzah dalam satu lafadz, dibaca panjang 6 harokat, dilengkapi 12 contoh ayat (جَاءَ، سَوَاءٌ، السَّمَاءِ، أَوْلِيَاءَ, dll.).", tp: "Peserta didik mampu mengidentifikasi dan membaca Mad Wajib Muttashil sepanjang 6 harokat." },
      { page: "35", grade: "Kelas 5 SD", fase: "Fase C", semester: "Semester 2", title: "Mad Jaiz Munfashil", focus: "Mad bertemu Hamzah dalam dua kalimat terpisah, dibaca panjang 5 harokat, dilengkapi 11 contoh ayat (وَلَا أَنْتُمْ، بِمَا أُنْزِلَ، قَالُوا إِنَّمَا, dll.).", tp: "Peserta didik mampu membedakan Mad Jaiz Munfashil (5 harokat) dengan Mad Wajib Muttashil (6 harokat)." },
      { page: "36", grade: "Kelas 5 SD", fase: "Fase C", semester: "Semester 2", title: "Mad Lazim Mutsaqqol Kilmi", focus: "Mad Thobi'i bertemu tasydid, dibaca panjang 6 harokat lalu dihentakkan halus 1 harokat. Bedah kata وَلَا الضَّالِّينَ + 6 contoh lainnya.", tp: "Peserta didik mampu melafalkan Mad Lazim Mutsaqqol Kilmi dengan panjang 6 harokat dan penekanan tasydid yang tepat." },
      { page: "37", grade: "Kelas 5 SD", fase: "Fase C", semester: "Semester 2", title: "Tanda Panjang & Penerapan Mad", focus: "Penjelasan tanda layar/bendera (>2 harokat) melalui bedah tajwid QS. An-Nasr dan QS. Al-Kafirun (termasuk Alif pendek pada أَنَا).", tp: "Peserta didik mampu membedakan ragam hukum mad bertanda layar/bendera dalam QS. An-Nasr dan Al-Kafirun." },
      { page: "38", grade: "Kelas 5 SD", fase: "Fase C", semester: "Semester 2", title: "Mad Shilah Qoshiroh & Shilah Thowilah (Ayat Kursi)", focus: "Shilah Qoshiroh (2 harokat: لَهُ مَا) dan Shilah Thowilah (5 harokat: عِنْدَهُ إِلَّا) disertai teks lengkap Ayat Kursi (QS. Al-Baqarah: 255).", tp: "Peserta didik mampu menerapkan hukum Mad Shilah Qoshiroh dan Thowilah dalam bacaan Ayat Kursi." },
      { page: "39", grade: "Kelas 5 SD", fase: "Fase C", semester: "Semester 2", title: "Mad Farqi", focus: "Dibaca panjang 2–6 harokat dan hanya terdapat pada 4 ayat di dalam Al-Qur'an: الذَّكَرَيْنِ (QS. 6:143–144) serta آللَّهُ (QS. 10:59 & 27:59).", tp: "Peserta didik mampu mengenali dan melafalkan Mad Farqi pada 4 tempat khusus dalam Al-Qur'an." },
    ],
  },
  {
    part: 4,
    grade: "Kelas 6 SD",
    fase: "Fase C",
    title: "Bagian 4 (Kelas 6 SD): Ayat Pilihan, Doa, Evaluasi Akhir & Khotmil Qur'an",
    range: "Hal. 40–48",
    summary: "Pemantapan bacaan tartil komprehensif, doa-doa utama, dan persiapan kelulusan Juz 2 Kelas 6 SD (Semester 1: Hal. 40–44 | Semester 2: Hal. 45–48).",
    items: [
      { page: "40", grade: "Kelas 6 SD", fase: "Fase C", semester: "Semester 1", title: "7 Ayat Penguat Hati (Bagian 1)", focus: "Latihan membaca tartil 6 ayat pertama dari 7 ayat pilihan (QS. At-Taubah: 51, Yunus: 107, Hud: 6, Hud: 56, Al-'Ankabut: 60, dan Fatir: 2).", tp: "Peserta didik mampu membaca 6 ayat pilihan penguat tauhid dengan tartil dan makhraj yang fasih." },
      { page: "41", grade: "Kelas 6 SD", fase: "Fase C", semester: "Semester 1", title: "7 Ayat Penguat Hati (Bagian 2) & Sayyidul Istighfar", focus: "Lanjutan ayat ke-7 (QS. Az-Zumar: 38) diikuti teks lengkap bacaan Sayyidul Istighfar (اللَّهُمَّ أَنْتَ رَبِّي...).", tp: "Peserta didik mampu membaca dan menghafal Sayyidul Istighfar dengan pelafalan bahasa Arab yang benar." },
      { page: "42", grade: "Kelas 6 SD", fase: "Fase C", semester: "Semester 1", title: "Cara Membaca Doa", focus: "Urutan berdoa: (1) sholawat, (2) basmalah & hamdalah lengkap, (3) doa sesuai hajat, (4) doa sapu jagat & penutup, disertai pesan berbakti kepada orang tua.", tp: "Peserta didik mampu mempraktikkan adab dan urutan pembuka hingga penutup doa secara tertib." },
      { page: "43", grade: "Kelas 6 SD", fase: "Fase C", semester: "Semester 1", title: "Doa Mohon Diperbaiki Segala Urusan & Doa Keselamatan", focus: "Teks Arab dan terjemahan doa perbaikan urusan agama, dunia, akhirat, kehidupan, serta kematian, diikuti doa keselamatan.", tp: "Peserta didik mampu melafalkan doa perbaikan urusan dan doa keselamatan dengan fasih dan memahami artinya." },
      { page: "44", grade: "Kelas 6 SD", fase: "Fase C", semester: "Semester 1", title: "Evaluasi Akhir (QS. Al-Baqarah: 285–286)", focus: "Teks QS. Al-Baqarah: 285–286 (آمَنَ الرَّسُولُ...) untuk dibaca berulang-ulang sampai lancar, tartil, dan hafal.", tp: "Peserta didik lulus evaluasi kelancaran dan hafalan dua ayat terakhir Surat Al-Baqarah." },
      { page: "45–47", grade: "Kelas 6 SD", fase: "Fase C", semester: "Semester 2", title: "Latihan Surat Utuh (QS. Al-Mulk)", focus: "Teks lengkap Surat Al-Mulk (Surat ke-67, Juz 29, Makkiyah, 30 Ayat) sebagai praktik membaca surat panjang secara utuh.", tp: "Peserta didik mampu membaca Surat Al-Mulk (30 ayat) secara utuh dengan menjaga konsistensi tajwid dan waqof." },
      { page: "48", grade: "Kelas 6 SD", fase: "Fase C", semester: "Semester 2", title: "Daftar Surat & Doa Khotmil Qur'an", focus: "Tabel surat ke-101 (Al-Qari'ah) s.d. ke-114 (An-Nas), Doa Khotmil Qur'an (اللَّهُمَّ ارْحَمْنِي بِالْقُرْآنِ...), dan pesan khatam minimal setahun sekali.", tp: "Peserta didik mampu membaca Doa Khotmil Qur'an dan siap mengikuti munaqosyah kelulusan Juz 2." },
    ],
  },
];

export default function App() {
  const [teachers, setTeachers] = useState(() => {
    const saved = localStorage.getItem("ishlah_juz2_teachers");
    return saved ? JSON.parse(saved) : INITIAL_TEACHERS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("ishlah_juz2_session");
    return saved ? JSON.parse(saved) : null;
  });

  const [authTab, setAuthTab] = useState("login");
  const [loginEmail, setLoginEmail] = useState("hasan@ishlah.sch.id");
  const [loginPassword, setLoginPassword] = useState("123");
  const [loginClass, setLoginClass] = useState("Kelas 3A");
  const [authError, setAuthError] = useState("");

  const [regName, setRegName] = useState("");
  const [regCode, setRegCode] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regClass, setRegClass] = useState("Kelas 3A");

  const [activeTab, setActiveTab] = useState("silabus");
  const [selectedGradeFilter, setSelectedGradeFilter] = useState("Semua");
  const [selectedPageObj, setSelectedPageObj] = useState(SYLLABUS_JUZ_2[0].items[0]);

  const [pdfUrl, setPdfUrl] = useState(() => {
    return localStorage.getItem("ishlah_juz2_pdf_url") || DEFAULT_PDF_DRIVE_URL;
  });
  const [pdfInput, setPdfInput] = useState(pdfUrl);
  const [isPdfFullscreen, setIsPdfFullscreen] = useState(false);

  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("ishlah_juz2_students");
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });
  const [newStudentName, setNewStudentName] = useState("");

  // Timer Mengajar (70 menit = 2 JP)
  const [secondsLeft, setSecondsLeft] = useState(70 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("ishlah_juz2_teachers", JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem("ishlah_juz2_students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const handleQuickLogin = (teacher) => {
    const session = { ...teacher, activeClass: teacher.defaultClass };
    setCurrentUser(session);
    localStorage.setItem("ishlah_juz2_session", JSON.stringify(session));
    showToast(`Selamat datang, ${teacher.name} (${teacher.defaultClass})`);
  };

  const handleManualLogin = (e) => {
    e.preventDefault();
    setAuthError("");
    const found = teachers.find(
      (t) =>
        t.email.toLowerCase() === loginEmail.trim().toLowerCase() &&
        t.password === loginPassword
    );
    if (!found) {
      setAuthError("Email atau kata sandi tidak cocok.");
      return;
    }
    const session = { ...found, activeClass: loginClass };
    setCurrentUser(session);
    localStorage.setItem("ishlah_juz2_session", JSON.stringify(session));
    showToast(`Berhasil masuk sebagai ${found.name} — ${loginClass}`);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim() || !regPassword.trim()) {
      setAuthError("Mohon lengkapi nama, email, dan kata sandi.");
      return;
    }
    const newTeacher = {
      id: `t_${Date.now()}`,
      name: regName.trim(),
      role: "Guru Mapel Al-Qur'an",
      code: regCode.trim() || `MLM-00${teachers.length + 1}`,
      email: regEmail.trim(),
      password: regPassword,
      defaultClass: regClass,
    };
    setTeachers([...teachers, newTeacher]);
    const session = { ...newTeacher, activeClass: regClass };
    setCurrentUser(session);
    localStorage.setItem("ishlah_juz2_session", JSON.stringify(session));
    showToast(`Akun ${newTeacher.name} terdaftar & aktif.`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("ishlah_juz2_session");
  };

  const handleSwitchClass = (newClass) => {
    const updated = { ...currentUser, activeClass: newClass };
    setCurrentUser(updated);
    localStorage.setItem("ishlah_juz2_session", JSON.stringify(updated));
    showToast(`Kelas aktif diubah ke ${newClass}`);
  };

  const handleSavePdfUrl = (e) => {
    e.preventDefault();
    let cleanUrl = pdfInput.trim();
    if (cleanUrl.includes("/view")) {
      cleanUrl = cleanUrl.replace("/view", "/preview");
    }
    setPdfUrl(cleanUrl);
    setPdfInput(cleanUrl);
    localStorage.setItem("ishlah_juz2_pdf_url", cleanUrl);
    showToast("Tautan Modul PDF Google Drive berhasil diperbarui.");
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    const defaultPageByClass = currentUser.activeClass.startsWith("Kelas 3")
      ? 1
      : currentUser.activeClass.startsWith("Kelas 4")
      ? 13
      : currentUser.activeClass.startsWith("Kelas 5")
      ? 27
      : 40;
    const newStudent = {
      id: `s_${Date.now()}`,
      name: newStudentName.trim(),
      className: currentUser.activeClass,
      page: defaultPageByClass,
      status: "Belum Talaqqi",
      note: "",
    };
    setStudents([newStudent, ...students]);
    setNewStudentName("");
    showToast(`Santri ${newStudent.name} ditambahkan ke ${currentUser.activeClass}.`);
  };

  const updateStudent = (id, field, value) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const copyWhatsAppReport = (student) => {
    const text = `*LAPORAN TALAQQI AL-ISHLAH JUZ 2*\nNama Santri: *${student.name}*\nKelas: ${student.className}\nCapaian Buku: Juz 2 Halaman ${student.page}\nStatus: *${student.status}*\nCatatan Mu'allim: ${student.note || "-"}\nPengampu: ${currentUser.name}`;
    navigator.clipboard.writeText(text);
    showToast(`Laporan WA untuk ${student.name} disalin ke clipboard.`);
  };

  // ============================================================
  // HALAMAN LOGIN (TEMA MARUN ELEGAN, KREM HANGAT & PUTIH)
  // ============================================================
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#4A0E17] via-[#5E1420] to-[#3A0A11] text-[#FFFDF9] flex items-center justify-center p-4 md:p-8 font-sans">
        <div className="max-w-5xl w-full grid md:grid-cols-2 gap-6 items-stretch">
          {/* Sisi Kiri: Identitas & Masuk Cepat */}
          <div className="bg-[#56111C]/95 border border-[#D4AF7A]/35 rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#F7EFE2] text-[#4A0E17] text-xs font-bold tracking-wider uppercase mb-4">
                Metode Al-Ishlah • Buku Juz 2 (Kelas 3–6 SD)
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-[#FFFDF9] leading-tight mb-3">
                Portal Mengajar Al-Ishlah Juz 2
              </h1>
              <p className="text-[#EADBC8] text-sm leading-relaxed mb-6">
                Panduan silabus, RPP per jenjang kelas (Kelas 3, 4, 5, dan 6 SD),
                Modul PDF asli, serta kontrol talaqqi santri dalam satu ruang kerja.
              </p>

              <div className="bg-[#420C14] border border-[#D4AF7A]/30 rounded-xl p-4 mb-6">
                <p className="text-xs font-semibold text-[#E6CFA8] uppercase tracking-wide mb-3">
                  Masuk Cepat 1-Klik (Simulasi Guru Mapel)
                </p>
                <div className="space-y-2.5">
                  {teachers.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => handleQuickLogin(t)}
                      className="w-full text-left px-4 py-3 rounded-xl bg-[#FFFDF9] hover:bg-[#F7EFE2] text-[#3D0B13] font-bold transition flex items-center justify-between shadow-sm border border-[#E5D5BE]"
                    >
                      <div>
                        <div className="text-sm">{t.name}</div>
                        <div className="text-xs font-medium text-[#6B212C]">
                          {t.role} — {t.defaultClass}
                        </div>
                      </div>
                      <span className="text-xs bg-[#5E1420] text-[#FFFDF9] px-3 py-1 rounded-lg">
                        Masuk →
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-xs text-[#EADBC8]/80 border-t border-[#D4AF7A]/25 pt-4">
              Pemetaan Lengkap: Kelas 3 SD (Hal. 1–12) • Kelas 4 SD (Hal. 13–26) • Kelas 5 SD (Hal. 27–39) • Kelas 6 SD (Hal. 40–48)
            </div>
          </div>

          {/* Sisi Kanan: Form Login / Daftar */}
          <div className="bg-[#FFFDF9] text-[#3D0B13] rounded-2xl p-6 md:p-8 shadow-2xl border border-[#E5D5BE]">
            <div className="flex rounded-xl bg-[#F3E9DA] p-1 mb-6">
              <button
                onClick={() => {
                  setAuthTab("login");
                  setAuthError("");
                }}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition ${
                  authTab === "login"
                    ? "bg-[#5E1420] text-[#FFFDF9] shadow"
                    : "text-[#5E1420] hover:bg-[#E8D8C2]"
                }`}
              >
                Masuk Akun Guru
              </button>
              <button
                onClick={() => {
                  setAuthTab("register");
                  setAuthError("");
                }}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition ${
                  authTab === "register"
                    ? "bg-[#5E1420] text-[#FFFDF9] shadow"
                    : "text-[#5E1420] hover:bg-[#E8D8C2]"
                }`}
              >
                Daftar Guru Baru
              </button>
            </div>

            {authError && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs font-semibold">
                {authError}
              </div>
            )}

            {authTab === "login" ? (
              <form onSubmit={handleManualLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase mb-1 text-[#5C232C]">
                    Email Mu&apos;allim
                  </label>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8C3A5] bg-white focus:outline-none focus:ring-2 focus:ring-[#5E1420]"
                    placeholder="hasan@ishlah.sch.id"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1 text-[#5C232C]">
                    Kata Sandi
                  </label>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8C3A5] bg-white focus:outline-none focus:ring-2 focus:ring-[#5E1420]"
                    placeholder="123"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1 text-[#5C232C]">
                    Kelas yang Akan Diajar Hari Ini
                  </label>
                  <select
                    value={loginClass}
                    onChange={(e) => setLoginClass(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8C3A5] bg-white focus:outline-none focus:ring-2 focus:ring-[#5E1420]"
                  >
                    {CLASSES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#5E1420] hover:bg-[#4A0E17] text-[#FFFDF9] font-bold text-sm shadow-md transition"
                >
                  Masuk ke Ruang Mengajar
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold uppercase mb-1 text-[#5C232C]">
                    Nama Lengkap &amp; Gelar Mu&apos;allim
                  </label>
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-[#D8C3A5] bg-white"
                    placeholder="Contoh: Ust. Abdullah, S.Pd.I"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase mb-1 text-[#5C232C]">
                      Kode Guru
                    </label>
                    <input
                      type="text"
                      value={regCode}
                      onChange={(e) => setRegCode(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg border border-[#D8C3A5] bg-white"
                      placeholder="MLM-004"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase mb-1 text-[#5C232C]">
                      Kelas Ampuan Utama
                    </label>
                    <select
                      value={regClass}
                      onChange={(e) => setRegClass(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg border border-[#D8C3A5] bg-white"
                    >
                      {CLASSES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1 text-[#5C232C]">
                    Email Guru
                  </label>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-[#D8C3A5] bg-white"
                    placeholder="nama@ishlah.sch.id"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1 text-[#5C232C]">
                    Kata Sandi
                  </label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-[#D8C3A5] bg-white"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#5E1420] hover:bg-[#4A0E17] text-[#FFFDF9] font-bold text-sm shadow-md transition"
                >
                  Daftarkan Mu&apos;allim &amp; Mulai Mengajar
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // DASHBOARD UTAMA PORTAL JUZ 2 (MARUN ELEGAN, KREM & PUTIH)
  // ============================================================
  const filteredParts =
    selectedGradeFilter === "Semua"
      ? SYLLABUS_JUZ_2
      : SYLLABUS_JUZ_2.filter((p) => p.grade === selectedGradeFilter);

  const classStudents = students.filter(
    (s) => s.className === currentUser.activeClass
  );

  return (
    <div className="min-h-screen bg-[#F7EFE2] text-[#3D0B13] font-sans">
      {/* Header Atas Marun Lembut */}
      <header className="bg-[#4A0E17] text-[#FFFDF9] border-b border-[#D4AF7A]/40 sticky top-0 z-30 shadow-md print:hidden">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F7EFE2] text-[#4A0E17] font-black flex items-center justify-center text-lg shadow-sm">
              J2
            </div>
            <div>
              <h1 className="text-base md:text-lg font-extrabold text-[#FFFDF9] leading-tight">
                Portal Mengajar Metode Al-Ishlah — Juz 2
              </h1>
              <p className="text-xs text-[#EADBC8]">
                {currentUser.name} ({currentUser.code}) • Kurikulum Kelas 3–6 SD
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <select
              value={currentUser.activeClass}
              onChange={(e) => handleSwitchClass(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-[#5E1420] text-[#FFFDF9] border border-[#D4AF7A]/50 text-xs font-bold focus:outline-none"
            >
              {CLASSES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <button
              onClick={handleLogout}
              className="px-3.5 py-1.5 rounded-lg bg-[#FFFDF9] hover:bg-[#F7EFE2] text-[#4A0E17] text-xs font-bold transition shadow-sm"
            >
              Ganti Guru
            </button>
          </div>
        </div>

        {/* Navigasi 4 Menu Utama */}
        <div className="max-w-7xl mx-auto px-4 pb-3 flex flex-wrap gap-2">
          {[
            { id: "silabus", label: "1. Silabus Kelas 3–6 SD" },
            { id: "rpp", label: "2. RPP & Mengajar" },
            { id: "pdf", label: "3. Modul PDF Asli" },
            { id: "talaqqi", label: "4. Kontrol Talaqqi" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition ${
                activeTab === tab.id
                  ? "bg-[#FFFDF9] text-[#4A0E17] shadow-sm"
                  : "bg-[#5E1420] text-[#EADBC8] hover:bg-[#741B29] border border-[#D4AF7A]/25"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Konten Utama */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* TAB 1: SILABUS JUZ 2 PER JENJANG KELAS 3-6 SD */}
        {activeTab === "silabus" && (
          <div className="space-y-6">
            {/* Ringkasan Pemetaan Kelas 3 - 6 SD */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {SYLLABUS_JUZ_2.map((sec) => (
                <div
                  key={sec.part}
                  onClick={() =>
                    setSelectedGradeFilter(
                      selectedGradeFilter === sec.grade ? "Semua" : sec.grade
                    )
                  }
                  className={`cursor-pointer rounded-2xl p-4 border transition shadow-sm ${
                    selectedGradeFilter === sec.grade
                      ? "bg-[#5E1420] text-[#FFFDF9] border-[#4A0E17]"
                      : "bg-[#FFFDF9] text-[#3D0B13] border-[#E5D5BE] hover:border-[#741B29]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                        selectedGradeFilter === sec.grade
                          ? "bg-[#F7EFE2] text-[#4A0E17]"
                          : "bg-[#F3E9DA] text-[#5E1420]"
                      }`}
                    >
                      {sec.grade} ({sec.fase})
                    </span>
                    <span className="text-xs font-bold opacity-80">{sec.range}</span>
                  </div>
                  <p
                    className={`text-xs leading-relaxed mt-2 ${
                      selectedGradeFilter === sec.grade
                        ? "text-[#EADBC8]"
                        : "text-[#5C232C]"
                    }`}
                  >
                    {sec.summary}
                  </p>
                </div>
              ))}
            </div>

            {/* Filter Bar Jenjang */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FFFDF9] border border-[#E5D5BE] rounded-2xl p-4 shadow-sm">
              <div>
                <h2 className="text-lg font-extrabold text-[#4A0E17]">
                  Pemetaan Silabus Al-Ishlah Juz 2 (Hal. 1–48)
                </h2>
                <p className="text-xs text-[#5C232C]">
                  Pilih jenjang kelas untuk menyaring materi atau klik kartu halaman untuk membuka RPP.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["Semua", "Kelas 3 SD", "Kelas 4 SD", "Kelas 5 SD", "Kelas 6 SD"].map(
                  (grade) => (
                    <button
                      key={grade}
                      onClick={() => setSelectedGradeFilter(grade)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                        selectedGradeFilter === grade
                          ? "bg-[#5E1420] text-[#FFFDF9]"
                          : "bg-[#F3E9DA] text-[#4A0E17] hover:bg-[#E8D8C2]"
                      }`}
                    >
                      {grade === "Semua" ? "Semua Kelas (3–6 SD)" : grade}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Daftar Kartu Materi */}
            {filteredParts.map((section) => (
              <div
                key={section.part}
                className="bg-[#FFFDF9] border border-[#E5D5BE] rounded-2xl overflow-hidden shadow-sm"
              >
                <div className="bg-[#5E1420] text-[#FFFDF9] px-5 py-3.5 flex flex-wrap justify-between items-center gap-2">
                  <div>
                    <h3 className="font-extrabold text-sm md:text-base">
                      {section.title}
                    </h3>
                    <p className="text-xs text-[#EADBC8] mt-0.5">{section.summary}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#F7EFE2] text-[#4A0E17] text-xs font-extrabold">
                    {section.grade} • {section.range}
                  </span>
                </div>
                <div className="p-4 grid md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {section.items.map((item) => (
                    <div
                      key={item.page}
                      onClick={() => {
                        setSelectedPageObj(item);
                        setActiveTab("rpp");
                      }}
                      className="cursor-pointer bg-[#FBF7F0] hover:bg-[#FFFDF9] border border-[#E5D5BE] hover:border-[#5E1420] rounded-xl p-4 transition flex flex-col justify-between shadow-sm"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 mb-2">
                          <span className="px-2.5 py-0.5 rounded bg-[#5E1420] text-[#FFFDF9] text-[11px] font-bold">
                            Hal. {item.page}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-[#EFE3D0] text-[#4A0E17] text-[11px] font-semibold">
                            {item.grade} • {item.semester}
                          </span>
                        </div>
                        <h4 className="font-extrabold text-sm text-[#3D0B13] mb-1.5">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#5C232C] leading-relaxed">
                          {item.focus}
                        </p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-[#E5D5BE] text-[11px] font-bold text-[#5E1420] flex justify-between items-center">
                        <span>{item.fase}</span>
                        <span>Buka RPP →</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: RPP & MENGAJAR UNTUK GURU MAPEL */}
        {activeTab === "rpp" && (
          <div className="grid md:grid-cols-3 gap-6">
            {/* Panel Daftar Halaman (Sembunyikan saat Print) */}
            <div className="bg-[#FFFDF9] border border-[#E5D5BE] rounded-2xl p-4 max-h-[80vh] overflow-y-auto print:hidden shadow-sm">
              <h3 className="text-sm font-extrabold text-[#4A0E17] mb-3">
                Daftar Materi Juz 2 (Kelas 3–6 SD)
              </h3>
              <div className="space-y-4">
                {SYLLABUS_JUZ_2.map((sec) => (
                  <div key={sec.part}>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#6B212C] bg-[#F3E9DA] px-2.5 py-1 rounded mb-1.5">
                      {sec.grade} ({sec.range})
                    </div>
                    <div className="space-y-1">
                      {sec.items.map((item) => (
                        <button
                          key={item.page}
                          onClick={() => setSelectedPageObj(item)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs transition ${
                            selectedPageObj.page === item.page
                              ? "bg-[#5E1420] text-[#FFFDF9] font-bold shadow-sm"
                              : "bg-[#FBF7F0] text-[#3D0B13] hover:bg-[#EFE3D0]"
                          }`}
                        >
                          <span className="font-bold mr-1">Hal. {item.page}</span> —{" "}
                          {item.title}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dokumen RPP Utama */}
            <div className="md:col-span-2 space-y-4">
              {/* Bar Kontrol Timer & Cetak (Sembunyikan saat Print) */}
              <div className="bg-[#FFFDF9] border border-[#E5D5BE] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 print:hidden shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="px-3 py-1.5 rounded-xl bg-[#4A0E17] text-[#FFFDF9] font-mono text-base font-extrabold">
                    {formatTimer(secondsLeft)}
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => setTimerRunning(!timerRunning)}
                      className="px-3 py-1.5 rounded-lg bg-[#5E1420] text-[#FFFDF9] text-xs font-bold"
                    >
                      {timerRunning ? "Jeda" : "Mulai 2 JP"}
                    </button>
                    <button
                      onClick={() => {
                        setTimerRunning(false);
                        setSecondsLeft(70 * 60);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-[#F3E9DA] text-[#4A0E17] text-xs font-bold"
                    >
                      Reset
                    </button>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => window.print()}
                    className="px-3.5 py-2 rounded-xl bg-[#F3E9DA] hover:bg-[#E8D8C2] text-[#4A0E17] font-bold text-xs border border-[#D8C3A5]"
                  >
                    Cetak / Simpan PDF RPP
                  </button>
                  <button
                    onClick={() => setActiveTab("pdf")}
                    className="px-4 py-2 rounded-xl bg-[#5E1420] hover:bg-[#4A0E17] text-[#FFFDF9] font-bold text-xs shadow-sm"
                  >
                    Buka Modul PDF →
                  </button>
                </div>
              </div>

              {/* Lembar RPP Siap Cetak */}
              <div className="bg-[#FFFDF9] text-[#3D0B13] rounded-2xl p-6 md:p-8 border border-[#E5D5BE] shadow-sm space-y-5">
                <div className="border-b-2 border-[#5E1420] pb-4 text-center">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#6B212C]">
                    Rencana Pelaksanaan Pembelajaran (RPP) Al-Qur&apos;an
                  </p>
                  <h2 className="text-xl md:text-2xl font-extrabold text-[#3D0B13] mt-1">
                    METODE AL-ISHLAH — JUZ 2 (HALAMAN {selectedPageObj.page})
                  </h2>
                </div>

                {/* Tabel Identitas RPP */}
                <div className="grid sm:grid-cols-2 gap-3 bg-[#FBF7F0] p-4 rounded-xl border border-[#E5D5BE] text-xs">
                  <div>
                    <span className="text-[#6B212C]">Jenjang / Fase:</span>{" "}
                    <strong className="text-[#3D0B13]">
                      {selectedPageObj.grade} ({selectedPageObj.fase})
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#6B212C]">Semester:</span>{" "}
                    <strong className="text-[#3D0B13]">
                      {selectedPageObj.semester}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#6B212C]">Kelas Aktif:</span>{" "}
                    <strong className="text-[#3D0B13]">
                      {currentUser.activeClass}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#6B212C]">Alokasi Waktu:</span>{" "}
                    <strong className="text-[#3D0B13]">2 JP × 35 Menit (70 Menit)</strong>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-[#6B212C]">Guru Mapel / Mu&apos;allim:</span>{" "}
                    <strong className="text-[#3D0B13]">
                      {currentUser.name} ({currentUser.code})
                    </strong>
                  </div>
                </div>

                {/* Tujuan Pembelajaran */}
                <div className="bg-[#F7EFE2] border border-[#E5D5BE] rounded-xl p-4">
                  <h4 className="text-xs font-extrabold uppercase tracking-wide text-[#5E1420] mb-1">
                    A. Tujuan Pembelajaran (TP)
                  </h4>
                  <p className="text-sm leading-relaxed text-[#3D0B13]">
                    {selectedPageObj.tp}
                  </p>
                </div>

                {/* Pokok Bahasan */}
                <div className="bg-[#FFFDF9] border border-[#E5D5BE] rounded-xl p-4">
                  <h4 className="text-xs font-extrabold uppercase tracking-wide text-[#5E1420] mb-1">
                    B. Pokok Bahasan — {selectedPageObj.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#5C232C]">
                    {selectedPageObj.focus}
                  </p>
                </div>

                {/* Langkah Pembelajaran */}
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wide text-[#5E1420] mb-2">
                    C. Langkah-Langkah Pembelajaran Talaqqi (70 Menit)
                  </h4>
                  <ol className="list-decimal list-inside space-y-2 text-sm text-[#3D0B13]">
                    <li>
                      <strong>Pembukaan &amp; Muroja&apos;ah (10 Menit):</strong> Salam,
                      doa pembuka majelis, dan muroja&apos;ah klasikal halaman sebelumnya
                      dengan suara lantang.
                    </li>
                    <li>
                      <strong>Talqin &amp; Klasikal Tahqiq (15 Menit):</strong> Mu&apos;allim
                      menampilkan Modul PDF Asli Juz 2 halaman {selectedPageObj.page},
                      mencontohkan bacaan per baris, dan santri menirukan serempak minimal
                      3 kali pengulangan.
                    </li>
                    <li>
                      <strong>Talaqqi Privat Satu per Satu (35 Menit):</strong> Setiap
                      santri maju menyetorkan bacaan halaman {selectedPageObj.page} di
                      hadapan Mu&apos;allim sementara santri lain melakukan baca-simak
                      berpasangan.
                    </li>
                    <li>
                      <strong>Evaluasi &amp; Penutup (10 Menit):</strong> Penguatan
                      makhraj yang sering keliru, pencatatan pada tab{" "}
                      <em>Kontrol Talaqqi</em>, dan doa penutup.
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MODUL PDF ASLI (GOOGLE DRIVE) */}
        {activeTab === "pdf" && (
          <div className="space-y-4">
            <div className="bg-[#FFFDF9] border border-[#E5D5BE] rounded-2xl p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div>
                  <h2 className="text-base md:text-lg font-extrabold text-[#4A0E17]">
                    Modul PDF Asli — Metode Al-Ishlah Juz 2 (Google Drive)
                  </h2>
                  <p className="text-xs text-[#5C232C]">
                    Materi aktif: <strong>Hal. {selectedPageObj.page}</strong> —{" "}
                    {selectedPageObj.title} ({selectedPageObj.grade})
                  </p>
                </div>
                <button
                  onClick={() => setIsPdfFullscreen(!isPdfFullscreen)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#5E1420] text-[#FFFDF9] text-xs font-bold"
                >
                  {isPdfFullscreen ? "Keluar Layar Penuh" : "Mode Proyektor Penuh"}
                </button>
              </div>

              <form onSubmit={handleSavePdfUrl} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  value={pdfInput}
                  onChange={(e) => setPdfInput(e.target.value)}
                  placeholder="https://drive.google.com/file/d/ID_FILE_ANDA/preview"
                  className="flex-1 px-3.5 py-2 rounded-xl bg-[#FBF7F0] text-[#3D0B13] text-xs font-medium border border-[#D8C3A5]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#5E1420] hover:bg-[#4A0E17] text-[#FFFDF9] text-xs font-bold shadow-sm"
                >
                  Simpan &amp; Muat PDF
                </button>
              </form>
            </div>

            <div
              className={`bg-[#FFFDF9] border border-[#E5D5BE] rounded-2xl overflow-hidden shadow-md ${
                isPdfFullscreen
                  ? "fixed inset-0 z-50 rounded-none h-screen"
                  : "h-[75vh]"
              }`}
            >
              {isPdfFullscreen && (
                <div className="bg-[#4A0E17] text-[#FFFDF9] px-4 py-2.5 flex justify-between items-center">
                  <span className="text-xs font-bold">
                    Proyektor Modul Juz 2 — Hal. {selectedPageObj.page} ({selectedPageObj.title})
                  </span>
                  <button
                    onClick={() => setIsPdfFullscreen(false)}
                    className="px-3 py-1 rounded bg-[#FFFDF9] text-[#4A0E17] text-xs font-bold"
                  >
                    Tutup Layar Penuh
                  </button>
                </div>
              )}
              <iframe
                src={pdfUrl}
                title="Modul PDF Al-Ishlah Juz 2"
                className="w-full h-full"
                allow="autoplay"
              />
            </div>
          </div>
        )}

        {/* TAB 4: KONTROL TALAQQI */}
        {activeTab === "talaqqi" && (
          <div className="bg-[#FFFDF9] text-[#3D0B13] rounded-2xl p-6 border border-[#E5D5BE] shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-[#4A0E17]">
                  Kontrol Talaqqi Santri — {currentUser.activeClass}
                </h2>
                <p className="text-xs text-[#5C232C]">
                  Menampilkan daftar santri untuk {currentUser.activeClass}. Ganti kelas pada menu kanan atas untuk berpindah rombel.
                </p>
              </div>
              <form onSubmit={handleAddStudent} className="flex gap-2">
                <input
                  type="text"
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  placeholder={`Nama santri ${currentUser.activeClass}...`}
                  className="px-3 py-2 rounded-lg border border-[#D8C3A5] bg-white text-xs"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#5E1420] text-[#FFFDF9] text-xs font-bold"
                >
                  + Tambah Santri
                </button>
              </form>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#5E1420] text-[#FFFDF9] text-xs uppercase">
                    <th className="p-3 rounded-tl-lg">Nama Santri</th>
                    <th className="p-3">Halaman Juz 2 (1–48)</th>
                    <th className="p-3">Status Talaqqi</th>
                    <th className="p-3">Catatan Makhraj</th>
                    <th className="p-3 rounded-tr-lg">Laporan Ortu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5D5BE]">
                  {classStudents.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-6 text-center text-xs text-[#6B212C]">
                        Belum ada data santri untuk {currentUser.activeClass}. Tambahkan nama santri di atas.
                      </td>
                    </tr>
                  ) : (
                    classStudents.map((s) => (
                      <tr key={s.id} className="hover:bg-[#FBF7F0]">
                        <td className="p-3 font-bold">{s.name}</td>
                        <td className="p-3">
                          <input
                            type="number"
                            min="1"
                            max="48"
                            value={s.page}
                            onChange={(e) =>
                              updateStudent(s.id, "page", Number(e.target.value))
                            }
                            className="w-20 px-2 py-1 rounded border border-[#D8C3A5] bg-white text-xs font-bold"
                          />
                        </td>
                        <td className="p-3">
                          <select
                            value={s.status}
                            onChange={(e) => updateStudent(s.id, "status", e.target.value)}
                            className="px-2.5 py-1 rounded border border-[#D8C3A5] bg-white text-xs font-semibold"
                          >
                            <option value="Lancar">Lancar</option>
                            <option value="Perlu Pengulangan">Perlu Pengulangan</option>
                            <option value="Belum Talaqqi">Belum Talaqqi</option>
                          </select>
                        </td>
                        <td className="p-3">
                          <input
                            type="text"
                            value={s.note || ""}
                            onChange={(e) => updateStudent(s.id, "note", e.target.value)}
                            placeholder="Catatan bacaan..."
                            className="w-full px-2.5 py-1 rounded border border-[#D8C3A5] bg-white text-xs"
                          />
                        </td>
                        <td className="p-3">
                          <button
                            onClick={() => copyWhatsAppReport(s)}
                            className="px-3 py-1 rounded-lg bg-[#F3E9DA] hover:bg-[#E8D8C2] text-[#4A0E17] text-xs font-bold border border-[#D8C3A5]"
                          >
                            Salin WA
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Notifikasi Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 bg-[#4A0E17] text-[#FFFDF9] px-4 py-3 rounded-xl font-bold text-xs shadow-xl border border-[#D4AF7A]/50 print:hidden">
          {toast}
        </div>
      )}
    </div>
  );
}