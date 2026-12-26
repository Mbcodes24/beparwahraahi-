import { ArrowDown, ArrowRight } from "lucide-react";
import "./Community.css";

// Replace these with real photos from your trips.
// "together" is also the hero background in Community.css, so use a different photo here.
const PHOTOS = {
  together: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200",
  camping: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=900",
  mountains: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400",
};

const MOMENTS = [
  { size: "moment-large", src: PHOTOS.together, alt: "Friends enjoying a shared travel experience", title: "BETTER TOGETHER." },
  { size: "moment-small", src: PHOTOS.camping, alt: "A camping trip outdoors", title: "EVERY MOMENT COUNTS." },
  { size: "moment-wide", src: PHOTOS.mountains, alt: "A mountain adventure destination", title: "MEMORIES WITHOUT LIMITS." },
];

export default function Community() {
  return (
    <main className="community-page">
      <section className="community-hero">
        <div className="community-hero-image" />
        <div className="community-hero-overlay" />

        <div className="community-hero-content">
          <span className="community-eyebrow">MORE THAN TRAVEL · IT'S ABOUT PEOPLE</span>
          <h1>
            STRANGERS<br />
            TODAY.<br />
            <span>STORIES FOREVER.</span>
          </h1>
          <p>
            Come as strangers. Leave as a family. Every journey brings
            different people together and creates stories worth remembering.
          </p>
          <a href="#community-story" className="community-hero-link">
            DISCOVER OUR COMMUNITY
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="community-hero-bottom">
          <span>ONE JOURNEY. A THOUSAND CONNECTIONS.</span>
          <a href="#community-story" aria-label="Scroll to community story">
            <ArrowDown size={20} />
          </a>
        </div>
      </section>

      <section className="community-beyond" id="community-story">
        <div className="community-beyond-heading">
          <h2>
            MEET THE<br />
            PEOPLE ON<br />
            <span>THE ROAD.</span>
          </h2>

          <div className="community-beyond-description">
            <p>
              Some people come for the mountains. Some come for the adventure.
              But everyone leaves with something they didn't expect: a connection.
            </p>
            <p>
              At BEPARWAH RAAHI, every journey is an opportunity to meet new
              people, share experiences and create friendships that go beyond
              the trip.
            </p>
          </div>
        </div>

        <div className="community-moments">
          {MOMENTS.map((moment) => (
            <div className={`community-moment ${moment.size}`} key={moment.title}>
              <img src={moment.src} alt={moment.alt} loading="lazy" />
              <div className="community-moment-caption">
                <h3>{moment.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="community-beyond-footer">
          <span>DIFFERENT PEOPLE. ONE SHARED JOURNEY.</span>
          <span className="community-red-dot" aria-hidden="true">●</span>
          <span>THAT'S THE BEPARWAH WAY.</span>
        </div>

        {/* Change "/trips" to your trips page route */}
        <a href="/trips" className="community-cta">
          SEE UPCOMING TRIPS
          <ArrowRight size={18} />
        </a>
      </section>
    </main>
  );
}