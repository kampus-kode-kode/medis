import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ClipboardCheck, MessageSquare } from "lucide-react";
import Layout from "@/components/Layout";

const Evaluation = () => {
  const [namaPasien, setNamaPasien] = useState("");
  const [nyeri, setNyeri] = useState(3);
  const [kelelahan, setKelelahan] = useState(3);
  const [keterlibatan, setKeterlibatan] = useState("");
  const [catatan, setCatatan] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!namaPasien) {
      alert("Harap masukkan nama pasien.");
      return;
    }

    const phoneNumber = "6283841241297"; // Nomor WA tujuan yang sudah ditentukan

    // Format pesan untuk WhatsApp
    const message = `*LAPORAN EVALUASI TERAPI*%0A` +
      `*Music Movement Therapy*%0A` +
      `------------------------------------------%0A` +
      `*Nama Pasien:* ${namaPasien}%0A` +
      `*Tingkat Nyeri:* ${nyeri}/10%0A` +
      `*Tingkat Kelelahan:* ${kelelahan}/10%0A` +
      `*Keterlibatan Pasien:* ${keterlibatan || "Tidak diisi"}%0A` +
      `*Catatan Perawat:* ${catatan || "-"}%0A` +
      `------------------------------------------%0A` +
      `_Laporan ini dikirim otomatis dari sistem_`;

    // Kirim langsung ke nomor tujuan
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, "_blank");

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Layout>
        <div className="container max-w-lg py-16 text-center">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4 border border-emerald-200">
              <ClipboardCheck size={32} className="text-emerald-600" />
            </div>
            <h1 className="text-2xl font-bold mb-3 text-gray-900">Evaluasi Terkirim</h1>
            <p className="text-muted-foreground mb-8 px-4">Laporan evaluasi untuk pasien *${namaPasien}* telah dikirim ke nomor WhatsApp perawat.</p>

            <div className="border border-gray-100 rounded-2xl text-left mb-8 bg-white p-6 shadow-sm">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Ringkasan Laporan</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-muted-foreground">Pasien</span><span className="font-semibold text-foreground">{namaPasien}</span></div>
                <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-muted-foreground">Nyeri</span><span className="font-semibold text-foreground">{nyeri}/10</span></div>
                <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-muted-foreground">Kelelahan</span><span className="font-semibold text-foreground">{kelelahan}/10</span></div>
                <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-muted-foreground">Keterlibatan</span><span className="font-semibold text-foreground">{keterlibatan || "-"}</span></div>
              </div>
            </div>

            <Link
              to="/"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
            >
              Kembali ke Beranda <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container max-w-2xl py-8 md:py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-2 text-gray-900">Evaluasi Sesi</h1>
          <p className="text-gray-500 mb-8">Data evaluasi akan langsung dikirimkan ke nomor WhatsApp yang terdaftar.</p>

          <div className="space-y-6">
            {/* Input Nama Pasien */}
            <div className="p-6 border border-gray-100 rounded-2xl bg-white shadow-sm">
              <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-tight text-[11px]">Identitas Pasien</label>
              <input
                type="text"
                value={namaPasien}
                onChange={(e) => setNamaPasien(e.target.value)}
                placeholder="Masukkan nama lengkap pasien..."
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 text-foreground text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all placeholder:text-gray-300"
              />
            </div>

            {/* Nyeri Slider */}
            <div className="p-6 border border-gray-100 rounded-2xl bg-white shadow-sm">
              <label className="block text-sm font-bold text-gray-700 mb-4 uppercase tracking-tight text-[11px]">
                Skala Nyeri Pasien: <span className="text-blue-600 text-base">{nyeri}/10</span>
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={nyeri}
                onChange={(e) => setNyeri(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer accent-blue-600 bg-gray-100"
              />
              <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-3 uppercase">
                <span>Nyaman</span>
                <span>Nyeri Berat</span>
              </div>
            </div>

            {/* Kelelahan Slider */}
            <div className="p-6 border border-gray-100 rounded-2xl bg-white shadow-sm">
              <label className="block text-sm font-bold text-gray-700 mb-4 uppercase tracking-tight text-[11px]">
                Skala Kelelahan: <span className="text-blue-600 text-base">{kelelahan}/10</span>
              </label>
              <input
                type="range"
                min="0"
                max="10"
                value={kelelahan}
                onChange={(e) => setKelelahan(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer accent-blue-600 bg-gray-100"
              />
              <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-3 uppercase">
                <span>Segar</span>
                <span>Sangat Lelah</span>
              </div>
            </div>

            {/* Keterlibatan Dropdown */}
            <div className="p-6 border border-gray-100 rounded-2xl bg-white shadow-sm">
              <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-tight text-[11px]">Respon Keterlibatan</label>
              <select
                value={keterlibatan}
                onChange={(e) => setKeterlibatan(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 text-foreground text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none"
              >
                <option value="">Pilih respon pasien</option>
                <option value="Aktif">Aktif — Berpartisipasi penuh</option>
                <option value="Cukup Aktif">Cukup Aktif — Berpartisipasi sebagian</option>
                <option value="Pasif">Pasif — Bantuan penuh dari perawat</option>
                <option value="Menolak">Menolak — Pasien menolak tindakan</option>
              </select>
            </div>

            {/* Catatan Perawat */}
            <div className="p-6 border border-gray-100 rounded-2xl bg-white shadow-sm">
              <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-tight text-[11px]">Observasi Tambahan</label>
              <textarea
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder="Tuliskan respon khusus atau catatan penting lainnya..."
                rows={4}
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 text-foreground text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none transition-all placeholder:text-gray-300"
              />
            </div>

            {/* Tombol Kirim */}
            <div className="text-center pt-4">
              <button
                onClick={handleSubmit}
                className="w-full flex items-center justify-center gap-3 px-10 py-5 rounded-2xl bg-emerald-600 text-white font-black uppercase tracking-widest text-xs hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 active:scale-[0.98]"
              >
                <MessageSquare size={18} fill="currentColor" /> Kirim Laporan ke WA
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Evaluation;