import React, { useState, useEffect } from "react";

// ============================================================
// GANTI TAUTAN GOOGLE DRIVE PDF JUZ 2 DI BAWAH INI
// Format wajib: https://drive.google.com/file/d/ID_FILE_ANDA/preview
// ============================================================
const DEFAULT_PDF_DRIVE_URL =
  "https://drive.google.com/file/d/11UxEWMO2XQwZei0LwsJ4LzoqnOrmXDVk/preview";

const INITIAL_TEACHERS = [
  {
    id: "t1",
    name: "Ust. Hasan Basri",
    role: "Guru Utama",
    code: "MLM-001",
    email: "hasan@ishlah.sch.id",
    password: "123",
    defaultClass: "Kelas 2A",
  },
  {
    id: "t2",
    name: "Ustzh. Fatimah",
    role: "Guru Pengganti",
    code: "MLM-002",
    email: "fatimah@ishlah.sch.id",
    password: "123",
    defaultClass: "Kelas 2A",
  },
  {
    id: "t3",
    name: "Ust. Fauzi Rahman",
    role: "Koordinator Juz 2",
    code: "MLM-003",
    email: "fauzi@ishlah.sch.id",
    password: "123",
    defaultClass: "Kelas 2B",
  },
];

const CLASSES = ["Kelas 2A", "Kelas 2B", "Kelas 3A", "Kelas 3B"];

const INITIAL_STUDENTS = [
  { id: "s1", name: "Ahmad Zaki", className: "Kelas 2A", page: 1, status: "Lancar" },
  { id: "s2", name: "Aisyah Humaira", className: "Kelas 2A", page: 5, status: "Lancar" },
  { id: "s3", name: "Muhammad Rayyan", className: "Kelas 2A", page: 13, status: "Perlu Pengulangan" },
  { id: "s4", name: "Naila Putri", className: "Kelas 2B", page: 20, status: "Lancar" },
  { id: "s5", name: "Fathan Al-Farizi", className: "Kelas 2B", page: 27, status: "Belum Talaqqi" },
];

const SYLLABUS_JUZ_2 = [
  {
    part: 1,
    title: "Bagian 1: Ghunnah, Nun Sukun/Tanwin, Mim Sukun, dan Jenis Idgham",
    range: "Hal. 1–12",
    items: [
      { page: "1", title: "Ghunnah (الْغُنَّةُ)", focus: "Nun & Mim bertasydid (نّ - مّ) berdengung merdu 2 harokat. Latihan QS. An-Nas, Al-Insan: 3, Ad-Duha: 9–11, Al-Fath: 1." },
      { page: "2", title: "Peta 4 Hukum Nun Sukun (نْ) & Tanwin", focus: "Idzhar (6 huruf), Idgham (6 huruf), Iqlab (ب), dan Ikhfa (15 huruf)." },
      { page: "3", title: "Idzhar", focus: "Dibaca jelas tanpa dengung bertemu 6 huruf tenggorokan (ء ه ع ح غ خ); 11 baris latihan ayat." },
      { page: "4", title: "Idgham & Pengecualian (Idzhar Mutlaq)", focus: "Hentakan halus 1–2 harokat (ي ن م و), tanpa ghunnah (ل ر), serta 4 pengecualian: دُنْيَا، بُنْيَانٌ، صِنْوَانٌ، قِنْوَانٌ." },
      { page: "5", title: "Idgham Bighunnah vs. Idgham Bilaghunnah", focus: "Perbandingan langsung contoh berdengung vs. tanpa dengung + 7 baris latihan identifikasi." },
      { page: "6", title: "Iqlab", focus: "Nun sukun/tanwin bertemu Ba (ب) diganti bunyi Mim (م) mendengung; 11 baris latihan ayat." },
      { page: "7", title: "Ikhfa (Bagian 1)", focus: "Berdengung merdu untuk 11 huruf: ص، د، ث، ك، ج، س، ق، ش، ذ، ط، ز." },
      { page: "8", title: "Ikhfa (Bagian 2)", focus: "Lanjutan 4 huruf (ف، ت، ض، ظ) + 8 baris latihan campuran potongan ayat." },
      { page: "9", title: "3 Hukum Bacaan Mim Sukun (مْ)", focus: "Idzhar Syafawi, Ikhfa Syafawi (ب), Idgham Miimi (م) + 8 baris latihan." },
      { page: "10", title: "Latihan Mim Sukun", focus: "10 contoh Idzhar Syafawi + perbandingan berpasangan 6 Ikhfa Syafawi dan 6 Idgham Miimi." },
      { page: "11", title: "Idgham Mutamatsilain", focus: "Pertemuan dua huruf sama (ب، ت، د، ذ، ع، ف، ك، ل، ه) + hadis keutamaan belajar Al-Qur'an (HR. Bukhari & Muslim)." },
      { page: "12", title: "Idgham Mutajanisain & Mutaqaribain", focus: "Huruf pertama dianggap tidak ada dan dimasukkan ke huruf kedua (ت→ط، د→ت، ق→ك، ب→م، ل→ر, dll.)." },
    ],
  },
  {
    part: 2,
    title: "Bagian 2: Hukum Waqof, Huruf Muqotho'ah, Tasydid/Makhraj, dan Tanda Waqof",
    range: "Hal. 13–26",
    items: [
      { page: "13", title: "Mad 'Aridh Lissukun", focus: "Waqof akhir ayat saat Mad Thobi'i bertemu huruf disukunkan, panjang 6 harokat. Latihan QS. Al-Fatihah." },
      { page: "14", title: "Mad 'Iwad", focus: "Tanwin fathah saat waqof menjadi fathah panjang 2 harokat. Latihan QS. Al-Fath: 1–3." },
      { page: "15", title: "Mad Layyin vs. Mad 'Aridh Lissukun", focus: "Mad Layyin (QS. Quraisy) vs. Mad 'Aridh Lissukun (QS. Al-'Adiyat: 6–11) + evaluasi وَالصَّيْفِ & لَشَهِيدٌ." },
      { page: "16", title: "Doa Qunut (دُعَاءُ الْقُنُوتِ)", focus: "Latihan pola akhir kalimat Layyin (هَدَيْتَ، عَافَيْتَ، قَضَيْتَ) diulang hingga lancar dan hafal." },
      { page: "17", title: "Waqof Pendek & Pantulan Qolqolah", focus: "Huruf terakhir disukunkan pendek tanpa mad disertai pantulan Qolqolah. Latihan QS. Al-Ikhlas & Al-Falaq." },
      { page: "18", title: "Waqof Sukun Tipis (Tidak Dihentakkan)", focus: "Akhir ayat disukunkan tipis tanpa hentakan keras + latihan QS. Al-Qadr." },
      { page: "19", title: "Ta Marbuthoh (ة → هْ) & Ro Bertasydid", focus: "Perubahan Ta Marbuthoh menjadi Ha sukun, waqof pendek, dan Ro tasydid ditahan 1 harokat. Latihan QS. Al-Qiyamah: 1–12." },
      { page: "20", title: "14 Huruf Muqotho'ah", focus: "14 huruf di 29 awal surat beserta rincian panjang harokat tiap pola (الم، المص، الر، طه، يس، عسق، كهيعص, dll.)." },
      { page: "21", title: "Latihan Huruf Muqotho'ah", focus: "Membaca dengan suara keras tanpa ragu pada awal surat Yasin, Asy-Syura, An-Naml, Maryam, Qaf, Shad, Al-Qalam." },
      { page: "22", title: "Tasydid (Syiddah) & Makhraj (Bagian 1)", focus: "Pengelompokan: Ghunnah (م ن), Qolqolah (ق ط ب ج د), dan berhembus halus (ت ث ح)." },
      { page: "23", title: "Tasydid & Makhraj (Bagian 2)", focus: "Lanjutan kategori berhembus halus untuk 14 huruf: خ، ذ، ر، ز، س، ش، ص، ظ، ع، غ، ف، ك، ل، ه." },
      { page: "24", title: "Tasydid & Makhraj (Bagian 3)", focus: "Tidak berhembus (ء، ض), halus/Layyin (و، ي), doa orang tua, QS. Nuh: 21–22, dan QS. Al-Insyiqaq: 6." },
      { page: "25", title: "Tanda Waqof", focus: "Pengenalan 5 tanda waqof (لا، ج، صلے، قلی، م) + praktik pada QS. At-Tin lengkap." },
      { page: "26", title: "Tanda Waqof Muroqobah", focus: "Berhenti di salah satu tanda titik tiga (ۛ ۛ). Latihan QS. Al-Baqarah: 1–5, Al-Insyiqaq: 14–15, Al-Baqarah: 96." },
    ],
  },
  {
    part: 3,
    title: "Bagian 3: Bacaan Ghorib, Qolqolah, Hukum Ro, dan Ragam Hukum Mad",
    range: "Hal. 27–39",
    items: [
      { page: "27", title: "Bacaan Ayat-Ayat Ghoribah", focus: "6 bacaan khusus (wajib talaqqi Mu'allim): Imalah, Isymam, Naql, Tashil, Saktah, dan Badal." },
      { page: "28", title: "Badal Shod menjadi Sin & Kata 'Ana' (أَنَا)", focus: "4 tempat khusus huruf Shod (QS. 2:245, 7:69, 88:22, 52:37) dan kata أَنَا dibaca pendek." },
      { page: "29", title: "Nun Wiqoyah (نُونُ الْوِقَايَةِ)", focus: "Tanwin disambung Hamzah Washol diganti Nun kasrah (نِ); 11 contoh + pengingat wajib talaqqi Mu'allim." },
      { page: "30", title: "Hamzah Washol & Tulisan Panjang Dibaca Pendek", focus: "Alif di awal vs. tengah kalimat serta kata-kata khusus (أَنَا، لٰكِنَّا، ثَمُودَا، مِائَةُ، قَوَارِيرَا, dll.)." },
      { page: "31", title: "Qolqolah Shughro & Qolqolah Kubro", focus: "Pembedaan sukun asli (tipis) vs. waqof (tebal) + latihan QS. Al-Insyirah lengkap." },
      { page: "32", title: "Hukum Huruf Ro (Tafkhim & Tarqiq)", focus: "Ro tebal (رَ، رُ، أَرْ، أُرْ) vs. Ro tipis (رِ، إِرْ) + bacaan tartil QS. Saba': 36–37." },
      { page: "33", title: "Latihan Tartil & Merdu", focus: "Praktik tartil QS. Al-Ahzab: 35 beserta tugas identifikasi nama surat dan nomor ayat." },
      { page: "34", title: "Mad Wajib Muttashil", focus: "Mad bertemu Hamzah dalam satu lafadz, panjang 6 harokat; 12 contoh ayat." },
      { page: "35", title: "Mad Jaiz Munfashil", focus: "Mad bertemu Hamzah dalam dua kalimat, panjang 5 harokat; 11 contoh ayat." },
      { page: "36", title: "Mad Lazim Mutsaqqol Kilmi", focus: "Mad Thobi'i bertemu tasydid (panjang 6 harokat + hentakan halus 1 harokat). Bedah وَلَا الضَّالِّينَ + 6 contoh." },
      { page: "37", title: "Tanda Panjang & Penerapan Mad", focus: "Tanda layar/bendera (>2 harokat) dengan bedah tajwid QS. An-Nasr & QS. Al-Kafirun." },
      { page: "38", title: "Mad Shilah Qoshiroh & Thowilah (Ayat Kursi)", focus: "Shilah Qoshiroh (2 harokat) vs. Shilah Thowilah (5 harokat) + teks lengkap Ayat Kursi (QS. Al-Baqarah: 255)." },
      { page: "39", title: "Mad Farqi", focus: "Panjang 2–6 harokat pada 4 ayat di Al-Qur'an: الذَّكَرَيْنِ (QS. 6:143–144) & آللَّهُ (QS. 10:59, 27:59)." },
    ],
  },
  {
    part: 4,
    title: "Bagian 4: Latihan Ayat Pilihan, Doa, Evaluasi Akhir, dan Penutup",
    range: "Hal. 40–48",
    items: [
      { page: "40", title: "7 Ayat Penguat Hati (Bagian 1)", focus: "Latihan tartil 6 ayat pertama: QS. At-Taubah: 51, Yunus: 107, Hud: 6 & 56, Al-'Ankabut: 60, Fatir: 2." },
      { page: "41", title: "7 Ayat Penguat Hati (Bagian 2) & Sayyidul Istighfar", focus: "Ayat ke-7 (QS. Az-Zumar: 38) + teks lengkap Sayyidul Istighfar." },
      { page: "42", title: "Cara Membaca Doa", focus: "Urutan berdoa: sholawat, basmalah & hamdalah, doa hajat, doa sapu jagat, dan penutup + pesan doa orang tua." },
      { page: "43", title: "Doa Perbaikan Urusan & Doa Keselamatan", focus: "Teks Arab & terjemahan doa perbaikan urusan agama/dunia/akhirat serta doa keselamatan." },
      { page: "44", title: "Evaluasi Akhir", focus: "Teks QS. Al-Baqarah: 285–286 (آمَنَ الرَّسُولُ...) diulang hingga lancar dan hafal." },
      { page: "45–47", title: "Latihan Surat Utuh (QS. Al-Mulk)", focus: "Praktik membaca surat panjang secara utuh: QS. Al-Mulk (Surat ke-67, 30 Ayat)." },
      { page: "48", title: "Daftar Surat & Doa Khotmil Qur'an", focus: "Tabel surat ke-101 s.d. 114, Doa Khotmil Qur'an, dan pesan rutin khatam minimal setahun sekali." },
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
  const [loginClass, setLoginClass] = useState("Kelas 2A");
  const [authError, setAuthError] = useState("");

  const [regName, setRegName] = useState("");
  const [regCode, setRegCode] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regClass, setRegClass] = useState("Kelas 2A");

  const [activeTab, setActiveTab] = useState("silabus");
  const [selectedPart, setSelectedPart] = useState(0); // 0 = semua
  const [selectedPageObj, setSelectedPageObj] = useState(SYLLABUS_JUZ_2[0].items[0]);

  const [pdfUrl, setPdfUrl] = useState(() => {
    return localStorage.getItem("ishlah_juz2_pdf_url") || DEFAULT_PDF_DRIVE_URL;
  });
  const [pdfInput, setPdfInput] = useState(pdfUrl);

  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("ishlah_juz2_students");
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });
  const [newStudentName, setNewStudentName] = useState("");

  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("ishlah_juz2_teachers", JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem("ishlah_juz2_students", JSON.stringify(students));
  }, [students]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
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
      (t) => t.email.toLowerCase() === loginEmail.trim().toLowerCase() && t.password === loginPassword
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
      role: "Mu'allim Juz 2",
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
    const newStudent = {
      id: `s_${Date.now()}`,
      name: newStudentName.trim(),
      className: currentUser.activeClass,
      page: 1,
      status: "Belum Talaqqi",
    };
    setStudents([newStudent, ...students]);
    setNewStudentName("");
    showToast(`Santri ${newStudent.name} ditambahkan.`);
  };

  const updateStudent = (id, field, value) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  // ============================================================
  // HALAMAN LOGIN (TEMA MERAH MARUN & KUNING)
  // ============================================================
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#4A0404] via-[#6B0F1A] to-[#3B0308] text-amber-50 flex items-center justify-center p-4 md:p-8 font-sans">
        <div className="max-w-5xl w-full grid md:grid-cols-2 gap-6 items-stretch">
          {/* Sisi Kiri: Identitas & Masuk Cepat */}
          <div className="bg-[#580811]/90 border border-yellow-400/30 rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-yellow-400 text-[#4A0404] text-xs font-bold tracking-wider uppercase mb-4">
                Metode Al-Ishlah • Buku Juz 2
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-yellow-300 leading-tight mb-3">
                Portal Mengajar Al-Ishlah Juz 2
              </h1>
              <p className="text-amber-100/90 text-sm leading-relaxed mb-6">
                Panduan terpadu Mu&apos;allim untuk pemetaan Tajwid, Hukum Waqof,
                Bacaan Ghorib, Ragam Mad, hingga Evaluasi Khotmil Qur&apos;an (Hal. 1–48).
              </p>

              <div className="bg-[#3D040A]/80 border border-yellow-500/25 rounded-xl p-4 mb-6">
                <p className="text-xs font-semibold text-yellow-300 uppercase tracking-wide mb-3">
                  Masuk Cepat 1-Klik (Simulasi Antar Guru)
                </p>
                <div className="space-y-2.5">
                  {teachers.slice(0, 2).map((t) => (
                    <button
                      key={t.id}
                      onClick={() => handleQuickLogin(t)}
                      className="w-full text-left px-4 py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-300 hover:from-yellow-300 hover:to-amber-200 text-[#4A0404] font-bold transition flex items-center justify-between shadow"
                    >
                      <div>
                        <div className="text-sm">{t.name}</div>
                        <div className="text-xs font-medium opacity-80">
                          {t.role} — {t.defaultClass}
                        </div>
                      </div>
                      <span className="text-xs bg-[#4A0404] text-yellow-300 px-2.5 py-1 rounded-lg">
                        Masuk →
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-xs text-amber-200/70 border-t border-yellow-400/20 pt-4">
              Cakupan: 4 Bagian Utama • 48 Halaman • Terintegrasi Modul PDF Google Drive
            </div>
          </div>

          {/* Sisi Kanan: Form Login / Daftar */}
          <div className="bg-[#FFFBEB] text-[#4A0404] rounded-2xl p-6 md:p-8 shadow-2xl border-2 border-yellow-400">
            <div className="flex rounded-xl bg-amber-100 p-1 mb-6">
              <button
                onClick={() => {
                  setAuthTab("login");
                  setAuthError("");
                }}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition ${
                  authTab === "login"
                    ? "bg-[#6B0F1A] text-yellow-300 shadow"
                    : "text-[#6B0F1A] hover:bg-amber-200/60"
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
                    ? "bg-[#6B0F1A] text-yellow-300 shadow"
                    : "text-[#6B0F1A] hover:bg-amber-200/60"
                }`}
              >
                Daftar Guru Baru
              </button>
            </div>

            {authError && (
              <div className="mb-4 p-3 rounded-lg bg-red-100 border border-red-300 text-red-800 text-xs font-semibold">
                {authError}
              </div>
            )}

            {authTab === "login" ? (
              <form onSubmit={handleManualLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">
                    Email Mu&apos;allim
                  </label>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-amber-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#6B0F1A]"
                    placeholder="hasan@ishlah.sch.id"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">
                    Kata Sandi
                  </label>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-amber-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#6B0F1A]"
                    placeholder="123"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">
                    Kelas yang Akan Diajar Hari Ini
                  </label>
                  <select
                    value={loginClass}
                    onChange={(e) => setLoginClass(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-amber-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#6B0F1A]"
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
                  className="w-full py-3 rounded-xl bg-[#6B0F1A] hover:bg-[#520A12] text-yellow-300 font-bold text-sm shadow-lg transition"
                >
                  Masuk ke Ruang Mengajar
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">
                    Nama Lengkap &amp; Gelar Mu&apos;allim
                  </label>
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-amber-300 bg-white"
                    placeholder="Contoh: Ust. Abdullah, S.Pd.I"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase mb-1">
                      Kode Guru
                    </label>
                    <input
                      type="text"
                      value={regCode}
                      onChange={(e) => setRegCode(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg border border-amber-300 bg-white"
                      placeholder="MLM-004"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase mb-1">
                      Kelas Ampuan
                    </label>
                    <select
                      value={regClass}
                      onChange={(e) => setRegClass(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg border border-amber-300 bg-white"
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
                  <label className="block text-xs font-bold uppercase mb-1">
                    Email Guru
                  </label>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-amber-300 bg-white"
                    placeholder="nama@ishlah.sch.id"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">
                    Kata Sandi
                  </label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-amber-300 bg-white"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#6B0F1A] hover:bg-[#520A12] text-yellow-300 font-bold text-sm shadow-lg transition"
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
  // DASHBOARD UTAMA PORTAL JUZ 2 (MERAH MARUN & KUNING)
  // ============================================================
  const filteredParts =
    selectedPart === 0
      ? SYLLABUS_JUZ_2
      : SYLLABUS_JUZ_2.filter((p) => p.part === selectedPart);

  return (
    <div className="min-h-screen bg-[#4A0404] text-amber-50 font-sans">
      {/* Header Atas */}
      <header className="bg-[#360308] border-b-2 border-yellow-400/60 sticky top-0 z-30 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-yellow-400 text-[#4A0404] font-black flex items-center justify-center text-lg shadow">
              J2
            </div>
            <div>
              <h1 className="text-base md:text-lg font-extrabold text-yellow-300 leading-tight">
                Portal Mengajar Metode Al-Ishlah — Juz 2
              </h1>
              <p className="text-xs text-amber-200/80">
                {currentUser.name} ({currentUser.code}) •{" "}
                <span className="text-yellow-300 font-semibold">
                  {currentUser.activeClass}
                </span>
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="px-3.5 py-1.5 rounded-lg bg-yellow-400/15 hover:bg-yellow-400 hover:text-[#4A0404] text-yellow-300 border border-yellow-400/40 text-xs font-bold transition"
          >
            Keluar / Ganti Guru
          </button>
        </div>

        {/* Navigasi 4 Menu Utama */}
        <div className="max-w-7xl mx-auto px-4 pb-3 flex flex-wrap gap-2">
          {[
            { id: "silabus", label: "1. Silabus Juz 2" },
            { id: "rpp", label: "2. RPP & Mengajar" },
            { id: "pdf", label: "3. Modul PDF Asli" },
            { id: "talaqqi", label: "4. Kontrol Talaqqi" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition ${
                activeTab === tab.id
                  ? "bg-yellow-400 text-[#4A0404] shadow-md"
                  : "bg-[#5C0A14] text-amber-100 hover:bg-[#7A101E] border border-yellow-400/20"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Konten Utama */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* TAB 1: SILABUS JUZ 2 */}
        {activeTab === "silabus" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#5C0A14] border border-yellow-400/30 rounded-2xl p-4">
              <div>
                <h2 className="text-lg font-extrabold text-yellow-300">
                  Pemetaan Silabus Al-Ishlah Juz 2 (Hal. 1–48)
                </h2>
                <p className="text-xs text-amber-200/80">
                  Klik salah satu halaman untuk membuka panduan RPP &amp; Mengajar.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setSelectedPart(0)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    selectedPart === 0
                      ? "bg-yellow-400 text-[#4A0404]"
                      : "bg-[#3D040A] text-amber-100"
                  }`}
                >
                  Semua Bagian
                </button>
                {SYLLABUS_JUZ_2.map((p) => (
                  <button
                    key={p.part}
                    onClick={() => setSelectedPart(p.part)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                      selectedPart === p.part
                        ? "bg-yellow-400 text-[#4A0404]"
                        : "bg-[#3D040A] text-amber-100"
                    }`}
                  >
                    Bagian {p.part} ({p.range})
                  </button>
                ))}
              </div>
            </div>

            {filteredParts.map((section) => (
              <div
                key={section.part}
                className="bg-[#5C0A14]/90 border border-yellow-400/30 rounded-2xl overflow-hidden shadow-xl"
              >
                <div className="bg-gradient-to-r from-[#7A101E] to-[#520A12] px-5 py-3.5 border-b border-yellow-400/30 flex flex-wrap justify-between items-center gap-2">
                  <h3 className="font-extrabold text-yellow-300 text-sm md:text-base">
                    {section.title}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-yellow-400 text-[#4A0404] text-xs font-bold">
                    {section.range}
                  </span>
                </div>
                <div className="p-4 grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {section.items.map((item) => (
                    <div
                      key={item.page}
                      onClick={() => {
                        setSelectedPageObj(item);
                        setActiveTab("rpp");
                      }}
                      className="cursor-pointer bg-[#FFFBEB] text-[#4A0404] hover:ring-2 hover:ring-yellow-400 rounded-xl p-4 transition flex flex-col justify-between shadow"
                    >
                      <div>
                        <span className="inline-block px-2 py-0.5 rounded bg-[#6B0F1A] text-yellow-300 text-[11px] font-bold mb-2">
                          Halaman {item.page}
                        </span>
                        <h4 className="font-extrabold text-sm mb-1.5">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#6B0F1A]/90 leading-relaxed">
                          {item.focus}
                        </p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-amber-200 text-[11px] font-bold text-[#8A1522]">
                        Buka Panduan RPP →
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: RPP & MENGAJAR */}
        {activeTab === "rpp" && (
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#5C0A14] border border-yellow-400/30 rounded-2xl p-4 max-h-[75vh] overflow-y-auto">
              <h3 className="text-sm font-extrabold text-yellow-300 mb-3">
                Pilih Halaman Juz 2
              </h3>
              <div className="space-y-1.5">
                {SYLLABUS_JUZ_2.flatMap((s) => s.items).map((item) => (
                  <button
                    key={item.page}
                    onClick={() => setSelectedPageObj(item)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition ${
                      selectedPageObj.page === item.page
                        ? "bg-yellow-400 text-[#4A0404] font-bold"
                        : "bg-[#3D040A]/70 text-amber-100 hover:bg-[#7A101E]"
                    }`}
                  >
                    <span className="font-bold mr-1.5">Hal. {item.page}</span> —{" "}
                    {item.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 bg-[#FFFBEB] text-[#4A0404] rounded-2xl p-6 border-2 border-yellow-400 shadow-xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200 pb-4">
                <div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#6B0F1A] text-yellow-300 text-xs font-bold">
                    Halaman {selectedPageObj.page} • Juz 2
                  </span>
                  <h2 className="text-2xl font-extrabold mt-2">
                    {selectedPageObj.title}
                  </h2>
                </div>
                <button
                  onClick={() => setActiveTab("pdf")}
                  className="px-4 py-2 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-[#4A0404] font-bold text-xs shadow"
                >
                  Buka Modul PDF Asli →
                </button>
              </div>

              <div className="bg-amber-100/70 border border-amber-300 rounded-xl p-4">
                <h4 className="text-xs font-extrabold uppercase tracking-wide text-[#6B0F1A] mb-1">
                  Fokus Materi &amp; Pokok Bahasan
                </h4>
                <p className="text-sm leading-relaxed">{selectedPageObj.focus}</p>
              </div>

              <div>
                <h4 className="text-sm font-extrabold text-[#6B0F1A] mb-2">
                  Alur Mengajar Standar Metode Al-Ishlah (Talaqqi)
                </h4>
                <ol className="list-decimal list-inside space-y-2 text-sm">
                  <li>
                    <strong>Pembukaan (5 menit):</strong> Salam, doa pembuka, dan
                    muroja&apos;ah singkat materi halaman sebelumnya.
                  </li>
                  <li>
                    <strong>Talqin Mu&apos;allim (10 menit):</strong> Guru mencontohkan
                    bacaan pada Modul PDF Asli halaman {selectedPageObj.page} dengan
                    suara jelas; santri menyimak dan menirukan bersama-sama.
                  </li>
                  <li>
                    <strong>Latihan Klasikal &amp; Individu (20 menit):</strong>{" "}
                    Pengulangan minimal 3 kali per baris latihan, dilanjutkan setoran
                    talaqqi satu per satu.
                  </li>
                  <li>
                    <strong>Evaluasi &amp; Pencatatan (10 menit):</strong> Catat
                    kelancaran santri pada tab <em>Kontrol Talaqqi</em> sebelum
                    menutup kelas dengan doa.
                  </li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MODUL PDF ASLI (GOOGLE DRIVE) */}
        {activeTab === "pdf" && (
          <div className="space-y-4">
            <div className="bg-[#5C0A14] border border-yellow-400/30 rounded-2xl p-4">
              <h2 className="text-lg font-extrabold text-yellow-300 mb-1">
                Modul PDF Asli — Metode Al-Ishlah Juz 2 (Google Drive)
              </h2>
              <p className="text-xs text-amber-200/80 mb-3">
                Tempel tautan berbagi Google Drive PDF Juz 2 di bawah ini (pastikan akses
                file diatur ke <em>Siapa saja yang memiliki link</em>).
              </p>
              <form onSubmit={handleSavePdfUrl} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  value={pdfInput}
                  onChange={(e) => setPdfInput(e.target.value)}
                  placeholder="https://drive.google.com/file/d/ID_FILE_ANDA/preview"
                  className="flex-1 px-3.5 py-2 rounded-xl bg-[#FFFBEB] text-[#4A0404] text-xs font-medium border border-yellow-400"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-[#4A0404] text-xs font-bold shadow"
                >
                  Simpan &amp; Muat PDF
                </button>
              </form>
            </div>

            <div className="bg-[#360308] border-2 border-yellow-400/50 rounded-2xl overflow-hidden shadow-2xl h-[75vh]">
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
          <div className="bg-[#FFFBEB] text-[#4A0404] rounded-2xl p-6 border-2 border-yellow-400 shadow-xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-[#6B0F1A]">
                  Kontrol Talaqqi Santri — {currentUser.activeClass}
                </h2>
                <p className="text-xs text-[#6B0F1A]/80">
                  Data tersimpan otomatis di peramban (localStorage).
                </p>
              </div>
              <form onSubmit={handleAddStudent} className="flex gap-2">
                <input
                  type="text"
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  placeholder="Nama santri baru..."
                  className="px-3 py-2 rounded-lg border border-amber-300 bg-white text-xs"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#6B0F1A] text-yellow-300 text-xs font-bold"
                >
                  + Tambah
                </button>
              </form>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#6B0F1A] text-yellow-300 text-xs uppercase">
                    <th className="p-3 rounded-tl-lg">Nama Santri</th>
                    <th className="p-3">Kelas</th>
                    <th className="p-3">Halaman Juz 2 (1–48)</th>
                    <th className="p-3 rounded-tr-lg">Status Talaqqi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-200">
                  {students.map((s) => (
                    <tr key={s.id} className="hover:bg-amber-100/50">
                      <td className="p-3 font-bold">{s.name}</td>
                      <td className="p-3 text-xs">{s.className}</td>
                      <td className="p-3">
                        <input
                          type="number"
                          min="1"
                          max="48"
                          value={s.page}
                          onChange={(e) =>
                            updateStudent(s.id, "page", Number(e.target.value))
                          }
                          className="w-20 px-2 py-1 rounded border border-amber-300 bg-white text-xs font-bold"
                        />
                      </td>
                      <td className="p-3">
                        <select
                          value={s.status}
                          onChange={(e) => updateStudent(s.id, "status", e.target.value)}
                          className="px-2.5 py-1 rounded border border-amber-300 bg-white text-xs font-semibold"
                        >
                          <option value="Lancar">Lancar</option>
                          <option value="Perlu Pengulangan">Perlu Pengulangan</option>
                          <option value="Belum Talaqqi">Belum Talaqqi</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Notifikasi Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 bg-yellow-400 text-[#4A0404] px-4 py-3 rounded-xl font-bold text-xs shadow-2xl border-2 border-[#4A0404]">
          {toast}
        </div>
      )}
    </div>
  );
}