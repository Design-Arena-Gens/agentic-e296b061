"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Playfair_Display, Inter } from "next/font/google";
import styles from "./page.module.css";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "600", "700"] });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const storyboard = [
  {
    id: "scene-1",
    timestamp: "0:00 – 0:02",
    heading: "Scene 1 — Hook",
    text: "Every journey is different…",
    description: "A quiet hospital room holds a couple side by side, masks on, fingers intertwined.",
    backdrop:
      "radial-gradient(circle at 20% 20%, rgba(244,114,182,0.55), transparent 60%), linear-gradient(140deg, rgba(15,23,42,0.95), rgba(15,23,42,0.6))"
  },
  {
    id: "scene-2",
    timestamp: "0:02 – 0:04",
    heading: "Scene 2 — Setup",
    text: "But some journeys test every bit of your strength.",
    description: "She holds their newborn close, blankets snug, light pooling across tired eyes.",
    backdrop:
      "linear-gradient(135deg, rgba(15,23,42,0.85), rgba(30,41,59,0.2)), radial-gradient(circle at 80% 20%, rgba(251,113,133,0.4), transparent 55%)"
  },
  {
    id: "scene-3",
    timestamp: "0:04 – 0:07",
    heading: "Scene 3 — Conflict",
    text: "Sleepless nights. Fear. Prayers.",
    description: "Soft zoom toward the parents — exhaustion etched with unwavering hope.",
    backdrop:
      "linear-gradient(120deg, rgba(15,23,42,0.9), rgba(51,65,85,0.45)), radial-gradient(circle at 50% 80%, rgba(244,114,182,0.4), transparent 60%)"
  },
  {
    id: "scene-4",
    timestamp: "0:07 – 0:09",
    heading: "Scene 4 — Rising Moment",
    text: "Yet… they never gave up.",
    description: "Motion breathes into the frame; light flares gently as the world shifts brighter.",
    backdrop:
      "radial-gradient(circle at 50% 20%, rgba(244,114,182,0.45), transparent 50%), linear-gradient(160deg, rgba(15,23,42,0.9), rgba(15,23,42,0.4))"
  },
  {
    id: "scene-5",
    timestamp: "0:09 – 0:12",
    heading: "Scene 5 — Climax",
    text: "Because this little life is their whole world.",
    description: "Focus falls on the baby wrapped in warmth — the frame slows to a heart beat.",
    backdrop:
      "linear-gradient(135deg, rgba(15,23,42,0.95), rgba(76,29,149,0.4)), radial-gradient(circle at 30% 70%, rgba(251,191,36,0.3), transparent 60%)"
  },
  {
    id: "scene-6",
    timestamp: "0:12 – 0:15",
    heading: "Scene 6 — Resolution",
    text: "Strong parents raise strong miracles.",
    description: "Parents lean toward one another, love illuminating the hush of the room.",
    backdrop:
      "linear-gradient(125deg, rgba(15,23,42,0.9), rgba(15,23,42,0.5)), radial-gradient(circle at 60% 40%, rgba(244,114,182,0.55), transparent 65%)"
  },
  {
    id: "cta",
    timestamp: "0:15 – 0:17",
    heading: "CTA — Optional Ending",
    text: "Fade out with baby in the center, wrapped in love.",
    description: "Let the lullaby linger — a reminder to celebrate the quiet triumphs.",
    backdrop:
      "radial-gradient(circle at center, rgba(255,255,255,0.25), transparent 65%), linear-gradient(160deg, rgba(244,114,182,0.4), rgba(15,23,42,0.8))"
  }
];

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

export default function Page() {
  return (
    <main className={`${styles.container} ${inter.className}`}>
      <header className={styles.hero}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.3, 0.02, 0.2, 1] }}
        >
          <p className={styles.tagline}>Storyboard Treatment · 17s Social Spot</p>
          <h1 className={`${styles.title} ${playfair.className}`}>
            Strong Parents,<br />
            <span>Strong Miracles</span>
          </h1>
          <p className={styles.subtitle}>
            A heartfelt micro-story told through intimate hospital moments, carrying viewers from tension to
            triumph in under 20 seconds.
          </p>
        </motion.div>
        <motion.div
          className={styles.heroCard}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
        >
          <div
            className={styles.heroImage}
            aria-hidden
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgba(15,23,42,0.92), rgba(30,58,138,0.45)), url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80')"
            }}
          >
            <div className={styles.heroOverlay} />
          </div>
          <div className={styles.heroContent}>
            <p>
              Cinematic pacing, warm gradients, and a lullaby-inspired score underscore the emotional arc. Each
              shot honors resilience through intimate, authentic frames.
            </p>
          </div>
        </motion.div>
      </header>

      <section className={styles.timelineSection}>
        <h2 className={`${styles.sectionTitle} ${playfair.className}`}>Shot-by-Shot Timeline</h2>
        <div className={styles.timelineGrid}>
          {storyboard.map((scene, index) => (
            <motion.article
              id={scene.id}
              key={scene.id}
              className={styles.card}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.05, ease: [0.21, 1.02, 0.73, 1] }}
              variants={fadeInUp}
            >
              <div className={styles.cardImage} style={{ backgroundImage: scene.backdrop }} aria-hidden>
                <span className={styles.timestamp}>{scene.timestamp}</span>
              </div>
              <div className={styles.cardBody}>
                <h3 className={`${styles.cardHeading} ${playfair.className}`}>{scene.heading}</h3>
                <p className={styles.cardText}>{scene.text}</p>
                <p className={styles.cardDescription}>{scene.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className={styles.musicSection}>
        <motion.div
          className={styles.musicCard}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.musicHeader}>
            <h2 className={`${styles.sectionTitle} ${playfair.className}`}>Sound &amp; Tone Notes</h2>
            <p>Soft emotional piano blended with lullaby textures. Keep breaths audible to retain intimacy.</p>
          </div>
          <div className={styles.musicDetails}>
            <div>
              <h4>Audio Cues</h4>
              <ul>
                <li>00:00 — Delicate piano motif enters with room tone.</li>
                <li>00:04 — Add whispered vocal hum to swell emotion.</li>
                <li>00:09 — Low cello warmth underlines the climax.</li>
                <li>00:15 — Sustain reverb tail as the visual fades.</li>
              </ul>
            </div>
            <div>
              <h4>Color Palette</h4>
              <ul>
                <li>Midnight Navy #0f172a</li>
                <li>Porcelain White #f8fafc</li>
                <li>Blush Rose #f472b6</li>
                <li>Warm Ember #fb7185</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </section>

      <footer className={styles.footer}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
        >
          <h2 className={`${styles.sectionTitle} ${playfair.className}`}>Bring the Moment to Life</h2>
          <p>
            Pair each shot with gentle dolly moves, natural light flares, and breathing room between cuts. Let the
            story exhale — it deserves the space.
          </p>
          <div className={styles.footerActions}>
            <Link href="#scene-1" className={styles.buttonPrimary}>
              Review Storyboard
            </Link>
            <a href="mailto:hello@storymiracle.co" className={styles.buttonSecondary}>
              Collaborate
            </a>
          </div>
        </motion.div>
      </footer>
    </main>
  );
}
