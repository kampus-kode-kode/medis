import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, RotateCcw } from "lucide-react";
import Layout from "@/components/Layout";

const generalSteps = [
  { step: 1, title: "Waktu Pelaksanaan", desc: "Jelaskan prosedur dan waktu: tiap gerakan diulangi maksimal 5 kali atau tiap ekstremitas 15–20 menit (sesuai kondisi pasien) dan latihan dilakukan 2 kali sehari." },
  { step: 2, title: "Jaga Privasi", desc: "Lindungi privasi klien, perlihatkan hanya ekstremitas yang dilatih." },
  { step: 3, title: "Atur Posisi", desc: "Atur ketinggian tempat tidur senyaman mungkin (semi-Fowler atau supinasi)." },
  { step: 4, title: "Turunkan Pelindung", desc: "Rendahkan pelindung tempat tidur senyaman mungkin pada sisi yang akan dilatih." },
  { step: 5, title: "Music Movement Therapy", desc: "Nyalakan musik instrumental dan mulai latihan ROM pada ekstremitas atas secara perlahan." },
  { step: 6, title: "Gerakan Perlahan", desc: "Lakukan gerakan perlahan-lahan maksimal 5 kali, sokong penuh gerakan dengan perlahan tapi jangan berbalik menjadi nyeri, lelah atau tertahan." },
];

const romMovements = [
  {
    step: 7,
    name: "Fleksi, Abduksi, dan Adduksi Bahu",
    instructions: [
      "Atur posisi tangan pasien di sisi tubuhnya",
      "Letakan satu tangan di atas siku pasien dan pegang tangan pasien dengan tangan lainnya",
      "Angkat lengan pasien pada posisi awal",
      "Abduksi dan aduksi bahu:",
      "Atur posisi lengan pasien di samping badannya",
      "Letakan satu tangan di atas siku dan pegang tangan pasien dengan tangan lainnya",
      "Gerakan tangan pasien menjauhi dari tubuhnya ke arah perawat",
      "Kembalikan ke posisi awal"
    ],
    gifUrl: "/assets/gifs/Fleksi Bahu.gif",
  },
  {
    step: 8,
    name: "Rotasi Bahu",
    instructions: [
      "Atur posisi lengan pasien menjauhi dari tubuh dengan siku menekuk",
      "Letakan satu tangan atas pasien dekat siku dan pegang tangan pasien dengan tangan lainnya",
      "Gerakan lengan bawah sampai menyentuh tempat tidur, telapak tangan menghadap ke atas",
      "Kembalikan ke posisi semula"
    ],
    gifUrl: "/assets/gifs/Rotasi Bahu.gif",
  },
  {
    step: 9,
    name: "Fleksi dan Ekstensi Siku",
    instructions: [
      "Atur lengan pasien menjauhi sisi tubuh klien dengan telapak tangan mengarah ke tubuh klien",
      "Letakan tangan di atas siku pasien dan pegang tangan pasien dengan tangan lain",
      "Tekuk siku pasien sehingga pasien mendekat ke bahu",
      "Kembalikan ke posisi semula"
    ],
    gifUrl: "/assets/gifs/Fleksi dan ekstensi siku.gif",
  },
  {
    step: 10,
    name: "Fleksi dan Ekstensi Pergelangan Tangan",
    instructions: [
      "Atur posisi lengan pasien menjauhi sisi tubuh dengan siku menekuk",
      "Pegang tangan pasien dengan satu tangan dan tangan lain memegang pergelangan tangan pasien",
      "Tekuk tangan pasien ke depan sejauh yang memungkinkan"
    ],
    gifUrl: "/assets/gifs/Fleksi dan ekstensi pergelangan tangan.gif",
  },
  {
    step: 11,
    name: "Fleksi dan Ekstensi Jari-jari",
    instructions: [
      "Pegang jari-jari pasien dengan satu tangan sementara tangan lain memegang lengan pasien",
      "Bengkokan jari-jari ke bawah",
      "Luruskan jari-jari kemudian dorong ke belakang",
      "Kembalikan ke posisi awal"
    ],
    gifUrl: "/assets/gifs/Fleksi dan ekstensi jari-jari.gif",
  },
];

const closingSteps = [
  { step: 12, title: "Observasi Pasien", desc: "Observasi sendi-sendi pasien dan wajah untuk tanda-tanda kepayahan, nyeri selama gerakan." },
  { step: 13, title: "Posisi Nyaman", desc: "Kembalikan pasien pada posisi yang nyaman dan selimuti." },
  { step: 14, title: "Kembalikan Pelindung", desc: "Kembalikan pelindung tempat tidur ke posisi semula." },
  { step: 15, title: "Mencuci Tangan", desc: "Mencuci tangan setelah tindakan selesai." },
  { step: 16, title: "Dokumentasi", desc: "Dokumentasikan respon dan toleransi pasien." },
];

const Execution = () => {
  const [currentRomIndex, setCurrentRomIndex] = useState(0);
  const [expandedGeneral, setExpandedGeneral] = useState<number | null>(null);

  const currentMovement = romMovements[currentRomIndex];
  const isLastStep = currentRomIndex === romMovements.length - 1;

  const nextMovement = () => {
    if (isLastStep) {
      setCurrentRomIndex(0);
    } else {
      setCurrentRomIndex(currentRomIndex + 1);
    }
  };

  const prevMovement = () => {
    if (currentRomIndex > 0) {
      setCurrentRomIndex(currentRomIndex - 1);
    }
  };

  return (
    <Layout>
      <div className="container max-w-3xl py-8 md:py-12">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="section-title text-2xl font-bold text-gray-900">Pelaksanaan</h1>
          <p className="text-sm text-muted-foreground">Prosedur Terapi Gerak (MMT)</p>
        </div>

        {/* Section A: Instruksi Umum */}
        <section className="mb-10">
          <h2 className="text-lg font-bold text-emerald-600 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm font-bold">A</span>
            Instruksi Umum (Langkah 1–6)
          </h2>
          <div className="space-y-2">
            {generalSteps.map((s) => (
              <div key={s.step} className="border border-gray-100 rounded-xl bg-white overflow-hidden shadow-sm">
                <button
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                  onClick={() => setExpandedGeneral(expandedGeneral === s.step ? null : s.step)}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 w-6 h-6 rounded-full flex items-center justify-center">{s.step}</span>
                    <span className="font-medium text-gray-800 text-sm">{s.title}</span>
                  </div>
                  {expandedGeneral === s.step ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                <AnimatePresence>
                  {expandedGeneral === s.step && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden bg-gray-50/50"
                    >
                      <p className="px-10 pb-4 pt-1 text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        {/* Section B: Music Movement Therapy */}
        <section className="mb-10">
          <h2 className="text-lg font-bold text-blue-600 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold">B</span>
            Music Movement Therapy (Langkah 7–11)
          </h2>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentRomIndex}
              className="border border-gray-200 rounded-2xl p-5 bg-white shadow-md"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">{currentMovement.step}</span>
                  <h3 className="font-bold text-gray-900 text-lg">{currentMovement.name}</h3>
                </div>
                <span className="text-xs font-medium px-2 py-1 bg-gray-100 rounded-md text-gray-500">
                  {currentRomIndex + 1} / {romMovements.length}
                </span>
              </div>

              {/* Video GIF Display */}
              <div className="flex justify-center bg-gray-50 rounded-2xl mb-6 border border-gray-100 overflow-hidden w-full shadow-inner">
                <img
                  src={currentMovement.gifUrl}
                  alt={currentMovement.name}
                  className="w-full h-auto aspect-video object-cover md:object-contain transition-all duration-500"
                  style={{ maxHeight: "400px" }}
                />
              </div>

              {/* Instructions */}
              <ul className="space-y-3 mb-8">
                {currentMovement.instructions.map((inst, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">
                      {i + 1}
                    </span>
                    <span>{inst}</span>
                  </li>
                ))}
              </ul>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between gap-4">
                <button
                  onClick={prevMovement}
                  disabled={currentRomIndex === 0}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-gray-100 text-gray-600 disabled:opacity-30 hover:bg-gray-200 transition-colors"
                >
                  <ArrowLeft size={16} /> Sebelumnya
                </button>

                {isLastStep ? (
                  <button
                    onClick={nextMovement}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-amber-500 text-white shadow-lg shadow-amber-200 hover:bg-amber-600 transition-colors"
                  >
                    <RotateCcw size={16} /> Ulangi Latihan
                  </button>
                ) : (
                  <button
                    onClick={nextMovement}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors"
                  >
                    Selanjutnya <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Section C: Prosedur Penutup */}
        <section className="mb-12">
          <h2 className="text-lg font-bold text-emerald-600 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm font-bold">C</span>
            Prosedur Penutup (Langkah 12–16)
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {closingSteps.map((s) => (
              <div
                key={s.step}
                className="p-4 rounded-xl border border-gray-100 bg-emerald-50/30 flex items-start gap-4"
              >
                <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5 shadow-sm">
                  {s.step}
                </div>
                <div>
                  <span className="text-sm font-bold text-gray-800 leading-none">{s.title}</span>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Execution;