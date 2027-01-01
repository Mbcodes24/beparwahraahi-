import { useEffect, useState } from "react";
import "./RaahiWall.css";
import MemoryForm from "../components/MemoryForm";
import { supabase } from "../lib/supabase";

const starterMemories = [
  { id: 1, image: "/images/Manali.jpg", name: "Rahul", place: "Manali", note: "Mountains, new friends and unforgettable memories!" },
  { id: 2, image: "/images/goa.jpg", name: "Priya", place: "Goa", note: "Sometimes the best journeys are unplanned." },
  { id: 3, image: "/images/jaipur.jpg", name: "Arjun", place: "Jaipur", note: "A beautiful city and even better people!" },
  { id: 4, image: "/images/kerala.jpg", name: "Sneha", place: "Kerala", note: "Collecting moments, not things. ❤️" },
];

const colors = ["yellow", "pink", "blue", "green"];
const rotations = ["-2.5deg", "2deg", "-1.5deg", "2.5deg"];

export default function RaahiWall() {
  const [memories, setMemories] = useState(starterMemories);

  // Load approved memories from Supabase when the page opens
  useEffect(() => {
    async function loadMemories() {
      const { data, error } = await supabase
        .from("memories")
        .select("id, traveller_name, destination, story, image_url")
        .eq("status", "approved")
        .order("travel_date", { ascending: false });

      if (error) {
        console.error("LOAD MEMORIES ERROR:", error);
        return;
      }

      const savedMemories = data.map((row) => ({
        id: row.id,
        name: row.traveller_name,
        place: row.destination,
        note: row.story,
        image: row.image_url,
      }));

      setMemories([...savedMemories, ...starterMemories]);
    }

    loadMemories();
  }, []);

  // Both buttons now scroll to the form that saves to Supabase
  const openForm = () => {
    document
      .getElementById("share-memory")
      .scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="raahi-wall-page">
      <header className="raahi-wall-header">
        <span>THE BEPARWAH RAAHI COMMUNITY</span>
        <h1>
          Every Journey Has
          <br />
          <em>A Story.</em>
        </h1>
        <p>
          A wall full of memories, friendships and adventures. Leave a little
          piece of your journey here.
        </p>
        <button type="button" className="raahi-btn" onClick={openForm}>
          + Pin Your Memory
        </button>
      </header>

      <section className="memory-board" aria-label="Memory wall">
        <div className="board-heading">
          <span>OUR TRAVEL DIARIES</span>
          <span>{memories.length} MEMORIES PINNED</span>
        </div>

        <div className="memory-grid">
          {memories.map((memory, index) => {
            // Based on id order, so a card keeps its colour when new ones are added
            const style = (memories.length - 1 - index) % 4;
            return (
              <article
                key={memory.id}
                className={`memory-card memory-${colors[style]}`}
                style={{ "--rotation": rotations[style] }}
              >
                <span className="memory-pin" aria-hidden="true" />
                <div className="memory-photo" data-place={memory.place}>
                  {memory.image && (
                    <img
                      src={memory.image}
                      alt={`${memory.name}'s photo from ${memory.place}`}
                      loading="lazy"
                      onError={(e) => (e.currentTarget.style.display = "none")}
                    />
                  )}
                </div>
                <h3>{memory.place}</h3>
                <p>{memory.note}</p>
                <span className="memory-author">— {memory.name}</span>
              </article>
            );
          })}
        </div>

        <div className="memory-invitation">
          <h2>Your adventure belongs here.</h2>
          <p>Have a beautiful travel memory? Pin it to our wall.</p>
          <button type="button" className="raahi-btn" onClick={openForm}>
            + Pin Your Memory
          </button>
        </div>
      </section>

      <MemoryForm />
    </main>
  );
}