import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Database,
  Eye,
  FileBarChart,
  GraduationCap,
  Home,
  Layers3,
  Menu,
  Pencil,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Star,
  Target,
  User,
  UserCheck,
  Users,
  X,
} from "lucide-react";

const employees = [
  {
    id: 1,
    name: "Rudi Santoso",
    nip: "19870512 201001 1 001",
    position: "Kepala Museum",
    unit: "Pimpinan",
    assessedUnits: 8,
    score: 82.4,
    gap: 12.3,
    status: "Selesai",
  },
  {
    id: 2,
    name: "Dewi Lestari",
    nip: "19910203 201503 2 002",
    position: "Kurator Koleksi",
    unit: "Kurasi",
    assessedUnits: 10,
    score: 78.6,
    gap: 16.8,
    status: "Selesai",
  },
  {
    id: 3,
    name: "Agus Prasetyo",
    nip: "19900421 201903 1 004",
    position: "Konservator",
    unit: "Koleksi",
    assessedUnits: 9,
    score: 75.2,
    gap: 20.5,
    status: "Proses",
  },
  {
    id: 4,
    name: "Siti Rahmawati",
    nip: "19930617 202012 2 005",
    position: "Edukator Museum",
    unit: "Edukasi",
    assessedUnits: 7,
    score: 72.1,
    gap: 24.3,
    status: "Proses",
  },
  {
    id: 5,
    name: "Budi Hermanto",
    nip: "19881102 201402 1 003",
    position: "Staf Layanan Pengunjung",
    unit: "Layanan",
    assessedUnits: 6,
    score: 70.3,
    gap: 27.1,
    status: "Belum Dinilai",
  },
];

const skkniRows = [
  {
    id: "UK.01",
    parent: true,
    unit: "UK.01 Mengelola Koleksi Geologi",
    code: "UK.MG.01",
    self: 78,
    boss: 82,
    peer: 80,
    sub: 76,
    visitor: 74,
    final: 79.3,
    gap: 10.7,
    status: "Kompeten",
  },
  {
    id: "E1.1",
    unit: "E1.1 Inventarisasi Koleksi Geologi",
    code: "E1.1",
    self: 80,
    boss: 84,
    peer: 82,
    sub: 78,
    visitor: 76,
    final: 81.2,
    gap: 8.8,
    status: "Kompeten",
  },
  {
    id: "E1.2",
    unit: "E1.2 Dokumentasi & Katalogisasi Koleksi",
    code: "E1.2",
    self: 76,
    boss: 80,
    peer: 78,
    sub: 74,
    visitor: 72,
    final: 76.2,
    gap: 13.8,
    status: "Kompeten",
  },
  {
    id: "E1.3",
    unit: "E1.3 Penyimpanan & Preservasi Koleksi",
    code: "E1.3",
    self: 78,
    boss: 82,
    peer: 80,
    sub: 74,
    visitor: 70,
    final: 76.8,
    gap: 13.2,
    status: "Perlu Pengembangan",
  },
  {
    id: "UK.02",
    parent: true,
    unit: "UK.02 Layanan & Edukasi Museum",
    code: "UK.MG.02",
    self: 74,
    boss: 78,
    peer: 76,
    sub: 72,
    visitor: 70,
    final: 74.2,
    gap: 18.8,
    status: "Perlu Pengembangan",
  },
  {
    id: "E2.1",
    unit: "E2.1 Perencanaan Program Edukasi",
    code: "E2.1",
    self: 72,
    boss: 76,
    peer: 74,
    sub: 70,
    visitor: 68,
    final: 72.6,
    gap: 17.4,
    status: "Perlu Pengembangan",
  },
  {
    id: "E2.2",
    unit: "E2.2 Pelaksanaan Tur & Edukasi",
    code: "E2.2",
    self: 74,
    boss: 80,
    peer: 76,
    sub: 72,
    visitor: 70,
    final: 74.8,
    gap: 15.2,
    status: "Perlu Pengembangan",
  },
  {
    id: "E2.3",
    unit: "E2.3 Evaluasi Kepuasan Pengunjung",
    code: "E2.3",
    self: 76,
    boss: 78,
    peer: 74,
    sub: 74,
    visitor: 72,
    final: 75.2,
    gap: 14.8,
    status: "Kompeten",
  },
];

const competencyOptions = [
  "UK.01 Mengelola Koleksi Geologi",
  "UK.02 Layanan & Edukasi Museum",
  "UK.03 Konservasi & Perawatan Koleksi",
  "UK.04 Pengelolaan Pameran Geologi",
];

const navItems = [
  { key: "dashboard", label: "Dashboard", icon: Home },
  { key: "pegawai", label: "Data Pegawai", icon: Users },
  { key: "jabatan", label: "Jabatan & Unit Kerja", icon: Briefcase },
  { key: "skkni", label: "Master SKKNI", icon: BookOpen },
  { key: "kuk", label: "Elemen & KUK", icon: Layers3 },
  { key: "form", label: "Form Penilaian 360 berbasis SKKNI", icon: ClipboardCheck },
  { key: "hasil", label: "Hasil Penilaian", icon: BarChart3 },
  { key: "gap", label: "Gap Kompetensi", icon: Target },
  { key: "pelatihan", label: "Rekomendasi Pelatihan", icon: GraduationCap },
  { key: "laporan", label: "Laporan", icon: FileBarChart },
];

const weights = [
  { label: "Atasan", value: 30, color: "bg-emerald-500" },
  { label: "Rekan Kerja", value: 20, color: "bg-indigo-500" },
  { label: "Bawahan", value: 20, color: "bg-orange-500" },
  { label: "Diri Sendiri", value: 20, color: "bg-blue-500" },
  { label: "Pengunjung/Mitra", value: 10, color: "bg-teal-500" },
];

function Badge({ children, tone = "blue" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700 ring-blue-100",
    green: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    orange: "bg-orange-50 text-orange-700 ring-orange-100",
    red: "bg-red-50 text-red-700 ring-red-100",
    purple: "bg-purple-50 text-purple-700 ring-purple-100",
    gray: "bg-slate-50 text-slate-700 ring-slate-100",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${tones[tone]}`}>
      {children}
    </span>
  );
}

function Button({ children, variant = "primary", className = "", onClick }) {
  const styles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
    secondary: "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50",
    ghost: "text-slate-600 hover:bg-slate-100",
    green: "bg-emerald-600 text-white hover:bg-emerald-700",
  };
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

function SelectBox({ label, value }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-slate-600">{label}</span>
      <button className="flex w-full min-w-[170px] items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-sm text-slate-700 hover:border-blue-300 hover:bg-blue-50/30">
        {value}
        <ChevronDown size={16} />
      </button>
    </label>
  );
}

function StatCard({ icon: Icon, title, value, sub, tone = "blue", onClick }) {
  const toneClass = {
    blue: "bg-blue-600",
    green: "bg-emerald-600",
    purple: "bg-purple-600",
    orange: "bg-orange-500",
    teal: "bg-teal-600",
  }[tone];
  return (
    <button onClick={onClick} className="group rounded-2xl bg-white p-4 text-left shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center gap-4">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white ${toneClass}`}>
          <Icon size={25} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-slate-500">{title}</p>
          <p className="mt-0.5 text-2xl font-black text-slate-900">{value}</p>
          <p className="text-xs text-slate-500">{sub}</p>
        </div>
      </div>
      <p className="mt-3 text-right text-xs font-bold text-blue-600 opacity-80 group-hover:opacity-100">Lihat Detail →</p>
    </button>
  );
}

function ProgressCircle({ value, label, tone = "blue" }) {
  const colors = {
    blue: "text-blue-600",
    green: "text-emerald-600",
    orange: "text-orange-500",
    purple: "text-purple-600",
    teal: "text-teal-600",
  };
  return (
    <button className="rounded-2xl bg-white p-4 text-center shadow-sm ring-1 ring-slate-200 hover:bg-blue-50/40">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 ring-8 ring-slate-50">
        <span className={`text-lg font-black ${colors[tone]}`}>{value}</span>
      </div>
      <p className="mt-3 text-sm font-bold text-slate-800">{label}</p>
      <p className="text-xs text-slate-500">Klik untuk detail</p>
    </button>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4">
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-3xl rounded-3xl bg-white p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-900">{title}</h2>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-slate-100">
            <X size={20} />
          </button>
        </div>
        {children}
      </motion.div>
    </div>
  );
}

export default function MuseumGeologySKKNI360Prototype() {
  const [active, setActive] = useState("dashboard");
  const [tab, setTab] = useState("overview");
  const [selectedEmployee, setSelectedEmployee] = useState(employees[0]);
  const [modal, setModal] = useState(null);
  const [assessor, setAssessor] = useState("Atasan");
  const [unit, setUnit] = useState(competencyOptions[0]);
  const [search, setSearch] = useState("");

  const filteredEmployees = useMemo(() => {
    return employees.filter((e) => `${e.name} ${e.position} ${e.unit}`.toLowerCase().includes(search.toLowerCase()));
  }, [search]);

  const finalScore = (row) => ((row.boss * 0.3) + (row.peer * 0.2) + (row.sub * 0.2) + (row.self * 0.2) + (row.visitor * 0.1)).toFixed(1);

  const openDetail = (employee) => {
    setSelectedEmployee(employee);
    setModal("detail");
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <aside className="fixed left-0 top-0 z-30 h-full w-72 bg-[#f4efe5] shadow-xl">
        <div className="bg-slate-900 p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-700">
              <Layers3 />
            </div>
            <div>
              <p className="text-xl font-black leading-5">MUSEUM<br />GEOLOGI</p>
              <p className="mt-1 text-[10px] tracking-[0.25em] text-slate-300">BADAN GEOLOGI</p>
            </div>
          </div>
        </div>
        <nav className="space-y-1 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.key;
            return (
              <button
                key={item.key}
                onClick={() => {
                  setActive(item.key);
                  if (item.key === "form") setTab("form");
                  if (item.key === "hasil") setTab("hasil");
                  if (item.key === "dashboard") setTab("overview");
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                  isActive ? "bg-blue-600 text-white shadow" : "text-slate-700 hover:bg-white/80"
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 h-40 overflow-hidden bg-gradient-to-t from-stone-800 to-stone-500 p-4 text-white">
          <div className="mt-8 rounded-3xl bg-white/10 p-4 backdrop-blur">
            <p className="text-sm font-bold">Prototype Interaktif</p>
            <p className="mt-1 text-xs text-white/80">SKKNI menjadi dasar indikator, 360° menjadi sumber penilaiannya.</p>
          </div>
        </div>
      </aside>

      <main className="ml-72 min-h-screen">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 px-7 py-4 backdrop-blur">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="rounded-xl p-2 hover:bg-slate-100"><Menu /></button>
              <div>
                <h1 className="text-2xl font-black tracking-tight">Dashboard Penilaian Kompetensi SDM</h1>
                <p className="text-sm text-slate-500">Penilaian 360 Degree berbasis Unit Kompetensi, Elemen, dan KUK SKKNI Museum Geologi</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button onClick={() => { setActive("form"); setTab("form"); }}>
                <Target size={17} /> Mulai Penilaian SKKNI 360°
              </Button>
              <button className="rounded-xl border border-slate-200 bg-white p-2 hover:bg-slate-50"><Settings size={18} /></button>
              <div className="flex items-center gap-2 rounded-2xl bg-slate-50 px-3 py-2 ring-1 ring-slate-200">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-700"><User size={18} /></div>
                <div className="hidden text-sm md:block">
                  <p className="font-bold">Admin Sistem</p>
                  <p className="text-xs text-slate-500">Administrator</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="p-7">
          <div className="mb-5 flex flex-wrap gap-2">
            {[
              ["overview", "Overview"],
              ["form", "Form Penilaian"],
              ["hasil", "Hasil & Gap"],
              ["laporan", "Laporan"],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`rounded-xl px-4 py-2 text-sm font-bold transition ${tab === key ? "bg-blue-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"}`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === "overview" && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
                <StatCard icon={Users} title="Total Pegawai" value="128" sub="Orang" tone="blue" onClick={() => setModal("pegawai")} />
                <StatCard icon={BookOpen} title="Unit SKKNI Aktif" value="86" sub="Unit Kompetensi" tone="green" onClick={() => setActive("skkni")} />
                <StatCard icon={ClipboardCheck} title="Rata-rata Nilai 360°" value="78,45" sub="Baik" tone="purple" onClick={() => setTab("hasil")} />
                <StatCard icon={Target} title="Rata-rata Gap" value="18,7%" sub="Perlu Pengembangan" tone="orange" onClick={() => setTab("hasil")} />
                <StatCard icon={CheckCircle2} title="Penilaian Selesai" value="62%" sub="80 / 128 Pegawai" tone="teal" onClick={() => setTab("hasil")} />
              </div>

              <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <div className="grid gap-4 lg:grid-cols-6">
                  <SelectBox label="Periode Penilaian" value="Januari – Juni 2024" />
                  <SelectBox label="Unit Kerja" value="Semua Unit Kerja" />
                  <SelectBox label="Jabatan" value="Semua Jabatan" />
                  <SelectBox label="Unit Kompetensi SKKNI" value="Semua Unit" />
                  <SelectBox label="Elemen Kompetensi" value="Semua Elemen" />
                  <div className="flex items-end gap-2">
                    <Button className="w-full"><Search size={16} /> Filter</Button>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
                <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-black">Matriks Penilaian 360° Berdasarkan SKKNI</h2>
                      <p className="text-sm text-slate-500">Setiap Unit Kompetensi, Elemen, dan KUK SKKNI dinilai oleh multi-assessor.</p>
                    </div>
                    <Button variant="green"><Database size={16} /> Export Excel</Button>
                  </div>
                  <div className="overflow-hidden rounded-2xl border border-slate-200">
                    <table className="w-full min-w-[900px] text-left text-sm">
                      <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                        <tr>
                          <th className="px-4 py-3">Unit / Elemen / KUK SKKNI</th>
                          <th className="px-4 py-3">Kode</th>
                          <th className="px-4 py-3">Self 20%</th>
                          <th className="px-4 py-3">Atasan 30%</th>
                          <th className="px-4 py-3">Rekan 20%</th>
                          <th className="px-4 py-3">Bawahan 20%</th>
                          <th className="px-4 py-3">Mitra 10%</th>
                          <th className="px-4 py-3">Nilai Akhir</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {skkniRows.map((row) => (
                          <tr key={row.id} className={row.parent ? "bg-blue-50/50 font-bold" : "hover:bg-slate-50"}>
                            <td className="px-4 py-3">{row.unit}</td>
                            <td className="px-4 py-3 text-slate-500">{row.code}</td>
                            <td className="px-4 py-3">{row.self}</td>
                            <td className="px-4 py-3">{row.boss}</td>
                            <td className="px-4 py-3">{row.peer}</td>
                            <td className="px-4 py-3">{row.sub}</td>
                            <td className="px-4 py-3">{row.visitor}</td>
                            <td className="px-4 py-3 font-black">{finalScore(row)}</td>
                            <td className="px-4 py-3"><Badge tone={row.status === "Kompeten" ? "green" : "orange"}>{row.status}</Badge></td>
                            <td className="px-4 py-3">
                              <div className="flex gap-2">
                                <button onClick={() => setModal("skkni")} className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"><Eye size={16} /></button>
                                <button onClick={() => { setTab("form"); setUnit(row.unit); }} className="rounded-lg p-2 text-indigo-600 hover:bg-indigo-50"><Pencil size={16} /></button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                    <h2 className="mb-4 text-lg font-black">Skema Integrasi SKKNI + 360°</h2>
                    <div className="space-y-3">
                      {[
                        [BookOpen, "Pilih Unit Kompetensi SKKNI"],
                        [ClipboardCheck, "Isi penilaian oleh multi-assessor"],
                        [BarChart3, "Hitung bobot 360° per item"],
                        [Target, "Analisis gap kompetensi"],
                        [GraduationCap, "Rekomendasi pelatihan"],
                      ].map(([Icon, text], idx) => (
                        <button key={text} onClick={() => idx === 1 ? setTab("form") : idx === 3 ? setTab("hasil") : null} className="flex w-full items-center gap-3 rounded-2xl bg-slate-50 p-3 text-left hover:bg-blue-50">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white"><Icon size={18} /></div>
                          <p className="text-sm font-bold">{idx + 1}. {text}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                    <h2 className="mb-4 text-lg font-black">Bobot Penilaian 360°</h2>
                    <div className="grid grid-cols-2 gap-3">
                      {weights.map((w) => (
                        <button key={w.label} className="rounded-2xl bg-slate-50 p-3 text-left hover:bg-slate-100">
                          <div className={`mb-2 h-2 rounded-full ${w.color}`} style={{ width: `${Math.max(w.value * 2, 35)}%` }} />
                          <p className="text-xs font-semibold text-slate-500">{w.label}</p>
                          <p className="text-lg font-black text-slate-900">{w.value}%</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <EmployeeTable employees={filteredEmployees} search={search} setSearch={setSearch} openDetail={openDetail} setTab={setTab} />
            </motion.div>
          )}

          {tab === "form" && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid gap-6 xl:grid-cols-[1fr_380px]">
              <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-black">Form Penilaian 360° Berbasis SKKNI</h2>
                    <p className="text-sm text-slate-500">Pilih pegawai, sumber penilai, lalu isi skor untuk Unit Kompetensi / Elemen / KUK SKKNI.</p>
                  </div>
                  <Button onClick={() => setModal("saved")}><CheckCircle2 size={16} /> Simpan Penilaian</Button>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-slate-600">Pegawai Dinilai</span>
                    <select value={selectedEmployee.id} onChange={(e) => setSelectedEmployee(employees.find(x => x.id === Number(e.target.value)))} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm">
                      {employees.map((e) => <option key={e.id} value={e.id}>{e.name} - {e.position}</option>)}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-slate-600">Sumber Penilai</span>
                    <select value={assessor} onChange={(e) => setAssessor(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm">
                      {weights.map((w) => <option key={w.label}>{w.label}</option>)}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-slate-600">Unit Kompetensi SKKNI</span>
                    <select value={unit} onChange={(e) => setUnit(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm">
                      {competencyOptions.map((u) => <option key={u}>{u}</option>)}
                    </select>
                  </label>
                </div>

                <div className="mt-6 space-y-4">
                  {[
                    ["E1.1", "Mampu melakukan inventarisasi koleksi geologi sesuai prosedur"],
                    ["E1.2", "Mampu melakukan dokumentasi dan katalogisasi koleksi secara akurat"],
                    ["E1.3", "Mampu menjaga penyimpanan dan preservasi koleksi geologi"],
                    ["KUK 1", "Ketepatan identifikasi jenis koleksi, kondisi, kode, dan lokasi penyimpanan"],
                    ["KUK 2", "Kelengkapan bukti dokumen, foto, label, dan catatan perubahan data"],
                  ].map(([code, item], idx) => (
                    <div key={code} className="rounded-2xl border border-slate-200 p-4 hover:border-blue-200 hover:bg-blue-50/20">
                      <div className="mb-3 flex items-start justify-between gap-4">
                        <div>
                          <Badge tone={idx < 3 ? "blue" : "purple"}>{code}</Badge>
                          <p className="mt-2 font-bold text-slate-800">{item}</p>
                        </div>
                        <select className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm">
                          <option>Skor 5 - Sangat Kompeten</option>
                          <option>Skor 4 - Kompeten</option>
                          <option>Skor 3 - Cukup Kompeten</option>
                          <option>Skor 2 - Kurang Kompeten</option>
                          <option>Skor 1 - Belum Kompeten</option>
                        </select>
                      </div>
                      <textarea className="min-h-[70px] w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-blue-300" placeholder="Catatan bukti/observasi penilai berdasarkan SKKNI..." />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-5">
                <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                  <h3 className="text-lg font-black">Ringkasan Penilaian</h3>
                  <div className="mt-4 rounded-2xl bg-blue-50 p-4">
                    <p className="text-xs font-semibold text-blue-700">Pegawai</p>
                    <p className="font-black text-slate-900">{selectedEmployee.name}</p>
                    <p className="text-sm text-slate-600">{selectedEmployee.position} • {selectedEmployee.unit}</p>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <ProgressCircle value="78" label="Skor Item" tone="blue" />
                    <ProgressCircle value="30%" label={assessor} tone="green" />
                  </div>
                </div>

                <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                  <h3 className="text-lg font-black">Prinsip Penggabungan</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    SKKNI digunakan sebagai <b>standar indikator kompetensi</b>. Metode 360° digunakan sebagai <b>sumber penilaian</b> dari atasan, rekan kerja, bawahan, diri sendiri, dan pengunjung/mitra.
                  </p>
                  <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
                    Nilai Akhir = Σ Nilai Penilai × Bobot 360° untuk setiap Unit / Elemen / KUK SKKNI.
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {tab === "hasil" && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="grid gap-4 md:grid-cols-5">
                <ProgressCircle value="78,6" label="Teknis" tone="blue" />
                <ProgressCircle value="76,2" label="Manajerial" tone="green" />
                <ProgressCircle value="74,1" label="Sosial Kultural" tone="orange" />
                <ProgressCircle value="82,5" label="Integritas" tone="purple" />
                <ProgressCircle value="79,3" label="Pelayanan Publik" tone="teal" />
              </div>
              <EmployeeTable employees={filteredEmployees} search={search} setSearch={setSearch} openDetail={openDetail} setTab={setTab} />
              <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <h2 className="text-xl font-black">Rekomendasi Pengembangan Berdasarkan Gap SKKNI</h2>
                <div className="mt-5 grid gap-4 md:grid-cols-3">
                  {[
                    [GraduationCap, "Pelatihan Kurasi Koleksi", "Gap tertinggi pada dokumentasi dan preservasi koleksi.", "Teknis"],
                    [Users, "Workshop Layanan Pengunjung", "Peningkatan komunikasi, edukasi, dan pelayanan publik.", "Sosial"],
                    [ShieldCheck, "Coaching Kepemimpinan", "Penguatan pengambilan keputusan dan pembinaan tim.", "Manajerial"],
                  ].map(([Icon, title, desc, tag]) => (
                    <button key={title} onClick={() => setModal("training")} className="rounded-3xl border border-slate-200 bg-white p-5 text-left hover:border-blue-300 hover:bg-blue-50/30">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white"><Icon /></div>
                        <div>
                          <h3 className="font-black">{title}</h3>
                          <Badge tone="blue">{tag}</Badge>
                        </div>
                      </div>
                      <p className="mt-3 text-sm text-slate-600">{desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {tab === "laporan" && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-black">Laporan Penilaian Kompetensi SDM</h2>
                    <p className="mt-2 text-slate-600">Contoh laporan hasil penilaian 360° berbasis SKKNI untuk pegawai Museum Geologi.</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="secondary"><FileBarChart size={16} /> Preview PDF</Button>
                    <Button><Database size={16} /> Export Excel</Button>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-4">
                  <div className="rounded-2xl bg-blue-50 p-4 ring-1 ring-blue-100">
                    <p className="text-xs font-semibold text-blue-700">Nama Pegawai</p>
                    <p className="mt-1 font-black text-slate-900">Dewi Lestari</p>
                    <p className="text-sm text-slate-600">Kurator Koleksi</p>
                  </div>
                  <div className="rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-100">
                    <p className="text-xs font-semibold text-emerald-700">Unit Kerja</p>
                    <p className="mt-1 font-black text-slate-900">Kurasi</p>
                    <p className="text-sm text-slate-600">Museum Geologi</p>
                  </div>
                  <div className="rounded-2xl bg-purple-50 p-4 ring-1 ring-purple-100">
                    <p className="text-xs font-semibold text-purple-700">Nilai Akhir 360°</p>
                    <p className="mt-1 text-2xl font-black text-slate-900">78,6</p>
                    <p className="text-sm text-slate-600">Kategori: Baik</p>
                  </div>
                  <div className="rounded-2xl bg-orange-50 p-4 ring-1 ring-orange-100">
                    <p className="text-xs font-semibold text-orange-700">Gap Kompetensi</p>
                    <p className="mt-1 text-2xl font-black text-slate-900">16,8%</p>
                    <p className="text-sm text-slate-600">Perlu pengembangan</p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-black">Matriks SKKNI dalam Laporan Penilaian</h3>
                    <p className="text-sm text-slate-500">SKKNI menjadi indikator kompetensi, sedangkan 360° menjadi sumber skor penilaian.</p>
                  </div>
                  <Badge tone="blue">Periode Januari – Juni 2024</Badge>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200">
                  <table className="w-full min-w-[1050px] text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                      <tr>
                        <th className="px-4 py-3">Kode Unit</th>
                        <th className="px-4 py-3">Unit Kompetensi SKKNI</th>
                        <th className="px-4 py-3">Elemen / KUK</th>
                        <th className="px-4 py-3">Self 20%</th>
                        <th className="px-4 py-3">Atasan 30%</th>
                        <th className="px-4 py-3">Rekan 20%</th>
                        <th className="px-4 py-3">Bawahan 20%</th>
                        <th className="px-4 py-3">Mitra 10%</th>
                        <th className="px-4 py-3">Nilai Akhir</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Tindak Lanjut</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        ["UK.MG.01", "Mengelola Koleksi Geologi", "E1.1 Inventarisasi Koleksi Geologi", 80, 84, 82, 78, 76, "81,2", "Kompeten", "Pertahankan kinerja"],
                        ["UK.MG.01", "Mengelola Koleksi Geologi", "E1.2 Dokumentasi & Katalogisasi Koleksi", 76, 80, 78, 74, 72, "76,2", "Kompeten", "Peningkatan dokumentasi digital"],
                        ["UK.MG.01", "Mengelola Koleksi Geologi", "E1.3 Penyimpanan & Preservasi Koleksi", 78, 82, 80, 74, 70, "76,8", "Perlu Pengembangan", "Pelatihan preservasi koleksi"],
                        ["UK.MG.02", "Layanan & Edukasi Museum", "E2.1 Perencanaan Program Edukasi", 72, 76, 74, 70, 68, "72,6", "Perlu Pengembangan", "Workshop desain program edukasi"],
                        ["UK.MG.02", "Layanan & Edukasi Museum", "E2.2 Pelaksanaan Tur & Edukasi", 74, 80, 76, 72, 70, "74,8", "Perlu Pengembangan", "Coaching komunikasi publik"],
                        ["UK.MG.02", "Layanan & Edukasi Museum", "E2.3 Evaluasi Kepuasan Pengunjung", 76, 78, 74, 74, 72, "75,2", "Kompeten", "Perbaikan instrumen survei"],
                      ].map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-bold text-slate-700">{row[0]}</td>
                          <td className="px-4 py-3">{row[1]}</td>
                          <td className="px-4 py-3 font-semibold">{row[2]}</td>
                          <td className="px-4 py-3">{row[3]}</td>
                          <td className="px-4 py-3">{row[4]}</td>
                          <td className="px-4 py-3">{row[5]}</td>
                          <td className="px-4 py-3">{row[6]}</td>
                          <td className="px-4 py-3">{row[7]}</td>
                          <td className="px-4 py-3 font-black text-slate-900">{row[8]}</td>
                          <td className="px-4 py-3"><Badge tone={row[9] === "Kompeten" ? "green" : "orange"}>{row[9]}</Badge></td>
                          <td className="px-4 py-3 text-slate-600">{row[10]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
                <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                  <h3 className="text-xl font-black">Ringkasan Interpretasi Laporan</h3>
                  <div className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                    <p>
                      Berdasarkan hasil penilaian 360° berbasis SKKNI, pegawai memperoleh nilai akhir <b>78,6</b> dengan kategori <b>Baik</b>. Nilai tertinggi terdapat pada aspek inventarisasi koleksi geologi, sedangkan gap terbesar ditemukan pada layanan edukasi dan preservasi koleksi.
                    </p>
                    <p>
                      Rekomendasi pengembangan diarahkan pada pelatihan preservasi koleksi, peningkatan dokumentasi digital, workshop layanan pengunjung, serta coaching komunikasi publik untuk memperkuat pencapaian standar kompetensi SKKNI.
                    </p>
                  </div>
                </div>

                <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                  <h3 className="text-xl font-black">Format Laporan</h3>
                  <div className="mt-4 space-y-3">
                    {[
                      [FileBarChart, "Laporan Individu", "Nilai dan gap per pegawai"],
                      [BookOpen, "Laporan Matriks SKKNI", "Nilai per Unit, Elemen, dan KUK"],
                      [Target, "Laporan Gap", "Prioritas pelatihan SDM"],
                    ].map(([Icon, title, desc]) => (
                      <button key={title} onClick={() => setModal("report")} className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 p-4 text-left hover:border-blue-300 hover:bg-blue-50/30">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white"><Icon size={18} /></div>
                        <div>
                          <p className="font-black">{title}</p>
                          <p className="text-xs text-slate-500">{desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </section>
      </main>

      {modal === "detail" && (
        <Modal title={`Detail Penilaian: ${selectedEmployee.name}`} onClose={() => setModal(null)}>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-500">Jabatan</p>
              <p className="font-black">{selectedEmployee.position}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-500">Nilai 360°</p>
              <p className="font-black">{selectedEmployee.score}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-500">Gap Kompetensi</p>
              <p className="font-black">{selectedEmployee.gap}%</p>
            </div>
          </div>
          <div className="mt-5 rounded-2xl border border-slate-200 p-4">
            <h3 className="font-black">Interpretasi</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Pegawai telah dinilai berdasarkan indikator SKKNI. Nilai akhir diperoleh dari penggabungan skor self, atasan, rekan kerja, bawahan, dan pengunjung/mitra sesuai bobot 360°.
            </p>
          </div>
        </Modal>
      )}

      {modal && modal !== "detail" && (
        <Modal title="Notifikasi Prototype" onClose={() => setModal(null)}>
          <div className="rounded-2xl bg-blue-50 p-5 text-blue-900">
            <p className="font-bold">Tombol ini aktif sebagai simulasi klik.</p>
            <p className="mt-2 text-sm">Pada implementasi sistem asli, aksi ini dapat diarahkan ke halaman detail, simpan database, export laporan, atau generate rekomendasi pelatihan.</p>
          </div>
        </Modal>
      )}
    </div>
  );
}

function EmployeeTable({ employees, search, setSearch, openDetail, setTab }) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-black">Daftar Penilaian Pegawai</h2>
          <p className="text-sm text-slate-500">Ringkasan nilai 360° yang dihitung berdasarkan indikator SKKNI.</p>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
            <Search size={16} className="text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari pegawai..." className="w-44 bg-transparent text-sm outline-none" />
          </div>
          <Button variant="secondary"><Plus size={16} /> Tambah</Button>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Nama Pegawai</th>
              <th className="px-4 py-3">Jabatan</th>
              <th className="px-4 py-3">Unit Kerja</th>
              <th className="px-4 py-3">Unit Dinilai</th>
              <th className="px-4 py-3">Nilai 360°</th>
              <th className="px-4 py-3">Gap</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {employees.map((e) => (
              <tr key={e.id} className="hover:bg-slate-50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-700"><UserCheck size={17} /></div>
                    <div>
                      <p className="font-bold">{e.name}</p>
                      <p className="text-xs text-slate-500">{e.nip}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">{e.position}</td>
                <td className="px-4 py-3">{e.unit}</td>
                <td className="px-4 py-3">{e.assessedUnits} Unit</td>
                <td className="px-4 py-3 font-black">{e.score}</td>
                <td className="px-4 py-3">{e.gap}%</td>
                <td className="px-4 py-3">
                  <Badge tone={e.status === "Selesai" ? "green" : e.status === "Proses" ? "orange" : "red"}>{e.status}</Badge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button onClick={() => openDetail(e)} className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100">Lihat</button>
                    <button onClick={() => setTab("form")} className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100">Nilai</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
        <span>Menampilkan {employees.length} data pegawai</span>
        <div className="flex gap-1">
          {[1, 2, 3, 4].map((p) => <button key={p} className={`h-9 w-9 rounded-xl font-bold ${p === 1 ? "bg-blue-600 text-white" : "bg-white ring-1 ring-slate-200"}`}>{p}</button>)}
        </div>
      </div>
    </div>
  );
}
