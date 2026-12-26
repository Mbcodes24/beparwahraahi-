import { Compass, MessageCircle, Route, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./HomeMore.css";

const img = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

const moments = [
  ["1469854523086-cc02fe5d8800", "New roads", "Routes that take you past the usual stops."],
  ["1504280390367-361c6d9f38f4", "Unknown faces", "Arrive as strangers, share the same fire."],
  ["1501785888041-af3ef285b470", "Unforgettable stories", "Places and people you'll keep talking about."],
];

const steps = [
  [MessageCircle, "Say hello", "Tell us where you'd love to go."],
  [Route, "Plan together", "We talk through dates, budget and the route."],
  [Compass, "Hit the road", "Meet your people and start travelling."],
];

export default function HomeMore() {
  return (
    <>
      <section className="moments">
        <h2>What you'll find on the road</h2>
        <div className="moments-grid">
          {moments.map(([id, title, text]) => (
            <figure key={title}>
              <img src={img(id)} alt="" loading="lazy" />
              <figcaption>
                <h3>{title}</h3>
                <p>{text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="steps">
        <h2>How to join a journey</h2>
        <svg className="flight" viewBox="0 0 1200 180" aria-hidden="true">
          <path
            id="flight-path"
            d="M20 140 C90 140 120 60 200 60 S400 140 600 100 S900 20 1000 70 S1130 90 1180 30"
          />
          {[[200, 60], [600, 100], [1000, 70]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="11" />
          ))}
          <g className="plane">
            <path d="M28 0 L6 -5 L-6 -26 L-13 -26 L-7 -5 L-20 -4 L-26 -12 L-30 -12 L-27 0 L-30 12 L-26 12 L-20 4 L-7 5 L-13 26 L-6 26 L6 5 Z" />
            <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
              <mpath href="#flight-path" />
            </animateMotion>
          </g>
        </svg>
        <ol>
          {steps.map(([Icon, title, text]) => (
            <li key={title}>
              <Icon size={32} />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <Link to="/contact" className="steps-btn">
          Start your journey <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}