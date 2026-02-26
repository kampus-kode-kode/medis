import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Target,
  Activity,
  Accessibility,
} from "lucide-react";
import Particles from "react-tsparticles";
import Wave from "react-wavify";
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

const Index = () => {
  return (
    <Layout>
      {/* ================= HERO ================= */}
      <section className="relative hero-gradient py-16 md:py-24 overflow-hidden">
        {/* Elegant Particle Background */}
        <Particles
          className="absolute inset-0 -z-10"
          options={{
            fullScreen: false,
            background: { color: "transparent" },
            particles: {
              number: { value: 20 },
              size: { value: 2 },
              move: { speed: 0.4 },
              opacity: { value: 0.3 },
              links: {
                enable: true,
                distance: 120,
                opacity: 0.2,
              },
            },
          }}
        />

        <div className="container text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-4">
              MuscleRhythm Care
            </h1>

            <p className="text-xl md:text-2xl text-primary-foreground/90 font-medium mb-2">
              Standar Prosedur Operasional
            </p>

            <p className="text-primary-foreground/70 max-w-xl mx-auto mb-8 text-sm md:text-base">
              Music Movement Therapy (MMT) merupakan terapi gerakan terstruktur
              yang dikombinasikan dengan musik untuk meningkatkan fungsi fisik pasien.
            </p>

            <Link
              to="/persiapan"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-foreground text-primary font-semibold hover:bg-primary-foreground/90 transition-colors shadow-lg"
            >
              Mulai Panduan <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>

        {/* Wave Animation */}
        <div className="absolute bottom-0 left-0 w-full -z-10">
          <Wave
            fill="rgba(255,255,255,0.08)"
            paused={false}
            options={{
              height: 20,
              amplitude: 30,
              speed: 0.15,
              points: 3,
            }}
          />
        </div>
      </section>

      {/* ================= PENGERTIAN ================= */}
      <section className="py-12 md:py-16">
        <div className="container max-w-4xl">
          <motion.div
            className="medical-card"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
          >
            <div className="flex items-start gap-4">
              <motion.div
                className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0"
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <BookOpen size={20} className="text-primary" />
              </motion.div>

              <div>
                <h2 className="section-title mb-3">Pengertian</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Music Movement Therapy adalah suatu tindakan non-farmakologis
                  yang menggabungkan musik dan gerakan tubuh terstruktur
                  untuk meningkatkan fungsi fisik pasien.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= INDIKASI ================= */}
      <section className="py-8 md:py-12">
        <div className="container max-w-4xl">
          <motion.div
            className="medical-card"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
          >
            <div className="flex items-start gap-4">
              <motion.div
                className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0"
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Accessibility size={20} className="text-accent" />
              </motion.div>

              <div>
                <h2 className="section-title mb-3">Indikasi</h2>
                <ul className="space-y-2 text-muted-foreground">
                  {[
                    "Pasien dengan keterbatasan mobilitas",
                    "Pasien dengan gangguan koordinasi dan keseimbangan",
                    "Pasien dengan kelemahan otot",
                    "Pasien dengan gangguan rentang gerak",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= TUJUAN ================= */}
      <section className="py-8 md:py-16">
        <div className="container max-w-4xl">
          <motion.h2
            className="section-title text-center mb-8"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
          >
            Tujuan
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: Target,
                title: "Meningkatkan Fungsi Motorik",
                desc: "Meningkatkan kemampuan gerakan tubuh pasien.",
              },
              {
                icon: Activity,
                title: "Meningkatkan Rentang Gerak",
                desc: "Mempertahankan dan meningkatkan fleksibilitas sendi.",
              },
              {
                icon: Accessibility,
                title: "Meningkatkan Keseimbangan & Koordinasi",
                desc: "Meningkatkan stabilitas dan koordinasi gerakan pasien.",
              },
              {
                icon: ClipboardCheck,
                title: "Mencegah Atrofi & Kontraktur",
                desc: "Mencegah atropi otot dan kontraktur sendi.",
              },
              {
                icon: BookOpen,
                title: "Latihan Mandiri",
                desc: "Pasien mampu mendemonstrasikan latihan MMT secara mandiri.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="medical-card text-center"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
              >
                <motion.div
                  className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3"
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 3 + i * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <item.icon size={22} className="text-primary" />
                </motion.div>

                <h3 className="font-semibold text-foreground mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-12 md:py-16">
        <div className="container max-w-2xl text-center">
          <motion.div
            className="medical-card bg-sage-light border-accent/20"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
          >
            <h3 className="text-xl font-bold text-foreground mb-2">
              Lanjut ke Tahap Persiapan
            </h3>
            <p className="text-muted-foreground mb-6">
              Ikuti langkah-langkah persiapan sebelum pelaksanaan terapi.
            </p>
            <Link
              to="/persiapan"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-colors"
            >
              Tahap Persiapan <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;