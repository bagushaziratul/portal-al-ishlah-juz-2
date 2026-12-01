import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  BookOpen,
  FileText,
  Presentation,
  Users,
  LogOut,
  CheckCircle2,
  Clock,
  Play,
  Pause,
  RotateCcw,
  Printer,
  Maximize2,
  Minimize2,
  Copy,
  Check,
  UserPlus,
  LogIn,
  Award,
  Sparkles,
  Volume2,
  ChevronRight,
  ChevronLeft,
  Plus,
  Search,
  ShieldCheck,
  School,
  AlertCircle,
  ExternalLink,
  Trash2,
  Settings,
  Download,
  Upload,
  Building2,
  X,
  RefreshCw,
  UserCheck,
  UserX,
  Lock,
  KeyRound,
  Eye
} from 'lucide-react';

// ============================================================================
// TAUTAN MODUL PDF ASLI METODE AL-ISHLAH JUZ 2 (GOOGLE DRIVE)
// Format wajib: https://drive.google.com/file/d/ID_FILE_ANDA/preview
// ============================================================================
const DEFAULT_PDF_JUZ_2_PREVIEW =
  'https://drive.google.com/file/d/GANTI_DENGAN_ID_FILE_PDF_JUZ_2/preview';

// ============================================================================
// DATABASE KURIKULUM METODE AL-ISHLAH JUZ 2 (KELAS 3–6 SD • HALAMAN 1–48)
// ============================================================================
const KURIKULUM_ISHLAH_JUZ_2 = [
  // -------------------- BAGIAN 1: KELAS 3 SD (HAL. 1–12) --------------------
  {
    id: 1,
    bagian: 'Bagian 1',
    kelas: 'Kelas 3 SD',
    fase: 'Fase B',
    semester: 'Semester 1',
    halaman: 'Hal. 1',
    judul: 'Ghunnah (الْغُنَّةُ)',
    milestone: false,
    motto: 'TAHAN DENGUNG GHUNNAH 2 HAROKAT DENGAN SUARA MERDU DAN JELAS',
    tujuan:
      'Peserta didik mampu mengenali huruf Nun dan Mim bertasydid (نّ - مّ) seperti pada إِنَّهُ dan وَلَمَّا serta melafalkannya berdengung merdu selama 2 harokat.',
    ringkasan:
      'Huruf Nun dan Mim bertasydid dibaca berdengung merdu selama 2 harokat. Latihan penerapan menggunakan QS. An-Nas, potongan QS. Al-Insan: 3, QS. Ad-Duha: 9–11, QS. Al-Fath: 1, dan beberapa potongan ayat lain.',
    panduanSD:
      'Gunakan ketukan 2 jari untuk membantu siswa Kelas 3 SD menahan dengung di pangkal hidung secara konsisten sebelum masuk ke huruf berikutnya.'
  },
  {
    id: 2,
    bagian: 'Bagian 1',
    kelas: 'Kelas 3 SD',
    fase: 'Fase B',
    semester: 'Semester 1',
    halaman: 'Hal. 2',
    judul: 'Peta 4 Hukum Nun Sukun (نْ) dan Tanwin',
    milestone: false,
    motto: 'KENALI HURUF SETELAH NUN SUKUN DAN TANWIN SEBELUM MEMBUNYIKANNYA',
    tujuan:
      'Peserta didik mampu memetakan 4 hukum pertemuan Nun sukun/tanwin dengan 28 huruf hijaiyah: Idzhar (6), Idgham (6), Iqlab (1), dan Ikhfa (15).',
    ringkasan:
      'Penjelasan ringkas: Idzhar (ء ه ع ح غ خ) dibaca jelas tanpa dengung (مَنْ آمَنَ); Idgham (ي ر م ل و ن) dimasukkan ke huruf berikutnya (مَنْ يُؤْمِنُ); Iqlab (ب) diganti bunyi Mim (مِنْ بَعْدِ); Ikhfa (15 huruf) disamarkan berdengung (إِنْ أَنْتُمْ).',
    panduanSD:
      'Latih siswa menghafal kelompok huruf lewat rumus singkat: 6 huruf tenggorokan (Idzhar), YARMALUN (Idgham), huruf Ba sendiri (Iqlab), dan sisanya 15 huruf (Ikhfa).'
  },
  {
    id: 3,
    bagian: 'Bagian 1',
    kelas: 'Kelas 3 SD',
    fase: 'Fase B',
    semester: 'Semester 1',
    halaman: 'Hal. 3',
    judul: 'Idzhar (إِظْهَارٌ)',
    milestone: false,
    motto: 'BACALAH JELAS DAN TEGAS TANPA DENGUNG SAAT BERTEMU HURUF TENGGOROKAN',
    tujuan:
      'Peserta didik mampu melafalkan hukum Idzhar secara jelas tanpa memantul dan tanpa dengung saat Nun sukun/tanwin bertemu 6 huruf tenggorokan (ء ه ع ح غ خ).',
    ringkasan:
      'Pendalaman hukum Idzhar yang harus dibaca jelas tanpa dengung saat bertemu 6 huruf tenggorokan, disertai 11 baris latihan ayat (antara lain فَمَنْ آمَنَ، إِنْ هُوَ، أَنْعَمْتَ، مِنْ حَوْلِكَ، بِقُرْآنٍ غَيْرِ، وَإِنْ خِفْتُمْ).',
    panduanSD:
      'Pastikan siswa tidak menahan suara Nun sukun terlalu lama agar bunyi "n" tidak berubah menjadi dengung ikhfa.'
  },
  {
    id: 4,
    bagian: 'Bagian 1',
    kelas: 'Kelas 3 SD',
    fase: 'Fase B',
    semester: 'Semester 1',
    halaman: 'Hal. 4',
    judul: 'Idgham & Pengecualian (Idzhar Mutlaq)',
    milestone: false,
    motto: 'PERHATIKAN 4 KATA PENGECUALIAN YANG TETAP DIBACA JELAS DALAM SATU KATA',
    tujuan:
      'Peserta didik mampu memasukkan bunyi Nun sukun/tanwin ke huruf Idgham serta mengenali 4 pengecualian Idzhar Mutlaq yang wajib dibaca jelas.',
    ringkasan:
      'Memasukkan bunyi Nun sukun/tanwin ke huruf Idgham dengan hentakan halus ditahan 1–2 harokat (huruf ي ن م و) serta tanpa bunyi ghunnah (huruf ل ر). Tercantum 4 pengecualian Idzhar Mutlaq: دُنْيَا، بُنْيَانٌ، صِنْوَانٌ، dan قِنْوَانٌ.',
    panduanSD:
      'Tekankan bahwa Idgham hanya terjadi jika Nun sukun dan huruf Idgham berada di dua kata terpisah; jika menyatu dalam satu kata (seperti دُنْيَا), dibaca jelas.'
  },
  {
    id: 5,
    bagian: 'Bagian 1',
    kelas: 'Kelas 3 SD',
    fase: 'Fase B',
    semester: 'Semester 1',
    halaman: 'Hal. 5',
    judul: 'Idgham Bighunnah vs. Idgham Bilaghunnah',
    milestone: false,
    motto: 'BEDAKAN IDGHAM YANG BERDENGUNG DAN YANG LANGSUNG MASUK TANPA DENGUNG',
    tujuan:
      'Peserta didik mampu membedakan pelafalan Idgham Bighunnah (berdengung pada ي ن م و) dan Idgham Bilaghunnah (tanpa dengung pada ل ر).',
    ringkasan:
      'Perbandingan langsung contoh Idgham dengan dengung (وَمَنْ يَعْمَلْ، عَامِلَةٌ نَاصِبَةٌ، حَبْلٌ مِنْ مَسَدٍ، لَهَبٍ وَتَبَّ) dan tanpa dengung (أَشْتَاتًا لِيُرَوْا، مِنْ رَبِّهِمْ، وَيْلٌ لِكُلِّ، هُمَزَةٍ لُمَزَةٍ), ditutup 7 baris latihan identifikasi.',
    panduanSD:
      'Uji siswa secara berpasangan: satu siswa membaca contoh Bighunnah (ditahan 2 ketukan), siswa sebelahnya membaca contoh Bilaghunnah (langsung masuk tanpa ditahan).'
  },
  {
    id: 6,
    bagian: 'Bagian 1',
    kelas: 'Kelas 3 SD',
    fase: 'Fase B',
    semester: 'Semester 1',
    halaman: 'Hal. 6',
    judul: 'Iqlab (إِقْلَابٌ) & Evaluasi Tengah Semester 1',
    milestone: true,
    motto: 'UBAH BUNYI NUN MENJADI MIM BERDENGUNG SAAT BERTEMU HURUF BA',
    tujuan:
      'Peserta didik mampu mengubah bunyi Nun sukun/tanwin menjadi bunyi Mim (م) yang mendengung saat bertemu huruf Ba (ب) serta menuntaskan materi Semester 1 Kelas 3.',
    ringkasan:
      'Nun sukun/tanwin bertemu huruf Ba (ب) diganti bunyi Mim (م) dan mendengung, disertai 11 baris latihan ayat (seperti مِنْ بَيْنِ، بِذَنْبِهِمْ، يَنْبَغِي، مِنْ بَعْدِ، لِجَنْبِهِ، حَدِيثٍ بَعْدَهُ، لَيُنْبَذَنَّ).',
    panduanSD:
      'Ingatkan siswa untuk merapatkan kedua bibir secara lembut (tidak ditekan keras) saat melafalkan bunyi Mim Iqlab.'
  },
  {
    id: 7,
    bagian: 'Bagian 1',
    kelas: 'Kelas 3 SD',
    fase: 'Fase B',
    semester: 'Semester 2',
    halaman: 'Hal. 7',
    judul: 'Ikhfa (Bagian 1 — 11 Huruf)',
    milestone: false,
    motto: 'SAMARKAN BUNYI NUN DENGAN DENGUNG MERDU DAN BERSIAP KE HURUF BERIKUTNYA',
    tujuan:
      'Peserta didik mampu menyamarkan bunyi Nun sukun/tanwin dengan dengung merdu saat bertemu 11 huruf Ikhfa pertama (ص، د، ث، ك، ج، س، ق، ش، ذ، ط، ز).',
    ringkasan:
      'Nun sukun/tanwin bertemu huruf Ikhfa dibaca berdengung merdu. Memuat 11 baris contoh untuk huruf ص، د، ث، ك، ج، س، ق، ش، ذ، ط، dan ز.',
    panduanSD:
      'Arahkan ujung lidah siswa agar tidak menempel ke langit-langit atas (posisi bunyi "n" jelas), melainkan mengambang mendekati makhroj huruf setelahnya.'
  },
  {
    id: 8,
    bagian: 'Bagian 1',
    kelas: 'Kelas 3 SD',
    fase: 'Fase B',
    semester: 'Semester 2',
    halaman: 'Hal. 8',
    judul: 'Ikhfa (Bagian 2 — 4 Huruf & Latihan Campuran)',
    milestone: false,
    motto: 'KUASAI SELURUH 15 HURUF IKHFA DENGAN KETUKAN DENGUNG YANG STABIL',
    tujuan:
      'Peserta didik mampu melafalkan 4 huruf Ikhfa tersisa (ف، ت، ض، ظ) dan mempraktikkan seluruh 15 huruf Ikhfa dalam latihan campuran ayat.',
    ringkasan:
      'Lanjutan 4 huruf tersisa (ف، ت، ض، ظ) beserta 8 baris latihan campuran hukum Ikhfa dalam potongan ayat.',
    panduanSD:
      'Perhatikan perbedaan Ikhfa tebal (saat bertemu ص، ض، ط، ظ، ق) dan Ikhfa tipis pada huruf lainnya.'
  },
  {
    id: 9,
    bagian: 'Bagian 1',
    kelas: 'Kelas 3 SD',
    fase: 'Fase B',
    semester: 'Semester 2',
    halaman: 'Hal. 9',
    judul: '3 Hukum Bacaan Mim Sukun (مْ)',
    milestone: false,
    motto: 'MIM SUKUN BERDENGUNG HANYA KETIKA BERTEMU MIM DAN BA',
    tujuan:
      'Peserta didik mampu membedakan 3 hukum Mim sukun: Idzhar Syafawi (jelas), Ikhfa Syafawi (bertemu ب), dan Idgham Miimi (bertemu م).',
    ringkasan:
      'Idzhar Syafawi (dibaca jelas), Ikhfa Syafawi (bertemu ب berdengung 2 harokat: وَمَا هُمْ بِمُؤْمِنِينَ), Idgham Miimi (bertemu م berdengung 2 harokat: لَكُمْ مَا كَسَبْتُمْ), plus 8 baris latihan huruf ا، ت، ث، ج، ح، خ، د، ر.',
    panduanSD:
      'Tekankan agar bibir tertutup rapat dan cepat saat membaca Idzhar Syafawi terutama ketika Mim sukun bertemu huruf Wau (و) dan Fa (ف).'
  },
  {
    id: 10,
    bagian: 'Bagian 1',
    kelas: 'Kelas 3 SD',
    fase: 'Fase B',
    semester: 'Semester 2',
    halaman: 'Hal. 10',
    judul: 'Latihan Perbandingan Mim Sukun',
    milestone: false,
    motto: 'LATIH KETELITIAN MEMBEDAKAN IDZHAR SYAFAWI, IKHFA SYAFAWI, DAN IDGHAM MIIMI',
    tujuan:
      'Peserta didik mampu melafalkan perbandingan berpasangan antara Ikhfa Syafawi dan Idgham Miimi serta contoh tambahan Idzhar Syafawi secara lancar.',
    ringkasan:
      'Berisi 10 contoh tambahan Idzhar Syafawi serta perbandingan berpasangan antara 6 contoh Ikhfa Syafawi dan 6 contoh Idgham Miimi yang sama-sama berdengung.',
    panduanSD:
      'Minta siswa menandai mana contoh yang bertemu Ba (Ikhfa Syafawi) dan mana yang bertemu Mim (Idgham Miimi) sebelum membacanya.'
  },
  {
    id: 11,
    bagian: 'Bagian 1',
    kelas: 'Kelas 3 SD',
    fase: 'Fase B',
    semester: 'Semester 2',
    halaman: 'Hal. 11',
    judul: 'Idgham Mutamatsilain (إِدْغَامُ الْمُتَمَاثِلَيْنِ)',
    milestone: false,
    motto: 'DUA HURUF SAMA BERTEMU DILEBUR MENJADI SATU BUNYI BERTASYDID',
    tujuan:
      'Peserta didik mampu memasukkan huruf sukun pertama ke huruf kedua yang sama (ب، ت، د، ذ، ع، ف، ك، ل، ه) serta memahami motivasi hadis keutamaan belajar Al-Qur\'an.',
    ringkasan:
      'Pertemuan dua huruf yang sama sehingga huruf pertama dimasukkan ke huruf kedua (pasangan ب، ت، د، ذ، ع، ف، ك، ل، ه). Di bagian bawah tercantum hadis HR. Bukhari & Muslim tentang dua pahala bagi yang terbata-bata belajar Al-Qur\'an.',
    panduanSD:
      'Bacakan terjemahan hadis di bagian bawah halaman 11 untuk membesarkan hati siswa yang masih terbata-bata saat talaqqi.'
  },
  {
    id: 12,
    bagian: 'Bagian 1',
    kelas: 'Kelas 3 SD',
    fase: 'Fase B',
    semester: 'Semester 2',
    halaman: 'Hal. 12',
    judul: 'Idgham Mutajanisain & Mutaqaribain (Ujian Kenaikan Kelas 3)',
    milestone: true,
    motto: 'HURUF PERTAMA DIANGGAP TIDAK ADA DAN LANGSUNG MASUK KE BUNYI HURUF KEDUA',
    tujuan:
      'Peserta didik mampu menerapkan Idgham Mutajanisain dan Idgham Mutaqaribain serta menuntaskan seluruh materi Bagian 1 (Kelas 3 SD).',
    ringkasan:
      'Idgham Mutajanisain (ت→ط، ت→د، ط→ت، د→ت، ث→ذ، ذ→ظ) dan Idgham Mutaqaribain (ق→ك، ب→م، ل→ر) dengan kaidah huruf pertama dilebur ke bunyi huruf kedua.',
    panduanSD:
      'Lakukan evaluasi talaqqi akhir Bagian 1 (Hal. 1–12) sebagai prasyarat kelulusan materi Kelas 3 SD.'
  },

  // -------------------- BAGIAN 2: KELAS 4 SD (HAL. 13–26) -------------------
  {
    id: 13,
    bagian: 'Bagian 2',
    kelas: 'Kelas 4 SD',
    fase: 'Fase B',
    semester: 'Semester 1',
    halaman: 'Hal. 13',
    judul: "Mad 'Aridh Lissukun",
    milestone: false,
    motto: 'PANJANGKAN MAD DI AKHIR AYAT 6 HAROKAT DENGAN SUARA MANTAP',
    tujuan:
      "Peserta didik mampu melafalkan Mad 'Aridh Lissukun sepanjang 6 harokat ketika berhenti (waqof) di akhir ayat, khususnya pada QS. Al-Fatihah.",
    ringkasan:
      'Penjelasan waqof di akhir ayat saat Mad Thobi\'i bertemu huruf yang disukunkan karena berhenti, dibaca panjang 6 harokat. Latihan menggunakan QS. Al-Fatihah dan 5 contoh perubahan bacaan akhir ayat (الْمُفْلِحُونَ → الْمُفْلِحُونْ).',
    panduanSD:
      'Gunakan ayunan tangan 6 ketukan teratur pada setiap akhir ayat Surat Al-Fatihah agar bacaan siswa serempak.'
  },
  {
    id: 14,
    bagian: 'Bagian 2',
    kelas: 'Kelas 4 SD',
    fase: 'Fase B',
    semester: 'Semester 1',
    halaman: 'Hal. 14',
    judul: "Mad 'Iwad",
    milestone: false,
    motto: 'TANWIN FATHAH DI AKHIR AYAT BERUBAH MENJADI FATHAH PANJANG 2 HAROKAT',
    tujuan:
      "Peserta didik mampu mengubah bunyi tanwin fathah menjadi fathah panjang 2 harokat saat waqof (Mad 'Iwad) dengan tepat.",
    ringkasan:
      'Tanwin fathah di akhir ayat (waqof) diubah menjadi fathah dan dibaca panjang 2 harokat (contoh: تَوَّابًا → تَوَّابَا، بِنَاءً → بِنَاءَا). Dilengkapi 7 contoh perubahan dan latihan QS. Al-Fath: 1–3.',
    panduanSD:
      'Ingatkan siswa: bunyi "-an" hilang saat berhenti dan diganti "-aa" panjang 2 ketukan, kecuali pada huruf Ta Marbuthoh (ة).'
  },
  {
    id: 15,
    bagian: 'Bagian 2',
    kelas: 'Kelas 4 SD',
    fase: 'Fase B',
    semester: 'Semester 1',
    halaman: 'Hal. 15',
    judul: "Mad Layyin vs. Mad 'Aridh Lissukun",
    milestone: false,
    motto: 'BANDINGKAN BUNYI LEMBUT MAD LAYYIN DAN MAD ARIDH LISSUKUN SAAT WAQOF',
    tujuan:
      "Peserta didik mampu membedakan struktur Mad Layyin (QS. Quraisy) dan Mad 'Aridh Lissukun (QS. Al-'Adiyat: 6–11) serta melafalkannya 6 harokat saat waqof.",
    ringkasan:
      "Mad Layyin (الْبَيْتِ، خَوْفٍ — QS. Quraisy) vs. Mad 'Aridh Lissukun (لَكَنُودٌ، لَشَهِيدٌ — QS. Al-'Adiyat: 6–11), masing-masing dibaca panjang 6 harokat dalam metode ini, diakhiri evaluasi perbandingan وَالصَّيْفِ dan لَشَهِيدٌ.",
    panduanSD:
      'Bimbing siswa menjawab pertanyaan evaluasi di bagian bawah halaman 15 agar paham letak perbedaannya (huruf sebelum akhir berharokat fathah vs. kasroh/dhommah).'
  },
  {
    id: 16,
    bagian: 'Bagian 2',
    kelas: 'Kelas 4 SD',
    fase: 'Fase B',
    semester: 'Semester 1',
    halaman: 'Hal. 16',
    judul: 'Doa Qunut (دُعَاءُ الْقُنُوتِ)',
    milestone: false,
    motto: 'PERHATIKAN AKHIR KALIMAT LAYYIN PADA DOA QUNUT AGAR TIDAK TERPANJANGKAN',
    tujuan:
      'Peserta didik mampu membaca dan menghafal Doa Qunut dengan ketepatan panjang-pendek akhir kalimat berpola Layyin (هَدَيْتَ، عَافَيْتَ، قَضَيْتَ).',
    ringkasan:
      'Latihan khusus memperhatikan akhir kalimat yang bukan Mad Thobi\'i (pola bunyi Layyin seperti هَدَيْتَ، عَافَيْتَ، قَضَيْتَ) dengan anjuran dibaca berulang hingga lancar dan hafal.',
    panduanSD:
      'Latih per penggalan kalimat secara klasikal di awal atau akhir jam pelajaran agar hafal di luar kepala.'
  },
  {
    id: 17,
    bagian: 'Bagian 2',
    kelas: 'Kelas 4 SD',
    fase: 'Fase B',
    semester: 'Semester 1',
    halaman: 'Hal. 17',
    judul: 'Waqof Pendek & Pantulan Qolqolah',
    milestone: false,
    motto: 'JANGAN MEMANJANGKAN AKHIR AYAT YANG TIDAK ADA HURUF MAD',
    tujuan:
      'Peserta didik mampu menghentikan bacaan secara pendek pada akhir ayat non-mad serta memantulkan huruf Qolqolah (أَحَدٌ، الْفَلَقِ) dengan tegas.',
    ringkasan:
      'Huruf terakhir yang disukunkan dibaca pendek karena tidak didahului huruf mad, disertai pantulan Qolqolah (أَحَدٌ، الْفَلَقِ، خَلَقَ، وَقَبَ، وَتَبَّ). Latihan: QS. Al-Ikhlas dan QS. Al-Falaq.',
    panduanSD:
      'Koreksi kebiasaan siswa yang sering menyeret bunyi "ahaaad" menjadi panjang; pastikan "ha" tetap pendek 1 ketukan lalu langsung memantul pada huruf Dal.'
  },
  {
    id: 18,
    bagian: 'Bagian 2',
    kelas: 'Kelas 4 SD',
    fase: 'Fase B',
    semester: 'Semester 1',
    halaman: 'Hal. 18',
    judul: 'Waqof Sukun Tipis (Tidak Dihentakkan)',
    milestone: false,
    motto: 'SUKUNKAN AKHIR AYAT NON-QOLQOLAH SECARA TIPIS TANPA PANTULAN',
    tujuan:
      'Peserta didik mampu mewaqofkan huruf-huruf sukun di akhir ayat secara tipis dan bersih tanpa pantulan Qolqolah pada QS. Al-Qadr.',
    ringkasan:
      'Contoh akhir ayat yang disukunkan dan dibaca tipis tanpa hentakan keras (وَالْفَجْرِ، وَلَيَالٍ عَشْرٍ، وَالشَّفْعِ وَالْوَتْرِ، يَسْرِ، حِجْرٍ، وَالْفَتْحُ، الْفَصْلِ، كَالْقَصْرِ), dilanjutkan latihan QS. Al-Qadr.',
    panduanSD:
      'Latih siswa menahan lidah saat berhenti pada huruf Ra, Ain, Ha, dan Lam agar tidak terdengar suara pantulan tambahan.'
  },
  {
    id: 19,
    bagian: 'Bagian 2',
    kelas: 'Kelas 4 SD',
    fase: 'Fase B',
    semester: 'Semester 1',
    halaman: 'Hal. 19',
    judul: 'Ta Marbuthoh (ة → هْ) & Ro Bertasydid di Akhir Ayat',
    milestone: true,
    motto: 'TA MARBUTHOH BERUBAH MENJADI HA SUKUN SAAT BERHENTI DI AKHIR AYAT',
    tujuan:
      'Peserta didik mampu mengubah bunyi Ta Marbuthoh menjadi Ha sukun saat waqof serta menahan Ro bertasydid 1 harokat pada QS. Al-Qiyamah: 1–12.',
    ringkasan:
      'Penjelasan perubahan Ta Marbuthoh menjadi Ha sukun saat waqof (الْقِيَامَةُ → الْقِيَامَهْ), bacaan waqof pendek tanpa mad (الْقَمَرُ، وَزَرٌ), serta Ro bertasydid di akhir ayat (الْمُسْتَقَرُّ) ditahan 1 harokat. Latihan: QS. Al-Qiyamah: 1–12.',
    panduanSD:
      'Halaman ini menjadi penutup materi Semester 1 Kelas 4 SD; lakukan evaluasi kelancaran seluruh hukum waqof Hal. 13–19.'
  },
  {
    id: 20,
    bagian: 'Bagian 2',
    kelas: 'Kelas 4 SD',
    fase: 'Fase B',
    semester: 'Semester 2',
    halaman: 'Hal. 20',
    judul: "14 Huruf Muqotho'ah (Pembuka Surat)",
    milestone: false,
    motto: 'KENALI NAMA HURUF DAN PANJANG HAROKAT PADA SETIAP PEMBUKA SURAT',
    tujuan:
      'Peserta didik mampu mengenali 14 huruf Muqotho\'ah di 29 awal surat beserta rincian ketukan harokat pada setiap polanya.',
    ringkasan:
      'Daftar 14 huruf (ا ح ر س ص ط ع ق ك ل م ن ه ي) di 29 awal surat beserta rincian harokat tiap pola: الم (1-6-6), المص (1-6-6-6), الر (1-6-2), المر (1-6-6-2), طه (2-2), يس (2-6), عسق (6-6-6 dengan ikhfa), ص/ق/ن (6), dan كهيعص (6-2-2-6-6).',
    panduanSD:
      'Ingatkan siswa bahwa huruf Muqotho\'ah dibaca nama huruf aslinya (Alif - Laaam - Miiim), bukan dibaca "alama".'
  },
  {
    id: 21,
    bagian: 'Bagian 2',
    kelas: 'Kelas 4 SD',
    fase: 'Fase B',
    semester: 'Semester 2',
    halaman: 'Hal. 21',
    judul: "Latihan Huruf Muqotho'ah",
    milestone: false,
    motto: 'BACALAH DENGAN SUARA KERAS TANPA MALU ATAU TAKUT SALAH',
    tujuan:
      'Peserta didik mampu melafalkan rangkaian pembuka surat Yasin, Asy-Syura, An-Naml, Maryam, Qaf, Shad, dan Al-Qalam dengan suara lantang dan durasi mad tepat.',
    ringkasan:
      'Anjuran membaca dengan suara keras tanpa malu atau takut salah, disertai latihan awal surat Yasin, Asy-Syura, An-Naml, Asy-Syu\'ara/Al-Qasas, Maryam, Qaf, Shad, dan Al-Qalam.',
    panduanSD:
      'Berikan contoh pelafalan كهيعص (Kaaaf - Haa - Yaa - \'Aiiin - Shooood) secara bertahap per huruf sebelum digabung.'
  },
  {
    id: 22,
    bagian: 'Bagian 2',
    kelas: 'Kelas 4 SD',
    fase: 'Fase B',
    semester: 'Semester 2',
    halaman: 'Hal. 22',
    judul: 'Tasydid (Syiddah) & Makhraj (Bagian 1)',
    milestone: false,
    motto: 'TEKAN HURUF BERTASYDID SESUAI SIFAT BUNYINYA: DENGUNG, PANTUL, ATAU HEMBUS',
    tujuan:
      'Peserta didik mampu mempraktikkan penekanan huruf bertasydid berdasarkan kelompok sifat Ghunnah (م، ن), Qolqolah (ق، ط، ب، ج، د), dan berhembus halus (ت، ث، ح).',
    ringkasan:
      'Pengelompokan sifat bunyi huruf bertasydid/sukun: (1) Berdengung merdu 2 harokat: م dan ن; (2) Memantul Qolqolah: ق، ط، ب، ج، د; (3) Berhembus halus (pangkal/ujung lidah, gigi, bibir): diawali huruf ت، ث، ح.',
    panduanSD:
      'Minta siswa merasakan hembusan napas lembut di telapak tangan saat melafalkan huruf ت، ث، ح bertasydid.'
  },
  {
    id: 23,
    bagian: 'Bagian 2',
    kelas: 'Kelas 4 SD',
    fase: 'Fase B',
    semester: 'Semester 2',
    halaman: 'Hal. 23',
    judul: 'Tasydid & Makhraj (Bagian 2 — 14 Huruf)',
    milestone: false,
    motto: 'JAGA KEBERSIHAN MAKHRAJ SETIAP HURUF BERTASYDID DENGAN SUARA JELAS',
    tujuan:
      'Peserta didik mampu melafalkan 14 huruf bertasydid berhembus halus (خ، ذ، ر، ز، س، ش، ص، ظ، ع، غ، ف، ك، ل، ه) dengan makhroj yang tepat.',
    ringkasan:
      'Lanjutan latihan kategori 3 untuk 14 huruf: خ، ذ، ر، ز، س، ش، ص، ظ، ع، غ، ف، ك، ل، dan ه.',
    panduanSD:
      'Perhatikan huruf Ra bertasydid agar getaran lidah tidak berlebihan (tidak berulang-ulang).'
  },
  {
    id: 24,
    bagian: 'Bagian 2',
    kelas: 'Kelas 4 SD',
    fase: 'Fase B',
    semester: 'Semester 2',
    halaman: 'Hal. 24',
    judul: 'Tasydid & Makhraj (Bagian 3) & Doa Orang Tua',
    milestone: false,
    motto: 'ULANGI BACAAN MINIMAL 3 KALI AGAR LISAN TERBIASA FASIH',
    tujuan:
      'Peserta didik mampu melafalkan huruf tidak berhembus (ء، ض) dan huruf halus Layyin (و، ي) saat bertasydid serta membaca doa untuk kedua orang tua.',
    ringkasan:
      'Kategori 4 tidak berhembus: Hamzah (ء) dan Dhad (ض); Kategori 5 dibaca halus (Layyin): Wau (و) dan Ya (ي). Ditutup latihan doa untuk orang tua, potongan QS. Nuh: 21–22, anjuran mengulang bacaan minimal 3 kali, serta kutipan QS. Al-Insyiqaq: 6.',
    panduanSD:
      'Ajak siswa membaca doa kedua orang tua bersama-sama dengan penuh penghayatan di akhir sesi.'
  },
  {
    id: 25,
    bagian: 'Bagian 2',
    kelas: 'Kelas 4 SD',
    fase: 'Fase B',
    semester: 'Semester 2',
    halaman: 'Hal. 25',
    judul: 'Tanda Waqof dalam Al-Qur\'an',
    milestone: false,
    motto: 'PATUHI RAMBU-RAMBU TANDA WAQOF AGAR MAKNA AYAT TETAP TERJAGA',
    tujuan:
      'Peserta didik mampu mengenali dan mematuhi 5 tanda waqof utama (لا، ج، صلے، قلی، م) dalam bacaan QS. At-Tin lengkap.',
    ringkasan:
      'Pengenalan 5 tanda berhenti: لا (tidak boleh berhenti), ج (boleh berhenti/sambung), صلے (disambung lebih utama), قلی (berhenti lebih utama), dan م (harus berhenti). Latihan penerapan: QS. At-Tin lengkap.',
    panduanSD:
      'Gunakan analogi rambu lalu lintas (lampu merah = م harus berhenti, dilarang berhenti = لا) agar mudah diingat anak Kelas 4 SD.'
  },
  {
    id: 26,
    bagian: 'Bagian 2',
    kelas: 'Kelas 4 SD',
    fase: 'Fase B',
    semester: 'Semester 2',
    halaman: 'Hal. 26',
    judul: 'Tanda Waqof Muroqobah (Ujian Kenaikan Kelas 4)',
    milestone: true,
    motto: 'BERHENTI DI SALAH SATU TANDA TITIK TIGA — JANGAN BERHENTI DI KEDUANYA',
    tujuan:
      'Peserta didik mampu menerapkan kaidah Waqof Muroqobah (titik tiga) serta menuntaskan seluruh materi Bagian 2 (Kelas 4 SD).',
    ringkasan:
      'Kaidah berhenti di salah satu dari dua tanda titik tiga (contoh pada QS. Al-Baqarah: 2: لَا رَيْبَ ۛ فِيهِ ۛ). Latihan: QS. Al-Baqarah: 1–5, QS. Al-Insyiqaq: 14–15, dan QS. Al-Baqarah: 96.',
    panduanSD:
      'Lakukan tes talaqqi evaluasi Bagian 2 (Hal. 13–26) sebelum siswa naik ke materi Kelas 5 SD.'
  },

  // -------------------- BAGIAN 3: KELAS 5 SD (HAL. 27–39) -------------------
  {
    id: 27,
    bagian: 'Bagian 3',
    kelas: 'Kelas 5 SD',
    fase: 'Fase C',
    semester: 'Semester 1',
    halaman: 'Hal. 27',
    judul: 'Bacaan Ayat-Ayat Ghoribah (6 Bacaan Khusus)',
    milestone: false,
    motto: 'BACAAN GHORIB WAJIB DISIMAK DAN DICONTOHKAN LANGSUNG OLEH MU\'ALLIM',
    tujuan:
      'Peserta didik mampu melafalkan 6 bacaan khusus (Imalah, Isymam, Naql, Tashil, Saktah, dan Badal) sesuai talqin langsung dari Mu\'allim.',
    ringkasan:
      'Pengenalan 6 bacaan khusus: Imalah (مَجْرِيهَا — QS. Hud: 41), Isymam (لَا تَأْمَنَّا — QS. Yusuf: 11), Naql (بِئْسَ الِاسْمُ — QS. Al-Hujurat: 11), Tashil (أَأَعْجَمِيٌّ — QS. Fussilat: 44), Saktah (4 tempat: Al-Kahfi, Yasin, Al-Qiyamah, Al-Mutaffifin), dan Badal (فِي السَّمَاوَاتِ ۖ ائْتُونِي).',
    panduanSD:
      'Demonstrasikan gerak bibir Isymam dan jeda tanpa napas pada Saktah secara jelas di depan kelas.'
  },
  {
    id: 28,
    bagian: 'Bagian 3',
    kelas: 'Kelas 5 SD',
    fase: 'Fase C',
    semester: 'Semester 1',
    halaman: 'Hal. 28',
    judul: 'Badal Shod menjadi Sin & Kata "Ana" (أَنَا)',
    milestone: false,
    motto: 'KENALI 4 TEMPAT KHUSUS HURUF SHOD DAN BACA PENDEK KATA ANA',
    tujuan:
      'Peserta didik mampu membedakan pelafalan huruf Shod pada 4 ayat khusus serta membaca pendek lafadz أَنَا ketika washol.',
    ringkasan:
      '4 tempat khusus huruf Shod: وَيَبْصُطُ (QS. 2:245 dibaca س), بَصْطَةً (QS. 7:69 dibaca س), بِمُصَيْطِرٍ (QS. 88:22 tetap ص), dan الْمُصَيْطِرُونَ (QS. 52:37 boleh س atau ص). Kata أَنَا dibaca pendek (3 contoh ayat).',
    panduanSD:
      'Tunjukkan tanda huruf Sin kecil di atas atau bawah huruf Shod pada mushaf standar Indonesia.'
  },
  {
    id: 29,
    bagian: 'Bagian 3',
    kelas: 'Kelas 5 SD',
    fase: 'Fase C',
    semester: 'Semester 1',
    halaman: 'Hal. 29',
    judul: 'Nun Wiqoyah (نُونُ الْوِقَايَةِ)',
    milestone: false,
    motto: 'BELAJAR MEMBACA AL-QUR\'AN HARUS BERHADAPAN LANGSUNG DENGAN MU\'ALLIM',
    tujuan:
      'Peserta didik mampu menyambung bacaan tanwin yang bertemu Hamzah Washol dengan mengganti bunyi tanwin menjadi Nun kasrah (نِ).',
    ringkasan:
      'Apabila tanwin disambung dengan Hamzah Washol, bunyi tanwin diganti huruf Nun kasrah (نِ), seperti مُحَمَّدٍ الَّذِي → مُحَمَّدِنِ الَّذِي dan أَحَدٌ اللَّهُ → أَحَدُنِ اللَّهُ (11 contoh), disertai pengingat wajib talaqqi Mu\'allim.',
    panduanSD:
      'Latih contoh populer QS. Al-Ikhlas ayat 1–2 jika dibaca washol: Qul huwalloohu ahadunillaahush-shomad.'
  },
  {
    id: 30,
    bagian: 'Bagian 3',
    kelas: 'Kelas 5 SD',
    fase: 'Fase C',
    semester: 'Semester 1',
    halaman: 'Hal. 30',
    judul: 'Hamzah Washol & Tulisan Panjang Dibaca Pendek',
    milestone: false,
    motto: 'TELITI HURUF BERHAROKAT BULAT KECIL (SHIFIR) YANG TETAP DIBACA PENDEK',
    tujuan:
      'Peserta didik mampu melafalkan Hamzah Washol di awal/tengah kalimat serta membaca pendek kata-kata bertanda shifir (أَنَا، لٰكِنَّا، ثَمُودَا، مِائَةُ، قَوَارِيرَا).',
    ringkasan:
      'Hamzah Washol: Alif di awal kalimat dibaca jelas (اِسْتَغْفِرِ اللَّهَ), di tengah kalimat tidak dibaca (وَاسْتَغْفِرِ اللَّهَ). Tulisan panjang dibaca pendek: أَنَا، لٰكِنَّا، ثَمُودَا، مِائَةُ، مَلَائِهِمْ، نَبَائِ، أَفَائِنْ، dan قَوَارِيرَا.',
    panduanSD:
      'Minta siswa melingkari tanda bulat kecil (shifir) di atas Alif/Ya sebagai pengingat bahwa huruf tersebut tidak dipanjangkan.'
  },
  {
    id: 31,
    bagian: 'Bagian 3',
    kelas: 'Kelas 5 SD',
    fase: 'Fase C',
    semester: 'Semester 1',
    halaman: 'Hal. 31',
    judul: 'Qolqolah Shughro & Qolqolah Kubro',
    milestone: false,
    motto: 'BEDAKAN PANTULAN TIPIS DI TENGAH KATA DAN PANTULAN TEBAL DI AKHIR WAQOF',
    tujuan:
      'Peserta didik mampu membedakan Qolqolah Shughro (sukun asli) dan Qolqolah Kubro (sukun karena waqof) dalam bacaan QS. Al-Insyirah.',
    ringkasan:
      'Pembedaan Qolqolah Shughro (tipis, sukun asli: أَطْعَمَهُمْ، نَشْرَحْ، تَقْهَرْ، يَجْعَلْ، ضَبْحًا) dengan Qolqolah Kubro (tebal, bukan sukun asli/waqof: خَلَقَ، أَحَدٌ، الصَّمَدُ، يَلِدْ/يُولَدْ، وَتَبَّ، الْحَطَبِ). Latihan: QS. Al-Insyirah lengkap.',
    panduanSD:
      'Latih kelancaran aliran bacaan pada Qolqolah Shughro agar langsung menyambung ke huruf berikutnya tanpa jeda berhenti.'
  },
  {
    id: 32,
    bagian: 'Bagian 3',
    kelas: 'Kelas 5 SD',
    fase: 'Fase C',
    semester: 'Semester 1',
    halaman: 'Hal. 32',
    judul: 'Hukum Huruf Ro (Tafkhim & Tarqiq)',
    milestone: false,
    motto: 'TEBALKAN RO BERHAROKAT FATHAH/DHOMMAH DAN TIPISKAN RO BERHAROKAT KASROH',
    tujuan:
      'Peserta didik mampu membedakan bacaan Ro tebal (Tafkhim) dan Ro tipis (Tarqiq) dalam potongan ayat serta bacaan tartil QS. Saba\': 36–37.',
    ringkasan:
      'Ro dibaca tebal (Tafkhim) saat berharokat رَ، رُ atau sukun didahului fathah/dhammah (أَرْ، أُرْ), dan dibaca tipis (Tarqiq) saat رِ atau sukun didahului kasrah (إِرْ). Dilengkapi latihan ayat singkat serta bacaan tartil QS. Saba\': 36–37.',
    panduanSD:
      'Ingatkan siswa untuk tersenyum ringan saat melafalkan Ro Tarqiq (رِ / إِرْ) agar bunyinya bersih dan tidak terdengar tebal.'
  },
  {
    id: 33,
    bagian: 'Bagian 3',
    kelas: 'Kelas 5 SD',
    fase: 'Fase C',
    semester: 'Semester 1',
    halaman: 'Hal. 33',
    judul: 'Latihan Tartil & Merdu (Evaluasi Semester 1 Kelas 5)',
    milestone: true,
    motto: 'BACALAH DENGAN TARTIL, TENANG, DAN PERHATIKAN SETIAP HUKUM TAJWID',
    tujuan:
      'Peserta didik mampu membaca ayat panjang QS. Al-Ahzab: 35 secara tartil dan merdu sebagai evaluasi akhir Semester 1 Kelas 5 SD.',
    ringkasan:
      'Teks QS. Al-Ahzab: 35 (إِنَّ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ...) beserta tugas mencari tahu nama surat dan nomor ayatnya.',
    panduanSD:
      'Gunakan ayat ini untuk menilai kestabilan napas, tempo tartil, dan ketepatan hukum bacaan yang dipelajari di Semester 1.'
  },
  {
    id: 34,
    bagian: 'Bagian 3',
    kelas: 'Kelas 5 SD',
    fase: 'Fase C',
    semester: 'Semester 2',
    halaman: 'Hal. 34',
    judul: 'Mad Wajib Muttashil',
    milestone: false,
    motto: 'MAD BERTEMU HAMZAH DALAM SATU KATA DIBACA PANJANG 6 HAROKAT',
    tujuan:
      'Peserta didik mampu mengidentifikasi dan membaca Mad Wajib Muttashil sepanjang 6 harokat pada 12 contoh ayat.',
    ringkasan:
      'Mad bertemu Hamzah dalam satu lafadz, dalam buku ini dibaca panjang 6 harokat, dilengkapi 12 contoh ayat (جَاءَ، سَوَاءٌ، دُعَاءً، هَنِيئًا، تَبُوأَ، لِلْمَلَائِكَةِ، السَّمَاءِ، النِّسَاءِ، حُنَفَاءَ، الْعُلَمَاءُ، أَوْلِيَاءَ، الشَّتَاءِ).',
    panduanSD:
      'Tekankan bahwa tanda layar (~) di atas huruf mad yang diikuti Hamzah dalam satu kata wajib dipanjangkan 6 ketukan.'
  },
  {
    id: 35,
    bagian: 'Bagian 3',
    kelas: 'Kelas 5 SD',
    fase: 'Fase C',
    semester: 'Semester 2',
    halaman: 'Hal. 35',
    judul: 'Mad Jaiz Munfashil',
    milestone: false,
    motto: 'MAD BERTEMU HAMZAH DI KATA BERIKUTNYA DIBACA PANJANG 5 HAROKAT',
    tujuan:
      'Peserta didik mampu membedakan Mad Jaiz Munfashil (5 harokat, terpisah dua kata) dengan Mad Wajib Muttashil (6 harokat, satu kata).',
    ringkasan:
      'Mad bertemu Hamzah dalam dua kalimat, dibaca panjang 5 harokat, dilengkapi 11 contoh ayat (وَلَا أَنْتُمْ، بِمَا أُنْزِلَ، إِلَّا أَنْفُسَهُمْ، قَالُوا إِنَّمَا، dll.).',
    panduanSD:
      'Latih siswa membedakan posisi Hamzah: jika Hamzah berada di awal kata berikutnya (seperti وَلَا أَنْتُمْ), maka hukumnya Mad Jaiz Munfashil.'
  },
  {
    id: 36,
    bagian: 'Bagian 3',
    kelas: 'Kelas 5 SD',
    fase: 'Fase C',
    semester: 'Semester 2',
    halaman: 'Hal. 36',
    judul: 'Mad Lazim Mutsaqqol Kilmi',
    milestone: false,
    motto: 'PANJANGKAN 6 HAROKAT LALU HENTAKKAN HALUS PADA HURUF BERTASYDID',
    tujuan:
      'Peserta didik mampu melafalkan Mad Lazim Mutsaqqol Kilmi sepanjang 6 harokat diikuti penekanan tasydid 1 harokat secara tepat.',
    ringkasan:
      'Mad Thobi\'i bertemu tasydid, dibaca panjang 6 harokat lalu huruf bertasydid dihentakkan halus dan ditahan 1 harokat. Membedah kata وَلَا الضَّالِّينَ per segmen serta menyajikan 6 contoh lain (أَتُحَاجُّونَنَا، حَاجَّ، حَاجَّكَ، يُحَاجُّوكُمْ، بِضَارِّينَ، الْحَاقَّةُ).',
    panduanSD:
      'Latih pembedahan kata وَلَا الضَّالِّينَ per potongan sesuai panduan di halaman 36 agar siswa tidak terburu-buru menekan huruf Lam bertasydid.'
  },
  {
    id: 37,
    bagian: 'Bagian 3',
    kelas: 'Kelas 5 SD',
    fase: 'Fase C',
    semester: 'Semester 2',
    halaman: 'Hal. 37',
    judul: 'Tanda Panjang & Penerapan Mad (QS. An-Nasr & Al-Kafirun)',
    milestone: false,
    motto: 'BEDAKAN MAD THOBI\'I 2 HAROKAT DAN MAD BERTANDA LAYAR LEBIH DARI 2 HAROKAT',
    tujuan:
      'Peserta didik mampu membedakan panjang Mad Thobi\'i, Mad Wajib Muttashil, Mad Jaiz Munfashil, dan Alif pendek أَنَا dalam QS. An-Nasr dan QS. Al-Kafirun.',
    ringkasan:
      'Penjelasan tanda baca layar/bendera (panjang lebih dari 2 harokat) dengan bedah tajwid pada QS. An-Nasr (Mad Thobi\'i vs. Mad Wajib Muttashil) dan QS. Al-Kafirun (Mad Jaiz Munfashil dan Alif pendek pada أَنَا).',
    panduanSD:
      'Minta siswa menyebutkan hukum mad pada setiap tanda layar yang muncul di QS. An-Nasr dan QS. Al-Kafirun.'
  },
  {
    id: 38,
    bagian: 'Bagian 3',
    kelas: 'Kelas 5 SD',
    fase: 'Fase C',
    semester: 'Semester 2',
    halaman: 'Hal. 38',
    judul: 'Mad Shilah Qoshiroh & Shilah Thowilah (Ayat Kursi)',
    milestone: false,
    motto: 'PERHATIKAN KATA GANTI HU/HI SAAT BERTEMU HAMZAH DAN NON-HAMZAH',
    tujuan:
      'Peserta didik mampu membedakan Mad Shilah Qoshiroh (2 harokat) dan Mad Shilah Thowilah (5 harokat) dalam bacaan Ayat Kursi (QS. Al-Baqarah: 255).',
    ringkasan:
      'Penerapan Shilah Qoshiroh (2 harokat: لَهُ مَا، يَؤُودُهُ حِفْظُهُمَا) dan Shilah Thowilah (5 harokat: عِنْدَهُ إِلَّا، عِلْمِهِ إِلَّا) disertai teks lengkap Ayat Kursi (QS. Al-Baqarah: 255).',
    panduanSD:
      'Tunjukkan tanda dhommah terbalik/kasroh tegak pada kata ganti (هـ) serta tanda layar di atasnya jika bertemu Hamzah.'
  },
  {
    id: 39,
    bagian: 'Bagian 3',
    kelas: 'Kelas 5 SD',
    fase: 'Fase C',
    semester: 'Semester 2',
    halaman: 'Hal. 39',
    judul: 'Mad Farqi (Ujian Kenaikan Kelas 5)',
    milestone: true,
    motto: 'MAD FARQI HANYA TERDAPAT PADA 4 AYAT KHUSUS DI DALAM AL-QUR\'AN',
    tujuan:
      'Peserta didik mampu melafalkan Mad Farqi (2–6 harokat) pada 4 tempat khusus dalam Al-Qur\'an serta menuntaskan seluruh materi Bagian 3 (Kelas 5 SD).',
    ringkasan:
      'Dibaca panjang 2–6 harokat dan terdapat pada 4 ayat di dalam Al-Qur\'an, yaitu lafadz الذَّكَرَيْنِ (QS. 6:143 dan QS. 6:144) serta آللَّهُ (QS. 10:59 dan QS. 27:59).',
    panduanSD:
      'Lakukan evaluasi talaqqi Bagian 3 (Hal. 27–39) sebagai penutup kurikulum Kelas 5 SD.'
  },

  // -------------------- BAGIAN 4: KELAS 6 SD (HAL. 40–48) -------------------
  {
    id: 40,
    bagian: 'Bagian 4',
    kelas: 'Kelas 6 SD',
    fase: 'Fase C',
    semester: 'Semester 1',
    halaman: 'Hal. 40',
    judul: '7 Ayat Penguat Hati (Bagian 1 — 6 Ayat Pertama)',
    milestone: false,
    motto: 'BACALAH AYAT-AYAT PENGUAT TAUHID DENGAN TARTIL DAN PENGHAYATAN',
    tujuan:
      'Peserta didik mampu membaca 6 ayat pertama dari 7 ayat pilihan (QS. At-Taubah: 51, Yunus: 107, Hud: 6, Hud: 56, Al-\'Ankabut: 60, dan Fatir: 2) secara tartil dan fasih.',
    ringkasan:
      'Latihan membaca tartil 6 ayat pertama dari 7 ayat pilihan (QS. At-Taubah: 51, Yunus: 107, Hud: 6, Hud: 56, Al-\'Ankabut: 60, dan Fatir: 2).',
    panduanSD:
      'Fokus pada penerapan gabungan seluruh hukum tajwid (Nun sukun, Mim sukun, Mad, dan Waqof) dalam rangkaian ayat utuh.'
  },
  {
    id: 41,
    bagian: 'Bagian 4',
    kelas: 'Kelas 6 SD',
    fase: 'Fase C',
    semester: 'Semester 1',
    halaman: 'Hal. 41',
    judul: '7 Ayat Penguat Hati (Bagian 2) & Sayyidul Istighfar',
    milestone: false,
    motto: 'BIASAKAN MEMBACA SAYYIDUL ISTIGHFAR DI WAKTU PAGI DAN PETANG',
    tujuan:
      'Peserta didik mampu membaca ayat ke-7 (QS. Az-Zumar: 38) serta melafalkan dan menghafal bacaan Sayyidul Istighfar dengan makhroj yang fasih.',
    ringkasan:
      'Lanjutan ayat ke-7 (QS. Az-Zumar: 38) diikuti teks lengkap bacaan Sayyidul Istighfar (اللَّهُمَّ أَنْتَ رَبِّي...).',
    panduanSD:
      'Bimbing siswa melafalkan penggalan panjang pada Sayyidul Istighfar dengan tempat waqof dan ibtida yang benar.'
  },
  {
    id: 42,
    bagian: 'Bagian 4',
    kelas: 'Kelas 6 SD',
    fase: 'Fase C',
    semester: 'Semester 1',
    halaman: 'Hal. 42',
    judul: 'Cara Membaca Doa & Adab Berdoa',
    milestone: false,
    motto: 'AWALI DOA DENGAN SHOLAWAT DAN PUJIAN KEPADA ALLAH, SERTA DOAKAN ORANG TUA',
    tujuan:
      'Peserta didik mampu mempraktikkan urutan adab berdoa yang benar dari pembuka hingga penutup serta membiasakan mendoakan kedua orang tua.',
    ringkasan:
      'Panduan urutan berdoa: (1) membaca sholawat, (2) membaca basmalah dan hamdalah lengkap, (3) memanjatkan doa sesuai hajat, lalu (4) menutup dengan doa sapu jagat (رَبَّنَا آتِنَا...) dan sholawat/tasbih penutup, disertai pesan mendoakan kedua orang tua.',
    panduanSD:
      'Tunjuk salah satu siswa secara bergiliran untuk memimpin doa kelas mengikuti urutan di halaman 42.'
  },
  {
    id: 43,
    bagian: 'Bagian 4',
    kelas: 'Kelas 6 SD',
    fase: 'Fase C',
    semester: 'Semester 1',
    halaman: 'Hal. 43',
    judul: 'Doa Perbaikan Segala Urusan & Doa Keselamatan',
    milestone: false,
    motto: 'PAHAMI MAKNA DOA AGAR HATI LEBIH KHUSYUK SAAT MEMOHON KEPADA ALLAH',
    tujuan:
      'Peserta didik mampu membaca teks Arab doa perbaikan urusan agama, dunia, akhirat serta doa keselamatan dengan tartil dan memahami artinya.',
    ringkasan:
      'Teks Arab dan terjemahan doa perbaikan urusan agama, dunia, akhirat, kehidupan, serta kematian, diikuti doa keselamatan (اللَّهُمَّ إِنَّا نَسْأَلُكَ سَلَامَةً فِي الدِّينِ...).',
    panduanSD:
      'Ajak siswa membaca teks Arab beserta terjemahannya agar terbiasa memahami isi doa yang dipanjatkan.'
  },
  {
    id: 44,
    bagian: 'Bagian 4',
    kelas: 'Kelas 6 SD',
    fase: 'Fase C',
    semester: 'Semester 1',
    halaman: 'Hal. 44',
    judul: 'Evaluasi Akhir Semester 1 (QS. Al-Baqarah: 285–286)',
    milestone: true,
    motto: 'ULANGI BACAAN AMANAR-RASULU HINGGA LANCAR, TARTIL, DAN HAFAL',
    tujuan:
      'Peserta didik mampu membaca dan menghafal dua ayat terakhir Surat Al-Baqarah (QS. Al-Baqarah: 285–286) sebagai evaluasi Semester 1 Kelas 6 SD.',
    ringkasan:
      'Teks QS. Al-Baqarah: 285–286 (آمَنَ الرَّسُولُ...) untuk dibaca berulang-ulang sampai lancar dan hafal.',
    panduanSD:
      'Pastikan siswa menguasai tanda-tanda waqof di tengah ayat panjang agar tidak kehabisan napas di tempat yang keliru.'
  },
  {
    id: 45,
    bagian: 'Bagian 4',
    kelas: 'Kelas 6 SD',
    fase: 'Fase C',
    semester: 'Semester 2',
    halaman: 'Hal. 45–47',
    judul: 'Latihan Surat Utuh (QS. Al-Mulk — 30 Ayat)',
    milestone: false,
    motto: 'JAGA KONSISTENSI TAJWID, MAD, DAN WAQOF DARI AWAL HINGGA AKHIR SURAT',
    tujuan:
      'Peserta didik mampu membaca satu surat panjang secara utuh (QS. Al-Mulk, 30 Ayat) dengan tartil dan menerapkan seluruh kaidah Juz 1 & Juz 2.',
    ringkasan:
      'Teks lengkap Surat Al-Mulk (Surat ke-67, Juz 29, Makkiyah, 30 Ayat) sebagai praktik membaca surat panjang secara utuh.',
    panduanSD:
      'Bagi target setoran menjadi 3 tahap (Ayat 1–10 di Hal. 45, Ayat 11–20 di Hal. 46, Ayat 21–30 di Hal. 47) sebelum disimak utuh 30 ayat.'
  },
  {
    id: 46,
    bagian: 'Bagian 4',
    kelas: 'Kelas 6 SD',
    fase: 'Fase C',
    semester: 'Semester 2',
    halaman: 'Hal. 48',
    judul: 'Daftar Surat, Doa Khotmil Qur\'an & Munaqosyah Juz 2',
    milestone: true,
    motto: 'NIATKAN KHATAM AL-QUR\'AN MINIMAL SETAHUN SEKALI DAN MULIAKAN MU\'ALLIM',
    tujuan:
      'Peserta didik mengenal urutan surat 101–114, membaca Doa Khotmil Qur\'an dengan fasih, serta lulus Munaqosyah Akhir Metode Al-Ishlah Juz 2.',
    ringkasan:
      'Tabel nama surat ke-101 (Al-Qari\'ah) sampai ke-114 (An-Nas) dengan keterangan total 114 surat dalam Al-Qur\'an, dilanjutkan Doa Khotmil Qur\'an (اللَّهُمَّ ارْحَمْنِي بِالْقُرْآنِ...) serta pesan penutup untuk rutin membaca, meniatkan khatam minimal setahun sekali, dan memuliakan para mu\'allim Al-Qur\'an.',
    panduanSD:
      'Halaman 48 merupakan puncak evaluasi kelulusan Metode Al-Ishlah Juz 2 bagi siswa Kelas 6 SD sebelum lulus ke jenjang SMP.'
  }
];

// ============================================================================
// DATA SANDBOX SIMULASI SEMENTARA (TIDAK PERNAH TERSIMPAN PERMANEN KE DATABASE)
// ============================================================================
const SANDBOX_TEACHERS = [
  {
    id: 'demo-admin',
    name: 'Ust. Ahmad Fauzi, M.Pd (Simulasi)',
    code: 'DEMO-ADM',
    email: 'admin.demo@contoh.sch.id',
    password: '123',
    defaultClass: 'Kelas 3A',
    role: 'admin',
    isPrimaryAdmin: true,
    status: 'approved'
  },
  {
    id: 'demo-guru',
    name: 'Ust. Hasan Basri, S.Pd.I (Simulasi)',
    code: 'DEMO-001',
    email: 'guru.demo@contoh.sch.id',
    password: '123',
    defaultClass: 'Kelas 3A',
    role: 'guru',
    isPrimaryAdmin: false,
    status: 'approved'
  }
];

const SANDBOX_STUDENTS = [
  { id: 'ds-1', nama: 'Muhammad Al-Fatih (Contoh)', kelas: 'Kelas 3A', halaman: 4, status: 'Lancar / Naik', catatan: 'Sudah paham 4 pengecualian Idzhar Mutlaq', penyimak: 'Ust. Hasan Basri (Simulasi)', tanggal: '01 Des 2026' },
  { id: 'ds-2', nama: 'Aisyah Humaira (Contoh)', kelas: 'Kelas 3A', halaman: 6, status: 'Lancar / Naik', catatan: 'Dengung Iqlab stabil 2 harokat', penyimak: 'Ust. Hasan Basri (Simulasi)', tanggal: '01 Des 2026' },
  { id: 'ds-3', nama: 'Zaidan Ar-Rasyid (Contoh)', kelas: 'Kelas 3A', halaman: 3, status: 'Mengulang', catatan: 'Perlu memperjelas Idzhar bertemu huruf غ dan خ', penyimak: 'Ust. Hasan Basri (Simulasi)', tanggal: '01 Des 2026' },
  { id: 'ds-4', nama: 'Khadijah Nurul Ilmi (Contoh)', kelas: 'Kelas 4A', halaman: 15, status: 'Lancar / Naik', catatan: 'Mampu membedakan Mad Layyin & Mad Aridh', penyimak: 'Ust. Ahmad Fauzi (Simulasi)', tanggal: '01 Des 2026' }
];

const SANDBOX_PROGRESS = {
  'Kelas 3A': {
    1: { status: 'Tuntas', updatedBy: 'Ust. Hasan Basri (Simulasi)', updatedAt: '15 Okt 2026' },
    2: { status: 'Sedang Berjalan', updatedBy: 'Ust. Hasan Basri (Simulasi)', updatedAt: '01 Des 2026' }
  }
};

const DAFTAR_KELAS = [
  'Kelas 3A',
  'Kelas 3B',
  'Kelas 4A',
  'Kelas 4B',
  'Kelas 5A',
  'Kelas 5B',
  'Kelas 6A',
  'Kelas 6B'
];

// ============================================================================
// KOMPONEN UTAMA APLIKASI
// ============================================================================
export default function App() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  // --------------------------------------------------------------------------
  // STATE DATA ASLI (TERSIMPAN DI LOCALSTORAGE)
  // --------------------------------------------------------------------------
  const [usageMode, setUsageMode] = useState(() => {
    return localStorage.getItem('ishlah_juz2_mode_v6') || 'lembaga';
  });

  const [institutionName, setInstitutionName] = useState(() => {
    return localStorage.getItem('ishlah_juz2_institution_v6') || 'Metode Al-Ishlah';
  });
  const [institutionSubtitle, setInstitutionSubtitle] = useState(() => {
    return localStorage.getItem('ishlah_juz2_inst_sub_v6') || 'Jenjang SD Fase B & C';
  });

  const [teachers, setTeachers] = useState(() => {
    try {
      const saved = localStorage.getItem('ishlah_juz2_teachers_v6');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('ishlah_juz2_user_v6');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [unitProgress, setUnitProgress] = useState(() => {
    try {
      const saved = localStorage.getItem('ishlah_juz2_progress_v6');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem('ishlah_juz2_students_v6');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // --------------------------------------------------------------------------
  // STATE MODE SIMULASI / TUTORIAL SEMENTARA (SANDBOX MEMORI — TIDAK DISIMPAN)
  // --------------------------------------------------------------------------
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [demoRole, setDemoRole] = useState('admin'); // 'admin' | 'guru'
  const [demoInstName, setDemoInstName] = useState('SDIT Al-Ishlah (Mode Simulasi)');
  const [demoInstSub, setDemoInstSub] = useState('Tutorial & Uji Coba Fitur');
  const [demoTeachers, setDemoTeachers] = useState(SANDBOX_TEACHERS);
  const [demoStudents, setDemoStudents] = useState(SANDBOX_STUDENTS);
  const [demoProgress, setDemoProgress] = useState(SANDBOX_PROGRESS);

  // --------------------------------------------------------------------------
  // STATE NAVIGASI & FORMULIR
  // --------------------------------------------------------------------------
  const [activeClass, setActiveClass] = useState(() => {
    return localStorage.getItem('ishlah_juz2_class_v6') || 'Kelas 3A';
  });

  // Cek apakah sudah ada Admin ASLI terdaftar di sistem
  const hasAdmin = useMemo(() => {
    return teachers.some((t) => t.role === 'admin' && t.status === 'approved');
  }, [teachers]);

  const [authTab, setAuthTab] = useState(() => (hasAdmin ? 'login' : 'register'));
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginClass, setLoginClass] = useState('Kelas 3A');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  // Form Pendaftaran
  const [regModeChoice, setRegModeChoice] = useState('lembaga');
  const [regInstName, setRegInstName] = useState('');
  const [regName, setRegName] = useState('');
  const [regCode, setRegCode] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regClass, setRegClass] = useState('Kelas 3A');

  const [activeStep, setActiveStep] = useState('silabus');
  const [selectedUnitId, setSelectedUnitId] = useState(1);
  const [kelasFilter, setKelasFilter] = useState('Semua');

  const [pdfUrl, setPdfUrl] = useState(() => {
    return localStorage.getItem('ishlah_juz2_pdf_url_v6') || DEFAULT_PDF_JUZ_2_PREVIEW;
  });
  const [pdfInput, setPdfInput] = useState(pdfUrl);

  const [newStudentName, setNewStudentName] = useState('');
  const [searchStudent, setSearchStudent] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  // Modal Panel Admin
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [modalNewName, setModalNewName] = useState('');
  const [modalNewCode, setModalNewCode] = useState('');
  const [modalNewEmail, setModalNewEmail] = useState('');
  const [modalNewPass, setModalNewPass] = useState('123');
  const [modalNewClass, setModalNewClass] = useState('Kelas 3A');
  const [modalNewRole, setModalNewRole] = useState('guru');
  const fileImportRef = useRef(null);

  const [secondsLeft, setSecondsLeft] = useState(70 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [projectorMode, setProjectorMode] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // --------------------------------------------------------------------------
  // RESOLVER DATA AKTIF (MEMILIH DATA SANDBOX JIKA DEMO, DATA ASLI JIKA LOGIN)
  // --------------------------------------------------------------------------
  const activeUser = useMemo(() => {
    if (isDemoMode) {
      return demoRole === 'admin' ? SANDBOX_TEACHERS[0] : SANDBOX_TEACHERS[1];
    }
    return currentUser;
  }, [isDemoMode, demoRole, currentUser]);

  const activeInstName = isDemoMode ? demoInstName : institutionName;
  const activeInstSub = isDemoMode ? demoInstSub : institutionSubtitle;
  const activeTeachers = isDemoMode ? demoTeachers : teachers;
  const activeStudents = isDemoMode ? demoStudents : students;
  const activeProgress = isDemoMode ? demoProgress : unitProgress;

  const isAdmin = useMemo(() => {
    if (!activeUser) return false;
    return activeUser.role === 'admin';
  }, [activeUser]);

  const pendingTeachers = useMemo(() => {
    return activeTeachers.filter((t) => t.status === 'pending');
  }, [activeTeachers]);

  // Sinkronisasi LocalStorage HANYA untuk data asli (bukan Mode Demo)
  useEffect(() => {
    localStorage.setItem('ishlah_juz2_mode_v6', usageMode);
  }, [usageMode]);

  useEffect(() => {
    localStorage.setItem('ishlah_juz2_institution_v6', institutionName);
  }, [institutionName]);

  useEffect(() => {
    localStorage.setItem('ishlah_juz2_inst_sub_v6', institutionSubtitle);
  }, [institutionSubtitle]);

  useEffect(() => {
    localStorage.setItem('ishlah_juz2_teachers_v6', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('ishlah_juz2_user_v6', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('ishlah_juz2_user_v6');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('ishlah_juz2_class_v6', activeClass);
  }, [activeClass]);

  useEffect(() => {
    localStorage.setItem('ishlah_juz2_progress_v6', JSON.stringify(unitProgress));
  }, [unitProgress]);

  useEffect(() => {
    localStorage.setItem('ishlah_juz2_students_v6', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    if (!isTimerRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  const todayFormatted = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(new Date());
    } catch {
      return 'Selasa, 1 Desember 2026';
    }
  }, []);

  const shortDate = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }).format(new Date());
    } catch {
      return '01 Des 2026';
    }
  }, []);

  const currentUnit = useMemo(() => {
    return (
      KURIKULUM_ISHLAH_JUZ_2.find((u) => u.id === selectedUnitId) ||
      KURIKULUM_ISHLAH_JUZ_2[0]
    );
  }, [selectedUnitId]);

  const syncDefaultUnitByClass = (targetClass) => {
    if (targetClass.startsWith('Kelas 3')) {
      setSelectedUnitId(1);
      setKelasFilter('Kelas 3 SD');
    } else if (targetClass.startsWith('Kelas 4')) {
      setSelectedUnitId(13);
      setKelasFilter('Kelas 4 SD');
    } else if (targetClass.startsWith('Kelas 5')) {
      setSelectedUnitId(27);
      setKelasFilter('Kelas 5 SD');
    } else if (targetClass.startsWith('Kelas 6')) {
      setSelectedUnitId(40);
      setKelasFilter('Kelas 6 SD');
    }
  };

  // Masuk ke Mode Simulasi / Tutorial (Tanpa Mengubah Data Asli & Tanpa Mendaftar Admin)
  const handleStartDemoTutorial = () => {
    setDemoRole('admin');
    setDemoInstName('SDIT Al-Ishlah (Mode Simulasi)');
    setDemoInstSub('Tutorial & Uji Coba Fitur');
    setDemoTeachers(SANDBOX_TEACHERS);
    setDemoStudents(SANDBOX_STUDENTS);
    setDemoProgress(SANDBOX_PROGRESS);
    setActiveClass('Kelas 3A');
    syncDefaultUnitByClass('Kelas 3A');
    setActiveStep('silabus');
    setIsDemoMode(true);
    showToast(
      'Mode Simulasi aktif! Anda bebas mencoba semua fitur tanpa mendaftar sebagai Admin.'
    );
  };

  // Keluar dari Mode Simulasi & Arahkan ke Pendaftaran Admin Utama (jika belum ada Admin)
  const handleExitDemoToRegister = () => {
    setIsDemoMode(false);
    setIsTimerRunning(false);
    setShowAdminModal(false);
    setAuthError('');
    if (!hasAdmin) {
      setAuthTab('register');
      setAuthSuccess(
        'Simulasi selesai. Silakan daftarkan diri Anda sebagai Admin Utama untuk mulai menggunakan aplikasi secara resmi.'
      );
    } else {
      setAuthTab('login');
    }
  };

  // Handler Login Asli
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    const found = teachers.find(
      (t) =>
        t.email.toLowerCase() === loginEmail.trim().toLowerCase() &&
        t.password === loginPassword
    );
    if (!found) {
      setAuthError('Email atau kata sandi tidak cocok. Silakan periksa kembali.');
      return;
    }
    if (found.status === 'pending') {
      setAuthError(
        `Akun atas nama ${found.name} masih MENUNGGU PERSETUJUAN (ACC) Admin. Silakan hubungi Admin Utama.`
      );
      return;
    }
    setIsDemoMode(false);
    setCurrentUser(found);
    setActiveClass(loginClass);
    syncDefaultUnitByClass(loginClass);
    showToast(
      `Ahlan wa Sahlan, ${found.name} (${
        found.role === 'admin' ? 'Admin — Akses Penuh' : 'Guru — Mengajar'
      })`
    );
  };

  // Handler Pendaftaran Asli:
  // - Jika BELUM ada Admin (!hasAdmin): Pendaftar pertama otomatis menjadi ADMIN UTAMA.
  // - Jika SUDAH ada Admin (hasAdmin): Pendaftar hanya bisa menjadi GURU (status pending).
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!regName.trim() || !regEmail.trim() || !regPassword.trim()) {
      setAuthError('Harap lengkapi Nama Lengkap, Email, dan Kata Sandi.');
      return;
    }

    const exists = teachers.some(
      (t) => t.email.toLowerCase() === regEmail.trim().toLowerCase()
    );
    if (exists) {
      setAuthError('Email tersebut sudah terdaftar. Silakan masuk melalui tab Masuk Akun.');
      return;
    }

    if (!hasAdmin) {
      const finalInstName =
        regInstName.trim() ||
        (regModeChoice === 'perorangan'
          ? `Majelis Al-Qur'an ${regName.trim()}`
          : 'Lembaga Tahfidz Al-Ishlah');
      const finalSub =
        regModeChoice === 'perorangan'
          ? 'Bimbingan Perorangan / Privat'
          : 'Jenjang SD Fase B & C';

      const primaryAdmin = {
        id: `g-admin-${Date.now()}`,
        name: regName.trim(),
        code: regCode.trim().toUpperCase() || 'ADM-001',
        email: regEmail.trim(),
        password: regPassword,
        defaultClass: regClass,
        role: 'admin',
        isPrimaryAdmin: true,
        status: 'approved'
      };

      setIsDemoMode(false);
      setUsageMode(regModeChoice);
      setInstitutionName(finalInstName);
      setInstitutionSubtitle(finalSub);
      setTeachers([primaryAdmin]);
      setCurrentUser(primaryAdmin);
      setActiveClass(regClass);
      syncDefaultUnitByClass(regClass);
      showToast(
        `Selamat! ${primaryAdmin.name} terdaftar sebagai Admin Utama. Pendaftaran Admin baru kini otomatis terkunci.`
      );
    } else {
      const newGuruPending = {
        id: `g-${Date.now()}`,
        name: regName.trim(),
        code: regCode.trim().toUpperCase() || `MLM-00${teachers.length + 1}`,
        email: regEmail.trim(),
        password: regPassword,
        defaultClass: regClass,
        role: 'guru',
        isPrimaryAdmin: false,
        status: 'pending'
      };

      setTeachers((prev) => [...prev, newGuruPending]);
      setRegName('');
      setRegCode('');
      setRegEmail('');
      setRegPassword('');
      setAuthTab('login');
      setLoginEmail(newGuruPending.email);
      setAuthSuccess(
        `Pendaftaran Guru atas nama ${newGuruPending.name} berhasil dikirim! Akun Anda menunggu persetujuan (ACC) dari Admin Utama sebelum dapat digunakan masuk.`
      );
    }
  };

  // Aksi Panel Admin (Mendukung Mode Asli maupun Mode Simulasi)
  const handleAdminAddAccount = (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    if (!modalNewName.trim() || !modalNewEmail.trim()) return;
    const exists = activeTeachers.some(
      (t) => t.email.toLowerCase() === modalNewEmail.trim().toLowerCase()
    );
    if (exists) {
      showToast('Email tersebut sudah terdaftar.');
      return;
    }
    const createdAcc = {
      id: `g-${Date.now()}`,
      name: modalNewName.trim(),
      code:
        modalNewCode.trim().toUpperCase() ||
        (modalNewRole === 'admin'
          ? `ADM-00${activeTeachers.length + 1}`
          : `MLM-00${activeTeachers.length + 1}`),
      email: modalNewEmail.trim(),
      password: modalNewPass.trim() || '123',
      defaultClass: modalNewClass,
      role: modalNewRole,
      isPrimaryAdmin: false,
      status: 'approved'
    };

    if (isDemoMode) {
      setDemoTeachers((prev) => [...prev, createdAcc]);
    } else {
      setTeachers((prev) => [...prev, createdAcc]);
    }

    setModalNewName('');
    setModalNewCode('');
    setModalNewEmail('');
    setModalNewPass('123');
    setModalNewRole('guru');
    showToast(
      `${createdAcc.name} ditambahkan sebagai ${
        createdAcc.role === 'admin' ? 'Admin (Akses Penuh)' : 'Guru Terdaftar'
      }${isDemoMode ? ' (Simulasi)' : ''}.`
    );
  };

  const handleApproveTeacher = (teacherId, teacherName) => {
    if (!isAdmin) return;
    const updater = (prev) =>
      prev.map((t) => (t.id === teacherId ? { ...t, status: 'approved' } : t));
    if (isDemoMode) setDemoTeachers(updater);
    else setTeachers(updater);
    showToast(`Pendaftaran ${teacherName} DISETUJUI (status: Guru).`);
  };

  const handleToggleRole = (targetTeacher) => {
    if (!isAdmin) return;
    if (targetTeacher.isPrimaryAdmin) {
      showToast('Admin Utama pertama tidak dapat diturunkan hak aksesnya.');
      return;
    }
    const nextRole = targetTeacher.role === 'admin' ? 'guru' : 'admin';
    const confirmMsg =
      nextRole === 'admin'
        ? `Angkat "${targetTeacher.name}" menjadi ADMIN (mendapatkan akses penuh mengelola guru & siswa)?`
        : `Turunkan "${targetTeacher.name}" menjadi GURU BIASA (hanya akses mengajar)?`;
    if (window.confirm(confirmMsg)) {
      const updater = (prev) =>
        prev.map((t) =>
          t.id === targetTeacher.id ? { ...t, role: nextRole } : t
        );
      if (isDemoMode) setDemoTeachers(updater);
      else setTeachers(updater);
      showToast(
        `Peran ${targetTeacher.name} diubah menjadi ${
          nextRole === 'admin' ? 'Admin' : 'Guru'
        }.`
      );
    }
  };

  const handleRejectOrDeleteTeacher = (targetTeacher, isPending = false) => {
    if (!isAdmin) return;
    if (targetTeacher.isPrimaryAdmin) {
      showToast('Admin Utama pertama tidak dapat dihapus.');
      return;
    }
    if (activeUser && targetTeacher.id === activeUser.id) {
      showToast('Tidak dapat menghapus akun yang sedang aktif.');
      return;
    }
    const msg = isPending
      ? `Tolak permohonan pendaftaran "${targetTeacher.name}"?`
      : `Hapus akun "${targetTeacher.name}" dari sistem?`;
    if (window.confirm(msg)) {
      const updater = (prev) => prev.filter((t) => t.id !== targetTeacher.id);
      if (isDemoMode) setDemoTeachers(updater);
      else setTeachers(updater);
      showToast(
        isPending
          ? `Permohonan ${targetTeacher.name} ditolak.`
          : `Akun ${targetTeacher.name} telah dihapus.`
      );
    }
  };

  const handleStatusChange = (unitId, newStatus) => {
    const updater = (prev) => ({
      ...prev,
      [activeClass]: {
        ...(prev[activeClass] || {}),
        [unitId]: {
          status: newStatus,
          updatedBy: activeUser.name,
          updatedAt: shortDate
        }
      }
    }));
    if (isDemoMode) setDemoProgress(updater);
    else setUnitProgress(updater);
    showToast(`Status Materi ${unitId} (${activeClass}) diubah menjadi "${newStatus}"`);
  };

  const handleSavePdfUrl = (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    let cleanUrl = pdfInput.trim();
    if (cleanUrl.includes('/view')) {
      cleanUrl = cleanUrl.replace('/view', '/preview');
    }
    setPdfUrl(cleanUrl);
    setPdfInput(cleanUrl);
    if (!isDemoMode) {
      localStorage.setItem('ishlah_juz2_pdf_url_v6', cleanUrl);
    }
    showToast(
      `Tautan Modul PDF Juz 2 berhasil dimuat${isDemoMode ? ' (Simulasi)' : ' dan disimpan'}!`
    );
  };

  const classStats = useMemo(() => {
    const gradeTarget = activeClass.startsWith('Kelas 3')
      ? 'Kelas 3 SD'
      : activeClass.startsWith('Kelas 4')
      ? 'Kelas 4 SD'
      : activeClass.startsWith('Kelas 5')
      ? 'Kelas 5 SD'
      : 'Kelas 6 SD';

    const relevantUnits = KURIKULUM_ISHLAH_JUZ_2.filter((u) => u.kelas === gradeTarget);
    const classMap = activeProgress[activeClass] || {};
    let tuntas = 0;
    let berjalan = 0;
    relevantUnits.forEach((u) => {
      const st = classMap[u.id]?.status || 'Belum Mulai';
      if (st === 'Tuntas') tuntas += 1;
      if (st === 'Sedang Berjalan') berjalan += 1;
    });
    const percent = relevantUnits.length
      ? Math.round((tuntas / relevantUnits.length) * 100)
      : 0;
    return { tuntas, berjalan, total: relevantUnits.length, percent, gradeTarget };
  }, [activeProgress, activeClass]);

  const filteredUnits = useMemo(() => {
    if (kelasFilter === 'Semua') return KURIKULUM_ISHLAH_JUZ_2;
    return KURIKULUM_ISHLAH_JUZ_2.filter((u) => u.kelas === kelasFilter);
  }, [kelasFilter]);

  const classStudents = useMemo(() => {
    return activeStudents
      .filter((s) => s.kelas === activeClass)
      .filter((s) => s.nama.toLowerCase().includes(searchStudent.toLowerCase()));
  }, [activeStudents, activeClass, searchStudent]);

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    if (!newStudentName.trim()) return;
    const defaultHal = activeClass.startsWith('Kelas 3')
      ? 1
      : activeClass.startsWith('Kelas 4')
      ? 13
      : activeClass.startsWith('Kelas 5')
      ? 27
      : 40;
    const newStudent = {
      id: `s-${Date.now()}`,
      nama: newStudentName.trim(),
      kelas: activeClass,
      halaman: defaultHal,
      status: 'Lancar / Naik',
      catatan: "Mulai bimbingan bersama Mu'allim",
      penyimak: activeUser.name,
      tanggal: shortDate
    };
    if (isDemoMode) setDemoStudents((prev) => [newStudent, ...prev]);
    else setStudents((prev) => [newStudent, ...prev]);
    setNewStudentName('');
    showToast(`Siswa "${newStudent.nama}" ditambahkan ke ${activeClass}`);
  };

  const handleDeleteStudent = (studentId, studentName) => {
    if (!isAdmin) return;
    if (window.confirm(`Hapus siswa "${studentName}" dari daftar ${activeClass}?`)) {
      const updater = (prev) => prev.filter((s) => s.id !== studentId);
      if (isDemoMode) setDemoStudents(updater);
      else setStudents(updater);
      showToast(`Siswa "${studentName}" telah dihapus.`);
    }
  };

  const handleUpdateStudent = (studentId, field, value) => {
    const updater = (prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        return {
          ...s,
          [field]: value,
          penyimak: activeUser.name,
          tanggal: shortDate
        };
      });
    if (isDemoMode) setDemoStudents(updater);
    else setStudents(updater);
  };

  const handleCopyWA = (student) => {
    const textWA = `*LAPORAN TALAQQI AL-QUR'AN (${activeInstName.toUpperCase()} — JUZ 2)*\nAssalamu'alaikum Wr. Wb. Ayah/Bunda dari ananda *${student.nama}* (${student.kelas}).\n\nBerikut catatan capaian belajar mengaji hari ini (${student.tanggal}):\n• *Capaian Buku:* Juz 2 Halaman ${student.halaman}\n• *Hasil Simakan:* ${student.status}\n• *Catatan Mu'allim:* ${student.catatan || 'Alhamdulillah lancar, pertahankan ketepatan tajwid dan kelantangan suara.'}\n• *Guru Penyimak:* ${student.penyimak}\n\nMohon pendampingan muroja'ah di rumah selama 10 menit agar bacaan semakin fasih. Jazakumullahu Khairan.`;

    try {
      navigator.clipboard.writeText(textWA);
      setCopiedId(student.id);
      showToast(`Laporan WA ananda ${student.nama} berhasil disalin!`);
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      showToast('Gagal menyalin otomatis. Silakan ulangi.');
    }
  };

  const handleExportBackup = () => {
    const payload = {
      app: 'Portal Metode Al-Ishlah Juz 2',
      exportedAt: new Date().toISOString(),
      usageMode,
      institutionName: activeInstName,
      institutionSubtitle: activeInstSub,
      pdfUrl,
      teachers: activeTeachers,
      students: activeStudents,
      unitProgress: activeProgress
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-ishlah-juz2-${activeInstName.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('File cadangan data (.json) berhasil diunduh!');
  };

  const handleImportBackup = (e) => {
    if (isDemoMode) {
      showToast('Impor data hanya berlaku pada akun Admin resmi (di luar Mode Simulasi).');
      e.target.value = '';
      return;
    }
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (data.usageMode) setUsageMode(data.usageMode);
        if (data.institutionName) setInstitutionName(data.institutionName);
        if (data.institutionSubtitle) setInstitutionSubtitle(data.institutionSubtitle);
        if (data.pdfUrl) {
          setPdfUrl(data.pdfUrl);
          setPdfInput(data.pdfUrl);
          localStorage.setItem('ishlah_juz2_pdf_url_v6', data.pdfUrl);
        }
        if (Array.isArray(data.teachers) && data.teachers.length > 0) {
          setTeachers(data.teachers);
        }
        if (Array.isArray(data.students)) {
          setStudents(data.students);
        }
        if (data.unitProgress && typeof data.unitProgress === 'object') {
          setUnitProgress(data.unitProgress);
        }
        showToast('Data berhasil dipulihkan dari file JSON!');
      } catch {
        showToast('Format file JSON tidak valid.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleFactoryReset = () => {
    if (isDemoMode) {
      handleStartDemoTutorial();
      showToast('Data simulasi dikembalikan ke awal.');
      return;
    }
    if (
      window.confirm(
        'Reset sistem ke kondisi awal pabrik (menghapus seluruh akun Admin, Guru, dan Siswa sehingga pendaftaran Admin Pertama dibuka kembali)?'
      )
    ) {
      setTeachers([]);
      setStudents([]);
      setUnitProgress({});
      setCurrentUser(null);
      setAuthTab('register');
      setShowAdminModal(false);
    }
  };

  const formatTimer = (totalSec) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const activeTimerPhase = useMemo(() => {
    const elapsedMin = Math.floor((70 * 60 - secondsLeft) / 60);
    if (elapsedMin < 10)
      return {
        label: "Tahap 1: Pembukaan & Muroja'ah (Menit 0–10)",
        color: 'text-[#4A0E17] bg-[#F3E9DA]'
      };
    if (elapsedMin < 25)
      return {
        label: 'Tahap 2: Klasikal Suara Keras / Tahqiq (Menit 10–25)',
        color: 'text-[#FFFDF9] bg-[#5E1420]'
      };
    if (elapsedMin < 60)
      return {
        label: 'Tahap 3: Talaqqi Privat Satu per Satu (Menit 25–60)',
        color: 'text-[#3D0B13] bg-[#E8D8C2]'
      };
    return {
      label: 'Tahap 4: Evaluasi & Penutup (Menit 60–70)',
      color: 'text-[#4A0E17] bg-[#EFE3D0]'
    };
  }, [secondsLeft]);

  // ==========================================================================
  // TAMPILAN 1: HALAMAN LOGIN, PENDAFTARAN & TOMBOL SIMULASI TUTORIAL
  // ==========================================================================
  if (!activeUser) {
    const primaryAdminInfo = teachers.find((t) => t.role === 'admin' && t.status === 'approved');

    return (
      <div
        className="min-h-screen bg-gradient-to-br from-[#3A0A11] via-[#56111C] to-[#4A0E17] flex flex-col justify-between p-4 sm:p-6 lg:p-10"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {/* Header Atas */}
        <div className="max-w-6xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-white/90">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#F7EFE2] text-[#4A0E17] flex items-center justify-center shadow-lg font-extrabold text-xl border border-[#D4AF7A]/50">
              اِ
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-[#E6CFA8] font-bold block">
                {institutionName} • {institutionSubtitle}
              </span>
              <h1 className="text-lg sm:text-xl font-extrabold text-[#FFFDF9] tracking-tight">
                Portal Mengajar Metode Al-Ishlah
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-full border border-white/15 text-[#F7EFE2]">
            {hasAdmin ? (
              <>
                <Lock className="w-4 h-4 text-[#F3D8A8]" />
                <span>Admin Utama Terdaftar • Pendaftaran Admin Terkunci</span>
              </>
            ) : (
              <>
                <KeyRound className="w-4 h-4 text-[#F3D8A8]" />
                <span>Instalasi Baru • Belum Ada Admin Terdaftar</span>
              </>
            )}
          </div>
        </div>

        {/* Konten Utama 2 Kolom */}
        <div className="max-w-6xl w-full mx-auto my-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Kolom Kiri: Info & Tombol Coba Simulasi / Tutorial */}
          <div className="lg:col-span-6 text-[#FFFDF9] space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F7EFE2]/15 border border-[#E6CFA8]/35 text-[#F3D8A8] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Kurikulum Al-Qur'an SD Kelas 3, 4, 5 & 6 (Juz 2)</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              Kendali Mengajar Terpadu untuk{' '}
              <span className="text-[#F3D8A8]">Lembaga & Perorangan</span>
            </h2>

            <p className="text-[#EADBC8] text-sm sm:text-base leading-relaxed">
              Baru pertama kali membuka aplikasi ini? Silakan coba{' '}
              <strong className="text-[#FFFDF9]">Mode Simulasi / Tutorial</strong> terlebih
              dahulu tanpa mendaftar. Jika sudah cocok, Anda dapat mendaftarkan diri sebagai{' '}
              <strong className="text-[#FFFDF9]">Admin Utama</strong>.
            </p>

            {/* Kartu Uji Coba / Simulasi Tutorial (Aman & Tidak Mengunci Admin) */}
            <div className="bg-white/10 backdrop-blur-md border border-[#F3D8A8]/40 rounded-2xl p-5 space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#F3D8A8]">
                <Eye className="w-4 h-4" />
                <span>Ingin Melihat-lihat & Mencoba Fitur Lebih Dulu?</span>
              </div>
              <p className="text-xs text-[#EADBC8] leading-relaxed">
                Gunakan tombol di bawah untuk langsung masuk ke ruang tutorial dengan data contoh.
                Mode ini <strong className="text-[#FFFDF9]">tidak mendaftarkan Admin</strong>{' '}
                sehingga hak pendaftaran Admin Utama tetap aman milik Anda.
              </p>
              <button
                type="button"
                onClick={handleStartDemoTutorial}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F7EFE2] hover:bg-[#EFE3D0] text-[#4A0E17] font-extrabold text-xs sm:text-sm shadow-lg transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Coba Simulasi / Tutorial Aplikasi (Gratis Tanpa Daftar)</span>
              </button>
            </div>

            {/* Status Kepemilikan Portal Saat Ini */}
            {hasAdmin && (
              <div className="bg-black/25 border border-white/15 rounded-2xl p-4 text-xs text-[#EADBC8] space-y-1">
                <div className="font-bold text-[#F3D8A8]">
                  Status Portal Resmi: Admin Utama Sudah Aktif
                </div>
                <p>
                  • <strong className="text-[#FFFDF9]">Admin Utama:</strong>{' '}
                  {primaryAdminInfo?.name}
                </p>
                <p>
                  • Pendaftaran Admin baru dari halaman depan sudah dikunci. Calon guru baru dapat
                  mendaftar lewat tab <em>Daftar Guru Baru</em> untuk disetujui Admin.
                </p>
              </div>
            )}
          </div>

          {/* Kolom Kanan: Kartu Masuk & Daftar */}
          <div className="lg:col-span-6">
            <div className="bg-[#FFFDF9] rounded-3xl shadow-2xl overflow-hidden border border-[#E5D5BE]">
              <div className="grid grid-cols-2 bg-[#F3E9DA] p-1.5 m-4 rounded-2xl">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('login');
                    setAuthError('');
                  }}
                  className={`flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-xl transition-all cursor-pointer ${
                    authTab === 'login'
                      ? 'bg-[#5E1420] text-[#FFFDF9] shadow-md'
                      : 'text-[#5C232C] hover:text-[#3A0A11]'
                  }`}
                >
                  <LogIn className="w-4 h-4" />
                  <span>Masuk Akun</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('register');
                    setAuthError('');
                    setAuthSuccess('');
                  }}
                  className={`flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-xl transition-all cursor-pointer ${
                    authTab === 'register'
                      ? 'bg-[#5E1420] text-[#FFFDF9] shadow-md'
                      : 'text-[#5C232C] hover:text-[#3A0A11]'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{!hasAdmin ? 'Daftar Admin Utama' : 'Daftar Guru Baru'}</span>
                </button>
              </div>

              {authError && (
                <div className="mx-6 mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              {authSuccess && (
                <div className="mx-6 mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{authSuccess}</span>
                </div>
              )}

              {authTab === 'login' ? (
                <form onSubmit={handleLoginSubmit} className="px-6 pb-7 pt-2 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#3D0B13] mb-1.5">
                      Email Admin / Guru
                    </label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="Masukkan email terdaftar"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D8C3A5] bg-white text-sm text-[#3D0B13] focus:outline-none focus:ring-2 focus:ring-[#5E1420]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3D0B13] mb-1.5">
                      Kata Sandi
                    </label>
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Masukkan kata sandi"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D8C3A5] bg-white text-sm text-[#3D0B13] focus:outline-none focus:ring-2 focus:ring-[#5E1420]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3D0B13] mb-1.5">
                      Pilih Kelas yang Akan Diajar Hari Ini
                    </label>
                    <select
                      value={loginClass}
                      onChange={(e) => setLoginClass(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D8C3A5] text-sm font-semibold text-[#4A0E17] bg-[#FBF7F0] focus:outline-none focus:ring-2 focus:ring-[#5E1420]"
                    >
                      {DAFTAR_KELAS.map((k) => {
                        const info = k.startsWith('Kelas 3')
                          ? 'SD Fase B (Juz 2 • Hal. 1–12)'
                          : k.startsWith('Kelas 4')
                          ? 'SD Fase B (Juz 2 • Hal. 13–26)'
                          : k.startsWith('Kelas 5')
                          ? 'SD Fase C (Juz 2 • Hal. 27–39)'
                          : 'SD Fase C (Juz 2 • Hal. 40–48)';
                        return (
                          <option key={k} value={k}>
                            {k} — {info}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#5E1420] to-[#4A0E17] hover:from-[#4A0E17] hover:to-[#3A0A11] text-[#FFFDF9] font-bold text-sm shadow-lg shadow-[#4A0E17]/25 transition-all cursor-pointer mt-2"
                  >
                    Masuk ke Ruang Mengajar
                  </button>
                </form>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="px-6 pb-7 pt-2 space-y-3.5">
                  {!hasAdmin ? (
                    <div className="space-y-2.5">
                      <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs font-semibold flex items-center gap-2">
                        <KeyRound className="w-4 h-4 text-amber-700 shrink-0" />
                        <span>
                          Pendaftar pertama otomatis menjadi <strong>Admin Utama</strong> (pemegang
                          kendali penuh).
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setRegModeChoice('lembaga')}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                            regModeChoice === 'lembaga'
                              ? 'bg-[#5E1420] text-[#FFFDF9] border-[#5E1420]'
                              : 'bg-[#FBF7F0] text-[#3D0B13] border-[#D8C3A5]'
                          }`}
                        >
                          <div className="font-bold text-xs">Admin Lembaga</div>
                          <div
                            className={`text-[10px] mt-0.5 ${
                              regModeChoice === 'lembaga'
                                ? 'text-[#EADBC8]'
                                : 'text-[#6B212C]'
                            }`}
                          >
                            Sekolah / TPQ dengan beberapa guru
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => setRegModeChoice('perorangan')}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                            regModeChoice === 'perorangan'
                              ? 'bg-[#5E1420] text-[#FFFDF9] border-[#5E1420]'
                              : 'bg-[#FBF7F0] text-[#3D0B13] border-[#D8C3A5]'
                          }`}
                        >
                          <div className="font-bold text-xs">Perorangan / Privat</div>
                          <div
                            className={`text-[10px] mt-0.5 ${
                              regModeChoice === 'perorangan'
                                ? 'text-[#EADBC8]'
                                : 'text-[#6B212C]'
                            }`}
                          >
                            Guru ngaji privat (Admin + Ustadz)
                          </div>
                        </button>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#3D0B13] mb-1">
                          {regModeChoice === 'lembaga'
                            ? 'Nama Sekolah / Lembaga / TPQ'
                            : 'Nama Majelis / Bimbingan Privat'}
                        </label>
                        <input
                          type="text"
                          required
                          value={regInstName}
                          onChange={(e) => setRegInstName(e.target.value)}
                          placeholder={
                            regModeChoice === 'lembaga'
                              ? 'Contoh: SDIT Al-Hikmah'
                              : 'Contoh: Majelis Ngaji Ust. Abdullah'
                          }
                          className="w-full px-3.5 py-2 rounded-xl border border-[#D8C3A5] bg-white text-sm text-[#3D0B13] focus:outline-none focus:ring-2 focus:ring-[#5E1420]"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 rounded-xl bg-[#F3E9DA] border border-[#D8C3A5] text-[#4A0E17] text-xs flex items-start gap-2">
                      <Lock className="w-4 h-4 text-[#5E1420] shrink-0 mt-0.5" />
                      <span>
                        <strong>Pendaftaran Admin Terkunci:</strong> Admin Utama sudah terdaftar.
                        Formulir ini hanya untuk pendaftaran <strong>Guru Baru</strong> (menunggu
                        persetujuan Admin).
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#3D0B13] mb-1">
                        Nama Lengkap & Gelar
                      </label>
                      <input
                        type="text"
                        required
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="Ust. Abdullah, S.Pd"
                        className="w-full px-3.5 py-2 rounded-xl border border-[#D8C3A5] bg-white text-sm text-[#3D0B13] focus:outline-none focus:ring-2 focus:ring-[#5E1420]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#3D0B13] mb-1">
                        Kode Pengajar
                      </label>
                      <input
                        type="text"
                        value={regCode}
                        onChange={(e) => setRegCode(e.target.value)}
                        placeholder={!hasAdmin ? 'ADM-001' : 'MLM-002'}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#D8C3A5] bg-white text-sm uppercase text-[#3D0B13] focus:outline-none focus:ring-2 focus:ring-[#5E1420]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#3D0B13] mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="nama@email.com"
                        className="w-full px-3.5 py-2 rounded-xl border border-[#D8C3A5] bg-white text-sm text-[#3D0B13] focus:outline-none focus:ring-2 focus:ring-[#5E1420]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#3D0B13] mb-1">
                        Kata Sandi
                      </label>
                      <input
                        type="password"
                        required
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="Buat sandi"
                        className="w-full px-3.5 py-2 rounded-xl border border-[#D8C3A5] bg-white text-sm text-[#3D0B13] focus:outline-none focus:ring-2 focus:ring-[#5E1420]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3D0B13] mb-1">
                      Kelas Ampuan Utama
                    </label>
                    <select
                      value={regClass}
                      onChange={(e) => setRegClass(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#D8C3A5] text-sm font-semibold text-[#4A0E17] bg-[#FBF7F0] focus:outline-none focus:ring-2 focus:ring-[#5E1420]"
                    >
                      {DAFTAR_KELAS.map((k) => (
                        <option key={k} value={k}>
                          {k}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#5E1420] to-[#4A0E17] hover:from-[#4A0E17] hover:to-[#3A0A11] text-[#FFFDF9] font-extrabold text-sm shadow-lg transition-all cursor-pointer mt-2"
                  >
                    {!hasAdmin
                      ? 'Daftarkan Admin Utama & Mulai Mengajar'
                      : 'Kirim Pendaftaran Guru ke Admin'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer Bawah */}
        <div className="max-w-6xl w-full mx-auto text-center text-xs text-[#EADBC8]/80">
          Metode Al-Ishlah Juz 2 • Pendalaman Tajwid, Waqof, Ghorib & Tartil Al-Qur'an SD Fase B & C (Kelas 3–6)
        </div>
      </div>
    );
  }

  // ==========================================================================
  // MODE PROYEKTOR KELAS LAYAR PENUH
  // ==========================================================================
  if (projectorMode) {
    return (
      <div
        className="fixed inset-0 z-50 bg-[#26060B] text-[#FFFDF9] flex flex-col"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#3A0A11] border-b border-[#D4AF7A]/30">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-lg bg-[#F7EFE2] text-[#4A0E17] font-extrabold text-xs sm:text-sm">
              {activeClass} • {currentUnit.kelas} ({currentUnit.halaman})
            </span>
            <div>
              <h2 className="font-bold text-sm sm:text-base text-[#FFFDF9]">
                Buku Asli Al-Ishlah Juz 2 — {currentUnit.judul}
              </h2>
              <p className="text-[11px] text-[#EADBC8]">
                Mu'allim: {activeUser.name} • Gulir PDF ke{' '}
                <strong className="text-[#F3D8A8]">{currentUnit.halaman}</strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setProjectorMode(false)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFFDF9] hover:bg-[#F3E9DA] text-[#4A0E17] font-bold text-xs sm:text-sm transition-all cursor-pointer"
          >
            <Minimize2 className="w-4 h-4" />
            <span>Keluar Layar Penuh</span>
          </button>
        </div>

        <div className="flex-1 w-full bg-[#1E0408] p-2 sm:p-3">
          <iframe
            src={pdfUrl}
            className="w-full h-full rounded-xl bg-white"
            allow="autoplay"
            title="Proyektor Buku Asli Al-Ishlah Juz 2"
          />
        </div>
      </div>
    );
  }

  // ==========================================================================
  // TAMPILAN UTAMA PORTAL MENGAJAR (BAIK MODE SIMULASI MAUPUN AKUN RESMI)
  // ==========================================================================
  return (
    <div
      className="min-h-screen bg-[#F7EFE2] text-[#3D0B13] flex flex-col"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          .print-container { box-shadow: none !important; border: none !important; padding: 0 !important; }
        }
      `}</style>

      {toastMsg && (
        <div className="no-print fixed bottom-5 right-5 z-50 bg-[#4A0E17] text-[#FFFDF9] px-4 py-3 rounded-2xl shadow-xl border border-[#D4AF7A]/50 flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
          <CheckCircle2 className="w-4 h-4 text-[#F3D8A8] shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* ==================================================================== */}
      {/* BILAH KHUSUS MODE SIMULASI / TUTORIAL (MUNCUL SAAT UJI COBA)          */}
      {/* ==================================================================== */}
      {isDemoMode && (
        <div className="no-print bg-amber-400 text-amber-950 px-4 sm:px-6 py-2.5 border-b border-amber-500">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5 text-xs">
            <div className="flex items-center gap-2 font-bold">
              <Eye className="w-4 h-4 shrink-0" />
              <span>
                MODE SIMULASI / TUTORIAL — Data ini hanya contoh sementara & tidak mengunci
                pendaftaran Admin.
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Sakelar Uji Peran Admin vs Guru */}
              <div className="flex items-center bg-amber-950/15 p-0.5 rounded-lg border border-amber-950/20">
                <button
                  type="button"
                  onClick={() => {
                    setDemoRole('admin');
                    showToast('Beralih ke Simulasi Tampilan ADMIN (Akses Penuh)');
                  }}
                  className={`px-2.5 py-1 rounded-md font-extrabold text-[11px] cursor-pointer transition-all ${
                    demoRole === 'admin'
                      ? 'bg-[#4A0E17] text-[#FFFDF9]'
                      : 'text-amber-950 hover:bg-amber-950/10'
                  }`}
                >
                  Simulasi: Admin
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDemoRole('guru');
                    setShowAdminModal(false);
                    showToast('Beralih ke Simulasi Tampilan GURU (Fokus Mengajar)');
                  }}
                  className={`px-2.5 py-1 rounded-md font-extrabold text-[11px] cursor-pointer transition-all ${
                    demoRole === 'guru'
                      ? 'bg-[#4A0E17] text-[#FFFDF9]'
                      : 'text-amber-950 hover:bg-amber-950/10'
                  }`}
                >
                  Simulasi: Guru
                </button>
              </div>

              <button
                type="button"
                onClick={handleExitDemoToRegister}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#4A0E17] hover:bg-[#3A0A11] text-[#FFFDF9] font-extrabold text-[11px] shadow-xs cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>
                  {!hasAdmin
                    ? 'Selesai Demo & Daftar Admin Utama'
                    : 'Keluar Mode Simulasi'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL PANEL ADMIN (HANYA DAPAT DIBUKA OLEH ADMIN)                    */}
      {/* ==================================================================== */}
      {showAdminModal && isAdmin && (
        <div className="no-print fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FFFDF9] text-[#3D0B13] w-full max-w-3xl rounded-3xl shadow-2xl border border-[#E5D5BE] overflow-hidden my-8">
            <div className="bg-[#4A0E17] text-[#FFFDF9] px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Settings className="w-5 h-5 text-[#F3D8A8]" />
                <div>
                  <h2 className="font-extrabold text-base">
                    Panel Kendali Penuh Admin {isDemoMode ? '(Simulasi)' : ''}
                  </h2>
                  <p className="text-[11px] text-[#EADBC8]">
                    Hanya Admin yang dapat menerima guru, menambah Admin baru, dan mengelola data lembaga.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAdminModal(false)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#FFFDF9] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              {/* 1. Identitas Lembaga / Perorangan */}
              <div className="bg-[#FBF7F0] border border-[#E5D5BE] rounded-2xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5E1420]">
                    <Building2 className="w-4 h-4" />
                    <span>1. Identitas Lembaga / Majelis Privat</span>
                  </div>

                  <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#D8C3A5] text-[11px]">
                    <button
                      type="button"
                      onClick={() => setUsageMode('lembaga')}
                      className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                        usageMode === 'lembaga'
                          ? 'bg-[#5E1420] text-[#FFFDF9]'
                          : 'text-[#4A0E17]'
                      }`}
                    >
                      Lembaga
                    </button>
                    <button
                      type="button"
                      onClick={() => setUsageMode('perorangan')}
                      className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                        usageMode === 'perorangan'
                          ? 'bg-[#5E1420] text-[#FFFDF9]'
                          : 'text-[#4A0E17]'
                      }`}
                    >
                      Perorangan
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#3D0B13] mb-1">
                      Nama Sekolah / TPQ / Majelis Privat
                    </label>
                    <input
                      type="text"
                      value={activeInstName}
                      onChange={(e) =>
                        isDemoMode
                          ? setDemoInstName(e.target.value)
                          : setInstitutionName(e.target.value)
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-[#D8C3A5] bg-white text-xs sm:text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#3D0B13] mb-1">
                      Keterangan Jenjang / Wilayah
                    </label>
                    <input
                      type="text"
                      value={activeInstSub}
                      onChange={(e) =>
                        isDemoMode
                          ? setDemoInstSub(e.target.value)
                          : setInstitutionSubtitle(e.target.value)
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-[#D8C3A5] bg-white text-xs sm:text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Permohonan Guru Baru (Menunggu Persetujuan Admin) */}
              {pendingTeachers.length > 0 && (
                <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-900">
                    <AlertCircle className="w-4 h-4" />
                    <span>
                      Permohonan Guru Baru Menunggu Persetujuan ({pendingTeachers.length})
                    </span>
                  </div>
                  <div className="divide-y divide-amber-200 bg-white rounded-xl border border-amber-200">
                    {pendingTeachers.map((pt) => (
                      <div
                        key={pt.id}
                        className="p-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                      >
                        <div>
                          <div className="font-bold text-[#3D0B13]">{pt.name}</div>
                          <div className="text-[11px] text-[#6B212C]">
                            {pt.email} • Kode: {pt.code} • Kelas: {pt.defaultClass}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleApproveTeacher(pt.id, pt.name)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer"
                          >
                            <UserCheck className="w-3.5 h-3.5" />
                            <span>Terima (ACC)</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRejectOrDeleteTeacher(pt, true)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold text-xs cursor-pointer"
                          >
                            <UserX className="w-3.5 h-3.5" />
                            <span>Tolak</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. Tambah Guru / Admin Baru & Kelola Peran */}
              <div className="bg-[#FBF7F0] border border-[#E5D5BE] rounded-2xl p-4 space-y-4">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5E1420]">
                  <Users className="w-4 h-4" />
                  <span>
                    2. Manajemen Guru & Admin ({activeTeachers.filter((t) => t.status === 'approved').length} Aktif)
                  </span>
                </div>

                <form
                  onSubmit={handleAdminAddAccount}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 bg-white p-3 rounded-xl border border-[#E5D5BE]"
                >
                  <input
                    type="text"
                    required
                    value={modalNewName}
                    onChange={(e) => setModalNewName(e.target.value)}
                    placeholder="Nama Lengkap (Ust. ...)"
                    className="sm:col-span-3 px-3 py-1.5 rounded-lg border border-[#D8C3A5] text-xs"
                  />
                  <input
                    type="email"
                    required
                    value={modalNewEmail}
                    onChange={(e) => setModalNewEmail(e.target.value)}
                    placeholder="Email login"
                    className="sm:col-span-3 px-3 py-1.5 rounded-lg border border-[#D8C3A5] text-xs"
                  />
                  <select
                    value={modalNewRole}
                    onChange={(e) => setModalNewRole(e.target.value)}
                    className="sm:col-span-3 px-2 py-1.5 rounded-lg border border-[#D8C3A5] text-xs font-bold text-[#4A0E17] bg-[#FBF7F0]"
                  >
                    <option value="guru">Peran: Guru (Mengajar)</option>
                    <option value="admin">Peran: Admin (Akses Penuh)</option>
                  </select>
                  <select
                    value={modalNewClass}
                    onChange={(e) => setModalNewClass(e.target.value)}
                    className="sm:col-span-2 px-2 py-1.5 rounded-lg border border-[#D8C3A5] text-xs font-semibold"
                  >
                    {DAFTAR_KELAS.map((k) => (
                      <option key={k} value={k}>
                        {k}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="sm:col-span-1 py-1.5 px-2 rounded-lg bg-[#5E1420] hover:bg-[#4A0E17] text-[#FFFDF9] text-xs font-bold flex items-center justify-center cursor-pointer"
                    title="Tambahkan Akun"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </form>

                <div className="divide-y divide-[#E5D5BE] bg-white rounded-xl border border-[#E5D5BE]">
                  {activeTeachers
                    .filter((t) => t.status === 'approved')
                    .map((t) => {
                      const isMe = t.id === activeUser.id;
                      return (
                        <div
                          key={t.id}
                          className="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                        >
                          <div>
                            <div className="font-bold text-[#3D0B13] flex flex-wrap items-center gap-1.5">
                              <span>{t.name}</span>
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  t.role === 'admin'
                                    ? 'bg-[#4A0E17] text-[#F3D8A8]'
                                    : 'bg-[#F3E9DA] text-[#4A0E17]'
                                }`}
                              >
                                {t.isPrimaryAdmin
                                  ? 'Admin Utama'
                                  : t.role === 'admin'
                                  ? 'Admin Tambahan'
                                  : 'Guru (Mengajar)'}
                              </span>
                              {isMe && (
                                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px]">
                                  Aktif
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-[#6B212C]">
                              {t.email} • Sandi: <strong>{t.password}</strong> • Kelas:{' '}
                              {t.defaultClass}
                            </div>
                          </div>

                          {!t.isPrimaryAdmin && !isMe && (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleToggleRole(t)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F3E9DA] hover:bg-[#E8D8C2] text-[#4A0E17] border border-[#D8C3A5] font-bold text-[11px] cursor-pointer"
                              >
                                <ShieldCheck className="w-3.5 h-3.5" />
                                <span>
                                  {t.role === 'admin' ? 'Turunkan ke Guru' : 'Jadikan Admin'}
                                </span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleRejectOrDeleteTeacher(t, false)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold text-[11px] cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Hapus</span>
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* 4. Duplikasi / Cadangan Data & Reset Pabrik */}
              <div className="bg-[#FBF7F0] border border-[#E5D5BE] rounded-2xl p-4 space-y-3">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#5E1420]">
                  3. Duplikasi Data & Reset Sistem
                </div>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleExportBackup}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5E1420] hover:bg-[#4A0E17] text-[#FFFDF9] text-xs font-bold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Ekspor Data (.json)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileImportRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-[#F3E9DA] text-[#4A0E17] border border-[#D8C3A5] text-xs font-bold cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Impor Data (.json)</span>
                  </button>
                  <input
                    ref={fileImportRef}
                    type="file"
                    accept=".json"
                    onChange={handleImportBackup}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={handleFactoryReset}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold cursor-pointer ml-auto"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{isDemoMode ? 'Reset Data Simulasi' : 'Reset Sistem ke Awal'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header Portal Utama */}
      <header className="no-print bg-gradient-to-r from-[#3A0A11] via-[#56111C] to-[#4A0E17] text-[#FFFDF9] shadow-lg sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F7EFE2] text-[#4A0E17] flex items-center justify-center font-extrabold text-xl shadow">
              اِ
            </div>
            <div>
              <h1 className="font-extrabold text-base sm:text-lg leading-tight tracking-tight">
                Portal Mengajar Metode Al-Ishlah
              </h1>
              <p className="text-[11px] sm:text-xs text-[#EADBC8]">
                {activeInstName} • Kurikulum Juz 2 (Kelas 3–6 SD • Hal. 1–48)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <div className="flex items-center gap-2 bg-black/25 border border-[#E6CFA8]/35 px-3 py-1.5 rounded-xl">
              <School className="w-4 h-4 text-[#F3D8A8]" />
              <span className="text-xs text-[#EADBC8] hidden sm:inline">Kelas Aktif:</span>
              <select
                value={activeClass}
                onChange={(e) => {
                  setActiveClass(e.target.value);
                  syncDefaultUnitByClass(e.target.value);
                }}
                className="bg-transparent text-xs sm:text-sm font-extrabold text-[#F3D8A8] focus:outline-none cursor-pointer"
              >
                {DAFTAR_KELAS.map((k) => (
                  <option key={k} value={k} className="text-[#3D0B13] bg-[#FFFDF9]">
                    {k}
                  </option>
                ))}
              </select>
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={() => setShowAdminModal(true)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F7EFE2] hover:bg-[#EFE3D0] text-[#4A0E17] text-xs font-extrabold transition-all cursor-pointer shadow-xs"
                title="Kelola Guru, Admin & Cadangan Data"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Panel Admin</span>
                {pendingTeachers.length > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-red-600 text-white text-[10px] font-extrabold">
                    {pendingTeachers.length}
                  </span>
                )}
              </button>
            )}

            <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-xl border border-white/15">
              <div className="w-7 h-7 rounded-full bg-[#F7EFE2]/20 border border-[#E6CFA8] text-[#F3D8A8] flex items-center justify-center text-xs font-bold">
                {activeUser.name.charAt(0)}
              </div>
              <div className="text-left">
                <div className="text-xs font-bold leading-none text-[#FFFDF9]">
                  {activeUser.name}
                </div>
                <div className="text-[10px] text-[#F3D8A8] mt-0.5 font-semibold">
                  {isDemoMode
                    ? `Simulasi (${isAdmin ? 'Admin' : 'Guru'})`
                    : activeUser.isPrimaryAdmin
                    ? 'Admin Utama (Akses Penuh)'
                    : isAdmin
                    ? 'Admin (Akses Penuh)'
                    : 'Guru Terdaftar (Mengajar)'}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (isDemoMode) {
                  handleExitDemoToRegister();
                } else {
                  setCurrentUser(null);
                  setIsTimerRunning(false);
                  setAuthTab('login');
                }
              }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-[#FFFDF9] text-xs font-bold transition-all cursor-pointer"
              title={isDemoMode ? 'Keluar dari Mode Simulasi' : 'Keluar / Ganti Akun'}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{isDemoMode ? 'Tutup Demo' : 'Keluar'}</span>
            </button>
          </div>
        </div>

        {/* Bilah Navigasi 4 Tahap */}
        <div className="bg-black/25 border-t border-[#E6CFA8]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 overflow-x-auto">
            <nav className="flex items-center justify-between min-w-[640px] gap-2">
              {[
                {
                  id: 'silabus',
                  step: '1',
                  label: 'Silabus Juz 2',
                  sub: 'Peta Kelas 3–6 SD',
                  icon: BookOpen
                },
                {
                  id: 'rpp',
                  step: '2',
                  label: 'RPP & Mengajar',
                  sub: `${currentUnit.kelas} (${currentUnit.halaman})`,
                  icon: FileText
                },
                {
                  id: 'modul',
                  step: '3',
                  label: 'Modul PDF Asli',
                  sub: `Buku Juz 2 (${currentUnit.halaman})`,
                  icon: Presentation
                },
                {
                  id: 'kontrol',
                  step: '4',
                  label: 'Kontrol Talaqqi',
                  sub: `Siswa ${activeClass}`,
                  icon: Users
                }
              ].map((nav, idx, arr) => {
                const Icon = nav.icon;
                const isActive = activeStep === nav.id;
                return (
                  <React.Fragment key={nav.id}>
                    <button
                      type="button"
                      onClick={() => setActiveStep(nav.id)}
                      className={`flex-1 flex items-center gap-3 px-3.5 py-2 rounded-xl text-left transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#FFFDF9] text-[#4A0E17] shadow-md'
                          : 'bg-white/5 hover:bg-white/10 text-[#EADBC8]'
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-extrabold text-xs shrink-0 ${
                          isActive
                            ? 'bg-[#5E1420] text-[#FFFDF9]'
                            : 'bg-[#4A0E17] text-[#F3D8A8]'
                        }`}
                      >
                        {nav.step}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-extrabold truncate flex items-center gap-1.5">
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span>{nav.label}</span>
                        </div>
                        <div
                          className={`text-[10px] truncate ${
                            isActive
                              ? 'text-[#6B212C] font-semibold'
                              : 'text-[#EADBC8]/75'
                          }`}
                        >
                          {nav.sub}
                        </div>
                      </div>
                    </button>
                    {idx < arr.length - 1 && (
                      <ChevronRight className="w-4 h-4 text-[#E6CFA8]/50 shrink-0" />
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {/* ================================================================ */}
        {/* LANGKAH 1: SILABUS INTERAKTIF (KELAS 3–6 SD)                     */}
        {/* ================================================================ */}
        {activeStep === 'silabus' && (
          <div className="space-y-6">
            <div className="bg-[#FFFDF9] rounded-2xl p-5 sm:p-6 shadow-sm border border-[#E5D5BE] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#5E1420] text-[#FFFDF9] text-xs font-extrabold">
                    {activeClass} ({classStats.gradeTarget})
                  </span>
                  <span className="text-xs text-[#6B212C] font-medium">
                    {todayFormatted}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#3D0B13]">
                  Silabus Terpadu Metode Al-Ishlah — Juz 2 (Kelas 3–6 SD)
                </h2>
                <p className="text-xs sm:text-sm text-[#5C232C]">
                  Pemetaan materi dibagi untuk <strong>Kelas 3 SD</strong> (Hal. 1–12),{' '}
                  <strong>Kelas 4 SD</strong> (Hal. 13–26), <strong>Kelas 5 SD</strong>{' '}
                  (Hal. 27–39), dan <strong>Kelas 6 SD</strong> (Hal. 40–48).
                </p>
              </div>

              <div className="bg-[#FBF7F0] border border-[#E5D5BE] rounded-2xl p-4 min-w-[270px]">
                <div className="flex items-center justify-between text-xs font-bold text-[#4A0E17] mb-1.5">
                  <span>Progres {classStats.gradeTarget}</span>
                  <span className="text-base font-extrabold text-[#5E1420]">
                    {classStats.percent}%
                  </span>
                </div>
                <div className="w-full h-2.5 bg-[#E8D8C2] rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full bg-[#5E1420] transition-all duration-500"
                    style={{ width: `${classStats.percent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#5C232C]">
                  <span>
                    Tuntas: <strong>{classStats.tuntas}/{classStats.total}</strong> Materi
                  </span>
                  <span>
                    Berjalan: <strong>{classStats.berjalan}</strong> Materi
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5 bg-[#FFFDF9] p-1.5 rounded-xl border border-[#E5D5BE] shadow-sm">
                {[
                  { id: 'Semua', label: 'Semua Jenjang (48 Hal.)' },
                  { id: 'Kelas 3 SD', label: 'Kelas 3 SD (Hal. 1–12)' },
                  { id: 'Kelas 4 SD', label: 'Kelas 4 SD (Hal. 13–26)' },
                  { id: 'Kelas 5 SD', label: 'Kelas 5 SD (Hal. 27–39)' },
                  { id: 'Kelas 6 SD', label: 'Kelas 6 SD (Hal. 40–48)' }
                ].map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setKelasFilter(filter.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      kelasFilter === filter.id
                        ? 'bg-[#5E1420] text-[#FFFDF9] shadow-sm'
                        : 'text-[#4A0E17] hover:bg-[#F3E9DA]'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              <div className="text-xs text-[#5C232C] flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#5E1420]" />
                <span>
                  Kartu berbingkai tegas menandakan{' '}
                  <strong>Milestone Evaluasi Semester / Kenaikan</strong>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredUnits.map((unit) => {
                const prog = activeProgress[activeClass]?.[unit.id] || {
                  status: 'Belum Mulai',
                  updatedBy: '-',
                  updatedAt: '-'
                };

                const statusStyles = {
                  Tuntas: 'bg-emerald-50 text-emerald-900 border-emerald-300',
                  'Sedang Berjalan': 'bg-[#F3E9DA] text-[#4A0E17] border-[#D4AF7A]',
                  'Belum Mulai': 'bg-slate-100 text-slate-600 border-slate-200'
                };

                return (
                  <div
                    key={unit.id}
                    className={`bg-[#FFFDF9] rounded-2xl border transition-all flex flex-col justify-between p-5 shadow-sm hover:shadow-md ${
                      unit.milestone
                        ? 'border-[#5E1420] ring-2 ring-[#5E1420]/15'
                        : 'border-[#E5D5BE]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="px-2.5 py-0.5 rounded-md bg-[#5E1420] text-[#FFFDF9] text-[11px] font-bold">
                            {unit.kelas}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-[#F3E9DA] text-[#4A0E17] text-[11px] font-semibold">
                            {unit.fase} • {unit.semester}
                          </span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-md bg-[#FBF7F0] border border-[#D8C3A5] text-[#4A0E17] text-xs font-extrabold shrink-0">
                          {unit.halaman}
                        </span>
                      </div>

                      {unit.milestone && (
                        <div className="mb-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#4A0E17] text-[#F3D8A8] text-[11px] font-extrabold">
                          <Award className="w-3.5 h-3.5" />
                          <span>MILESTONE EVALUASI ({unit.semester})</span>
                        </div>
                      )}

                      <h3 className="font-extrabold text-base text-[#3D0B13] mb-2 leading-snug">
                        {unit.judul}
                      </h3>

                      <p className="text-xs text-[#5C232C] line-clamp-3 leading-relaxed mb-4">
                        {unit.ringkasan}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-[#EFE3D0]">
                      <div className="flex items-center justify-between gap-2">
                        <label className="text-[11px] font-bold text-[#6B212C]">
                          Status ({activeClass}):
                        </label>
                        <select
                          value={prog.status}
                          onChange={(e) => handleStatusChange(unit.id, e.target.value)}
                          className={`text-xs font-bold px-2.5 py-1 rounded-lg border cursor-pointer focus:outline-none ${
                            statusStyles[prog.status]
                          }`}
                        >
                          <option value="Belum Mulai">Belum Mulai</option>
                          <option value="Sedang Berjalan">Sedang Berjalan</option>
                          <option value="Tuntas">Tuntas</option>
                        </select>
                      </div>

                      <div className="text-[11px] text-[#6B212C] bg-[#FBF7F0] px-3 py-1.5 rounded-lg flex items-center justify-between">
                        <span className="truncate">
                          Update: <strong className="text-[#3D0B13]">{prog.updatedBy}</strong>
                        </span>
                        <span className="shrink-0 ml-2">{prog.updatedAt}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedUnitId(unit.id);
                            setActiveStep('rpp');
                          }}
                          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#5E1420] hover:bg-[#4A0E17] text-[#FFFDF9] text-xs font-bold transition-all cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Buka RPP</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedUnitId(unit.id);
                            setActiveStep('modul');
                          }}
                          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#F3E9DA] hover:bg-[#E8D8C2] text-[#4A0E17] border border-[#D8C3A5] text-xs font-bold transition-all cursor-pointer"
                        >
                          <Presentation className="w-3.5 h-3.5" />
                          <span>Buka Modul</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* LANGKAH 2: RPP DIGITAL & LIVE TEACHING TIMER                     */}
        {/* ================================================================ */}
        {activeStep === 'rpp' && (
          <div className="space-y-6">
            <div className="no-print bg-[#FFFDF9] rounded-2xl p-4 sm:p-5 shadow-sm border border-[#E5D5BE] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep('silabus')}
                  className="px-3 py-2 rounded-xl bg-[#F3E9DA] hover:bg-[#E8D8C2] text-[#4A0E17] text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Silabus</span>
                </button>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#6B212C]">
                    Pilih Materi & Halaman RPP
                  </label>
                  <select
                    value={selectedUnitId}
                    onChange={(e) => setSelectedUnitId(Number(e.target.value))}
                    className="text-xs sm:text-sm font-extrabold text-[#4A0E17] bg-[#FBF7F0] border border-[#D8C3A5] rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer max-w-md"
                  >
                    {KURIKULUM_ISHLAH_JUZ_2.map((u) => (
                      <option key={u.id} value={u.id}>
                        [{u.kelas}] {u.halaman}: {u.judul}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 bg-[#3A0A11] text-[#FFFDF9] px-4 py-2.5 rounded-2xl">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#F3D8A8]" />
                  <div>
                    <div className="text-[10px] text-[#EADBC8] uppercase font-bold">
                      Timer Mengajar (2 JP)
                    </div>
                    <div className="text-lg font-mono font-extrabold text-[#F3D8A8] leading-none">
                      {formatTimer(secondsLeft)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 ml-2">
                  <button
                    type="button"
                    onClick={() => setIsTimerRunning(!isTimerRunning)}
                    className={`p-2 rounded-lg font-bold text-xs flex items-center gap-1 cursor-pointer ${
                      isTimerRunning
                        ? 'bg-[#F7EFE2] text-[#4A0E17]'
                        : 'bg-[#6B1523] text-[#FFFDF9] border border-[#E6CFA8]/40'
                    }`}
                  >
                    {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isTimerRunning ? 'Jeda' : 'Mulai'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsTimerRunning(false);
                      setSecondsLeft(70 * 60);
                    }}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#EADBC8] cursor-pointer"
                    title="Reset Timer 70:00"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F3E9DA] hover:bg-[#E8D8C2] text-[#4A0E17] border border-[#D8C3A5] text-xs font-bold transition-all cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Cetak / PDF RPP</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveStep('modul')}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#5E1420] hover:bg-[#4A0E17] text-[#FFFDF9] text-xs font-extrabold transition-all cursor-pointer"
                >
                  <span>Buka Modul PDF</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              className={`no-print px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between border border-[#D8C3A5] ${activeTimerPhase.color}`}
            >
              <span>{activeTimerPhase.label}</span>
              <span>Alokasi Standar: 70 Menit (2 × 35 Menit)</span>
            </div>

            {/* Lembar RPP Siap Cetak */}
            <div className="print-container bg-[#FFFDF9] rounded-3xl p-6 sm:p-10 shadow-sm border border-[#E5D5BE] space-y-6">
              <div className="border-b-2 border-[#5E1420] pb-4 text-center space-y-1">
                <div className="text-xs font-extrabold uppercase tracking-widest text-[#6B212C]">
                  Rencana Pelaksanaan Pembelajaran (RPP) Al-Qur'an
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#3D0B13]">
                  METODE AL-ISHLAH — JUZ 2 ({currentUnit.halaman.toUpperCase()})
                </h2>
                <p className="text-xs text-[#6B212C]">
                  {activeInstName} • {currentUnit.kelas} ({currentUnit.fase})
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FBF7F0] p-4 rounded-2xl border border-[#E5D5BE] text-xs sm:text-sm">
                <div className="space-y-1.5">
                  <div className="flex justify-between border-b border-[#E5D5BE] pb-1">
                    <span className="text-[#6B212C]">Nama Mu'allim:</span>
                    <span className="font-bold text-[#3D0B13]">
                      {activeUser.name} ({activeUser.code})
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[#E5D5BE] pb-1">
                    <span className="text-[#6B212C]">Jenjang / Fase:</span>
                    <span className="font-bold text-[#5E1420]">
                      {currentUnit.kelas} ({currentUnit.fase} • {currentUnit.semester})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B212C]">Kelas Mengajar / Tanggal:</span>
                    <span className="font-semibold text-[#3D0B13]">
                      {activeClass} • {todayFormatted}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between border-b border-[#E5D5BE] pb-1">
                    <span className="text-[#6B212C]">Materi Pokok:</span>
                    <span className="font-bold text-[#3D0B13]">{currentUnit.judul}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#E5D5BE] pb-1">
                    <span className="text-[#6B212C]">Acuan Buku:</span>
                    <span className="font-bold text-[#5E1420]">
                      Buku Ishlah Juz 2 ({currentUnit.halaman})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B212C]">Alokasi Pertemuan:</span>
                    <span className="font-semibold text-[#3D0B13]">
                      2 JP × 35 Menit (70 Menit)
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl border border-[#E5D5BE] bg-[#FBF7F0]">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#5E1420] mb-1.5">
                    A. Tujuan Pembelajaran (TP)
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3D0B13] leading-relaxed">
                    {currentUnit.tujuan}
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-[#D8C3A5] bg-[#F3E9DA]/70">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#4A0E17] mb-1.5">
                    B. Motto Penguat Kelas
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-[#3D0B13] italic leading-relaxed">
                    "{currentUnit.motto}"
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#4A0E17] mb-3">
                  C. Langkah-Langkah Pembelajaran Talaqqi & Klasikal (70 Menit)
                </h3>
                <div className="overflow-x-auto border border-[#E5D5BE] rounded-2xl">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-[#5E1420] text-[#FFFDF9]">
                      <tr>
                        <th className="py-3 px-4 font-bold w-40">Tahap & Durasi</th>
                        <th className="py-3 px-4 font-bold">
                          Aktivitas Mu'allim & Peserta Didik
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5D5BE]">
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-[#4A0E17] bg-[#FBF7F0] align-top">
                          1. Pembukaan & Muroja'ah
                          <span className="block text-xs font-normal text-[#6B212C] mt-0.5">
                            10 Menit
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#3D0B13] space-y-1">
                          <p>
                            • Mu'allim membuka kelas dengan salam, doa pembuka majelis, dan
                            muroja'ah halaman sebelumnya secara klasikal.
                          </p>
                          <p>• Ringkasan Materi: {currentUnit.ringkasan}</p>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-[#4A0E17] bg-[#F7EFE2]/60 align-top">
                          2. Talqin & Klasikal Tahqiq
                          <span className="block text-xs font-normal text-[#6B212C] mt-0.5">
                            15 Menit
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#3D0B13] space-y-1">
                          <p>
                            • Mu'allim menampilkan materi <strong>{currentUnit.halaman}</strong>{' '}
                            dari Buku PDF Asli Al-Ishlah Juz 2 di proyektor.
                          </p>
                          <p>
                            • Mu'allim mencontohkan pelafalan tiap baris secara <em>tahqiq</em>{' '}
                            dan jelas, lalu siswa menirukan secara serempak minimal 3 kali pengulangan.
                          </p>
                          <p className="text-xs text-[#5E1420] font-semibold">
                            • Panduan Guru Mapel: {currentUnit.panduanSD}
                          </p>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-[#4A0E17] bg-[#FBF7F0] align-top">
                          3. Talaqqi Privat (Satu per Satu)
                          <span className="block text-xs font-normal text-[#6B212C] mt-0.5">
                            35 Menit
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#3D0B13] space-y-1">
                          <p>
                            • Setiap siswa maju berhadapan langsung dengan Mu'allim untuk
                            menyetorkan bacaan <strong>{currentUnit.halaman}</strong>.
                          </p>
                          <p>
                            • Siswa yang menunggu giliran berlatih baca-simak berpasangan
                            dengan teman sebangku.
                          </p>
                          <p>
                            • Mu'allim mencatat capaian (<em>Lancar/Naik</em> atau{' '}
                            <em>Mengulang</em>) di tab Kontrol Talaqqi.
                          </p>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-[#4A0E17] bg-[#F7EFE2]/60 align-top">
                          4. Evaluasi & Penutup
                          <span className="block text-xs font-normal text-[#6B212C] mt-0.5">
                            10 Menit
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#3D0B13] space-y-1">
                          <p>
                            • Mu'allim mengulas makhroj atau kaidah tajwid yang paling sering
                            keliru selama sesi talaqqi.
                          </p>
                          <p>• Pengisian laporan orang tua dan doa penutup majelis.</p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="pt-8 grid grid-cols-2 gap-8 text-center text-xs sm:text-sm">
                <div className="space-y-16">
                  <div>
                    <p className="text-[#6B212C]">Mengetahui,</p>
                    <p className="font-bold text-[#3D0B13]">
                      Kepala {activeInstName} / Koordinator
                    </p>
                  </div>
                  <div>
                    <p className="font-bold underline text-[#3D0B13]">
                      _____________________________
                    </p>
                    <p className="text-xs text-[#6B212C]">NIP / NUPTK.</p>
                  </div>
                </div>

                <div className="space-y-16">
                  <div>
                    <p className="text-[#6B212C]">{todayFormatted}</p>
                    <p className="font-bold text-[#3D0B13]">
                      Mu'allim Pengajar {activeClass}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold underline text-[#3D0B13]">{activeUser.name}</p>
                    <p className="text-xs text-[#6B212C]">
                      Kode Mu'allim: {activeUser.code}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* LANGKAH 3: MODUL PDF ASLI METODE AL-ISHLAH JUZ 2                 */}
        {/* ================================================================ */}
        {activeStep === 'modul' && (
          <div className="space-y-5">
            <div className="bg-[#FFFDF9] rounded-2xl p-4 shadow-sm border border-[#E5D5BE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep('rpp')}
                  className="px-3 py-2 rounded-xl bg-[#F3E9DA] hover:bg-[#E8D8C2] text-[#4A0E17] text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Kembali ke RPP</span>
                </button>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#6B212C]">
                    Materi & Acuan Halaman
                  </label>
                  <select
                    value={selectedUnitId}
                    onChange={(e) => setSelectedUnitId(Number(e.target.value))}
                    className="text-xs sm:text-sm font-extrabold text-[#4A0E17] bg-[#FBF7F0] border border-[#D8C3A5] rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer max-w-md"
                  >
                    {KURIKULUM_ISHLAH_JUZ_2.map((u) => (
                      <option key={u.id} value={u.id}>
                        [{u.kelas}] {u.halaman}: {u.judul}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveStep('kontrol')}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#5E1420] hover:bg-[#4A0E17] text-[#FFFDF9] text-xs font-bold transition-all cursor-pointer"
              >
                <span>Lanjut ke Kontrol Talaqqi</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-gradient-to-r from-[#4A0E17] to-[#5E1420] text-[#FFFDF9] rounded-3xl p-5 sm:p-6 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-lg bg-[#F7EFE2] text-[#4A0E17] text-xs font-extrabold">
                    Acuan Buku: {currentUnit.halaman}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white/15 text-[#EADBC8] text-xs font-bold">
                    {currentUnit.kelas} • {currentUnit.semester}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold">{currentUnit.judul}</h2>
                <div className="flex items-start gap-2 text-xs sm:text-sm text-[#F3D8A8] bg-black/20 p-3 rounded-xl border border-[#E6CFA8]/25">
                  <Volume2 className="w-4 h-4 text-[#F3D8A8] shrink-0 mt-0.5" />
                  <span className="font-semibold">"{currentUnit.motto}"</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setProjectorMode(true)}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#FFFDF9] hover:bg-[#F3E9DA] text-[#4A0E17] font-extrabold text-sm shadow-lg transition-all cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>Mode Proyektor PDF</span>
                </button>
              </div>
            </div>

            {isAdmin && (
              <div className="bg-[#FFFDF9] border border-[#E5D5BE] rounded-2xl p-4 sm:p-5 space-y-3">
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#4A0E17]">
                    Tautan Modul PDF Juz 2 (Khusus Pengaturan Admin)
                  </h3>
                  <p className="text-xs text-[#6B212C] mt-0.5">
                    Tempel link berbagi file PDF Juz 2 dari Google Drive (pastikan akses{' '}
                    <em>Siapa saja yang memiliki link</em>), lalu klik Simpan.
                  </p>
                </div>
                <form onSubmit={handleSavePdfUrl} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="url"
                    value={pdfInput}
                    onChange={(e) => setPdfInput(e.target.value)}
                    placeholder="https://drive.google.com/file/d/ID_FILE_PDF_JUZ_2/preview"
                    className="flex-1 px-3.5 py-2 rounded-xl border border-[#D8C3A5] bg-[#FBF7F0] text-xs text-[#3D0B13] focus:outline-none focus:ring-2 focus:ring-[#5E1420]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#5E1420] hover:bg-[#4A0E17] text-[#FFFDF9] text-xs font-bold cursor-pointer shrink-0"
                  >
                    Simpan & Muat PDF
                  </button>
                </form>
              </div>
            )}

            <div className="bg-[#FFFDF9] rounded-3xl border border-[#E5D5BE] shadow-sm overflow-hidden">
              <div className="bg-[#FBF7F0] border-b border-[#E5D5BE] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#5E1420]" />
                    <h3 className="font-extrabold text-sm sm:text-base text-[#3D0B13]">
                      Buku Asli Metode Al-Ishlah — Juz 2 (Hal. 1–48)
                    </h3>
                  </div>
                  <p className="text-xs text-[#5C232C]">
                    Gulir halaman buku di bawah ini ke{' '}
                    <strong className="text-[#4A0E17] bg-[#EFE3D0] px-1.5 py-0.5 rounded">
                      {currentUnit.halaman}
                    </strong>{' '}
                    sesuai materi <strong>{currentUnit.kelas}</strong>.
                  </p>
                </div>

                {pdfUrl.startsWith('http') && !pdfUrl.includes('GANTI_DENGAN') && (
                  <a
                    href={pdfUrl.replace('/preview', '/view')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5E1420] hover:bg-[#4A0E17] text-[#FFFDF9] text-xs font-bold transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Buka di Tab Baru</span>
                  </a>
                )}
              </div>

              <div className="w-full h-[72vh] min-h-[540px] sm:h-[760px] bg-[#F3E9DA]">
                <iframe
                  src={pdfUrl}
                  className="w-full h-full border-0"
                  allow="autoplay"
                  title="Modul PDF Asli Metode Al-Ishlah Juz 2"
                />
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* LANGKAH 4: BUKU KONTROL TALAQQI SISWA                            */}
        {/* ================================================================ */}
        {activeStep === 'kontrol' && (
          <div className="space-y-6">
            <div className="bg-[#FFFDF9] rounded-2xl p-5 sm:p-6 shadow-sm border border-[#E5D5BE] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#5E1420] text-[#FFFDF9] text-xs font-extrabold">
                    {activeClass}
                  </span>
                  <span className="text-xs text-[#6B212C]">
                    Penyimak: <strong>{activeUser.name}</strong>
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#3D0B13]">
                  Buku Kontrol Talaqqi & Laporan Orang Tua
                </h2>
                <p className="text-xs sm:text-sm text-[#5C232C] mt-0.5">
                  Catat capaian halaman Juz 2 (1–48) dan hasil simakan setiap siswa pada rombel{' '}
                  <strong>{activeClass}</strong>.
                </p>
              </div>

              {isAdmin ? (
                <form onSubmit={handleAddStudent} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    placeholder={`Nama siswa baru ${activeClass}...`}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8C3A5] bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#5E1420] w-48 sm:w-60"
                  />
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#5E1420] hover:bg-[#4A0E17] text-[#FFFDF9] text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Siswa</span>
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#F3E9DA] border border-[#D8C3A5] text-[#4A0E17] text-xs font-semibold">
                  <Lock className="w-4 h-4 text-[#5E1420] shrink-0" />
                  <span>
                    Mode Guru: Anda dapat menilai talaqqi siswa (penambahan/penghapusan siswa oleh Admin).
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-[#6B212C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchStudent}
                  onChange={(e) => setSearchStudent(e.target.value)}
                  placeholder="Cari nama siswa..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#FFFDF9] border border-[#E5D5BE] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#5E1420]"
                />
              </div>

              <div className="text-xs text-[#5C232C]">
                Total Santri/Siswa di <strong>{activeClass}</strong>:{' '}
                <strong>{classStudents.length} Anak</strong>
              </div>
            </div>

            <div className="bg-[#FFFDF9] rounded-3xl border border-[#E5D5BE] shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#5E1420] text-[#FFFDF9]">
                    <tr>
                      <th className="py-3.5 px-4 font-bold">Nama Siswa</th>
                      <th className="py-3.5 px-4 font-bold w-24 text-center">
                        Juz 2 Hal.
                      </th>
                      <th className="py-3.5 px-4 font-bold w-40">Hasil Simakan</th>
                      <th className="py-3.5 px-4 font-bold">
                        Catatan Tajwid / Makhroj
                      </th>
                      <th className="py-3.5 px-4 font-bold">Penyimak Terakhir</th>
                      <th className="py-3.5 px-4 font-bold text-center w-36">
                        {isAdmin ? 'Aksi & Laporan' : 'Laporan Ortu'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5D5BE]">
                    {classStudents.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-[#6B212C]">
                          Belum ada data siswa di {activeClass}.{' '}
                          {isAdmin
                            ? 'Silakan tambahkan nama siswa di atas.'
                            : 'Hubungi Admin Utama untuk menambahkan daftar siswa kelas ini.'}
                        </td>
                      </tr>
                    ) : (
                      classStudents.map((student) => {
                        const isLancar = student.status === 'Lancar / Naik';
                        return (
                          <tr
                            key={student.id}
                            className="hover:bg-[#FBF7F0] transition-colors"
                          >
                            <td className="py-3.5 px-4 font-bold text-[#3D0B13]">
                              {student.nama}
                            </td>

                            <td className="py-3.5 px-4 text-center">
                              <input
                                type="number"
                                min={1}
                                max={48}
                                value={student.halaman}
                                onChange={(e) =>
                                  handleUpdateStudent(
                                    student.id,
                                    'halaman',
                                    Math.min(48, Math.max(1, Number(e.target.value)))
                                  )
                                }
                                className="w-16 text-center font-extrabold text-[#4A0E17] bg-[#FBF7F0] border border-[#D8C3A5] rounded-lg py-1.5 focus:outline-none focus:ring-2 focus:ring-[#5E1420]"
                              />
                            </td>

                            <td className="py-3.5 px-4">
                              <select
                                value={student.status}
                                onChange={(e) =>
                                  handleUpdateStudent(student.id, 'status', e.target.value)
                                }
                                className={`w-full font-bold text-xs px-2.5 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${
                                  isLancar
                                    ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                                    : 'bg-[#F3E9DA] text-[#4A0E17] border-[#D4AF7A]'
                                }`}
                              >
                                <option value="Lancar / Naik">Lancar / Naik</option>
                                <option value="Mengulang">Mengulang</option>
                              </select>
                            </td>

                            <td className="py-3.5 px-4">
                              <input
                                type="text"
                                value={student.catatan}
                                onChange={(e) =>
                                  handleUpdateStudent(student.id, 'catatan', e.target.value)
                                }
                                placeholder="Catatan tajwid / makhroj..."
                                className="w-full min-w-[180px] px-3 py-1.5 rounded-lg border border-[#D8C3A5] bg-white text-xs text-[#3D0B13] focus:outline-none focus:ring-2 focus:ring-[#5E1420]"
                              />
                            </td>

                            <td className="py-3.5 px-4 text-xs">
                              <div className="font-semibold text-[#3D0B13]">
                                {student.penyimak}
                              </div>
                              <div className="text-[11px] text-[#6B212C]">
                                {student.tanggal}
                              </div>
                            </td>

                            <td className="py-3.5 px-4">
                              <div className="flex items-center justify-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleCopyWA(student)}
                                  className={`inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                    copiedId === student.id
                                      ? 'bg-[#5E1420] text-[#FFFDF9]'
                                      : 'bg-[#F3E9DA] hover:bg-[#E8D8C2] text-[#4A0E17] border border-[#D8C3A5]'
                                  }`}
                                  title="Salin Laporan WhatsApp Orang Tua"
                                >
                                  {copiedId === student.id ? (
                                    <>
                                      <Check className="w-3.5 h-3.5" />
                                      <span>Tersalin</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" />
                                      <span>Salin WA</span>
                                    </>
                                  )}
                                </button>

                                {isAdmin && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleDeleteStudent(student.id, student.nama)
                                    }
                                    className="p-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 transition-all cursor-pointer"
                                    title={`Hapus ${student.nama}`}
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}