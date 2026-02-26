import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Speaker,
  HeartHandshake,
  Shield,
} from "lucide-react";
import Layout from "@/components/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeOut" as const,
    },
  }),
};

const Preparation = () => {
  return (
    <Layout>
      <div className="container max-w-3xl py-8 md:py-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0}
        >
          <h1 className="section-title mb-2">Tahap Persiapan</h1>
          <p className="section-subtitle mb-8">
            Pastikan seluruh persiapan dilakukan dengan baik sebelum memulai terapi Music Movement Therapy (MMT).
          </p>
        </motion.div>

        <div className="space-y-8">

          {/* ================= PERSIAPAN ALAT ================= */}
          <motion.div
            className="medical-card"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Speaker size={20} className="text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground">
                Persiapan Alat
              </h3>
            </div>

            <ol className="list-decimal pl-5 space-y-2 text-muted-foreground">
              <li>Speaker / Headset</li>
              <li>Musik instrument (Mozart)</li>
              <li>Hand sanitizer dan handscoon</li>
            </ol>
          </motion.div>

          {/* ================= PERSIAPAN PASIEN ================= */}
          <motion.div
            className="medical-card"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <HeartHandshake size={20} className="text-accent" />
              </div>
              <h3 className="text-lg font-bold text-foreground">
                Persiapan Pasien
              </h3>
            </div>

            <ol className="list-decimal pl-5 space-y-2 text-muted-foreground">
              <li>
                Lakukan tindakan dengan 5 S (senyum, salam, sapa, sopan,
                santun)
              </li>
              <li>Lakukan perkenalan diri dan identifikasi pasien</li>
              <li>Jelaskan tujuan yang akan dilakukan</li>
              <li>Jelaskan prosedur pelaksanaan</li>
              <li>Buat informed consent</li>
            </ol>
          </motion.div>

          {/* ================= PERSIAPAN LINGKUNGAN ================= */}
          <motion.div
            className="medical-card"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shield size={20} className="text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground">
                Persiapan Lingkungan
              </h3>
            </div>

            <ol className="list-decimal pl-5 space-y-2 text-muted-foreground">
              <li>Jaga privasi pasien dengan memasang sampiran</li>
              <li>Ciptakan lingkungan yang aman dan nyaman</li>
            </ol>
          </motion.div>
        </div>

        {/* ================= NAVIGATION ================= */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Link
            to="/pelaksanaan"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-colors shadow-md"
          >
            Lanjut ke Pelaksanaan <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Preparation;