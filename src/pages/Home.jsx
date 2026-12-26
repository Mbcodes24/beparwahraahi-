import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import HomeMore from "./HomeMore";
import "./Home.css";

const PLACES = ["MUMBAI", "GOA", "MANALI", "JAIPUR", "RISHIKESH",
  "LADAKH", "UDAIPUR", "KERALA", "VARANASI", "SHILLONG"];

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Home() {
  const [place, setPlace] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setPlace((i) => (i + 1) % PLACES.length),
      2500
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="home-page">
        <section className="hero">
          <div className="hero-background">
            <img
              src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2400&q=90"
              alt="Wooden boathouse on a mountain lake"
              fetchPriority="high"
            />
          </div>
          <div className="hero-overlay" />

          <div className="hero-content">
            <motion.div className="hero-eyebrow" {...rise()}>
              <span />
              NOT JUST A TRIP. A WHOLE NEW STORY.
            </motion.div>

            <motion.h1 {...rise(0.15)}>
              THE WORLD IS BIG.
              <br />
              <span>YOUR PEOPLE</span>
              <br />
              ARE OUT
              <span className="hero-line">
                IN{" "}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={PLACES[place]}
                    className="hero-place"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {PLACES[place]}.
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>

            <motion.p className="hero-tagline" {...rise(0.3)}>
              Travel Freely. Explore Fearlessly.
            </motion.p>

            <motion.p className="hero-description" {...rise(0.4)}>
              Come for the journey. Stay for the people. Leave with stories
              that last a lifetime.
            </motion.p>

            <motion.div className="hero-actions" {...rise(0.5)}>
              <Link to="/contact" className="hero-primary-btn">
                Let's Travel <ArrowUpRight size={22} />
              </Link>
              <Link to="/about" className="hero-secondary-btn">
                Discover Our Story
              </Link>
            </motion.div>
          </div>

          <div className="hero-bottom">
            <span>ANJAAN RAASTE, APNE LOG.</span>
            <a href="#brand-story"a aria-label="Scroll to next section">
              <ArrowDown size={22} />
            </a>
            <span>TRAVEL BEYOND THE ORDINARY</span>
          </div>
        </section>
         
<section className="brand-story" id="brand-story">
    
  <div className="brand-story-label">
    <span />
    THE BEPARWAH SPIRIT
  </div>

  <motion.div
    className="brand-story-content"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.8 }}
  >
    <h2>
      LEAVE THE ROUTINE.
      <span> FIND YOUR PEOPLE.</span>
    </h2>

    <div className="brand-story-details">
      <h3>
        New roads. Unknown faces.
        <span> Unforgettable stories.</span>
      </h3>

      <p>
        We bring different people together to experience the world
        differently. No familiar faces required. Just an open mind,
        a little curiosity and a love for the unexpected.
      </p>

      <p className="brand-story-philosophy">
        Anjaan Raaste, Apne Log.
      </p>

      <Link to="/about" className="story-link">
        Get to know us <ArrowUpRight size={22} />
      </Link>
    </div>
  </motion.div>
</section>

       

        <HomeMore />
      </main>
    </MotionConfig>
  );
}