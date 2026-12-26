import { useEffect, useRef, useState } from "react";
import "./About.css";
import roadImg from "../assets/road.jpg";
import arriveImg from "../assets/arrive.jpg";
import peopleImg from  "../assets/people.jpg";
import friendsImg from "../assets/friends.jpg";``

// Replace with your own trip photos
const IMG = "https://images.unsplash.com/photo-";
const heroImg = `${IMG}1470770841072-f978cf4d019e?w=2000`;
const chapters = [
    {
    title: "Arrive as strangers",
    text: "You show up in Jaipur, solo or with a friend, not knowing who’s in the next seat. That’s the best part.",
    img: arriveImg,
  },
  {
    title: "Share the road",
    text: "New places, unplanned moments and conversations that run longer than the drive.",
    img: roadImg,
  },
  {
    title: "Leave with your people",
    text: "The trip ends. The friendships and the stories come home with you.",
    img:  peopleImg
  },
];

export default function About() {
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  // the chapter crossing the middle of the screen picks the photo
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index));
        }),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="about-page">
      <header className="about-hero" style={{ backgroundImage: `url(${heroImg})` }}>
        <h1>
          Anjaan raaste,
          <span>apne log.</span>
        </h1>
        <p>
          Beparwah Raahi brings strangers together on the road, because every
          story is better with the right people.
        </p>
      </header>

      <section className="about-story" aria-label="How a trip feels">
        <div className="about-frame" aria-hidden="true">
          {chapters.map((c, i) => (
            <img key={c.title} src={c.img} alt="" className={i === active ? "on" : ""} />
          ))}
        </div>

        <div>
          {chapters.map((c, i) => (
            <article
              key={c.title}
              data-index={i}
              ref={(el) => (refs.current[i] = el)}
              className={i === active ? "on" : ""}
            >
              <img src={c.img} alt="" />
              <h2>{c.title}</h2>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-vision">
        <div>
          <h2>Our <span>Vision</span></h2>
          <p className="about-tagline">Travel Freely. Explore Fearlessly.</p>
          <div className="about-collage">
           "<img src={friendsImg} alt="Friends travelling together" />"
            <img src={`${IMG}1469854523086-cc02fe5d8800?w=800`} alt="A van on an open road" />
          </div>
        </div>
        <div>
          <p className="about-lead">
            To build a globally recognised travel and experiences brand that
            brings people, cultures and destinations closer together.
          </p>
          <p>
            We believe travelling is more than visiting places. It is about
            discovering yourself, building connections, experiencing different
            cultures and creating memories that stay for a lifetime.
          </p>
          <p>
            We want to make travel more comfortable, trustworthy, accessible and
            meaningful — where strangers become friends, friends become family
            and every journey becomes a story worth telling.
          </p>
          <p>Starting from India, our dream has no geographical boundaries.</p>
        </div>
      </section>

      <section className="about-pledge" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)), url(${IMG}1469854523086-cc02fe5d8800?w=2000)` }}>
        <blockquote>
            We don’t just want to build a travel company. We want to build a
            global community of people who believe that life is meant to be
            explored.
        </blockquote>
      </section>
    </main>
  );
}