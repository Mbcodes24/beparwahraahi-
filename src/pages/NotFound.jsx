import "./NotFound.css";

// Sample plans: edit them to match your real trips.
// To show a photo, add image: "/photos/goa.jpg" to a trip (file goes in public/photos).
const TRIPS = [
  { name: "Goa",  image: "/images/goa.jpg", length: "4 days", length: "4 days", season: "November to February", color: "#0b7285",name: "Goa",
  
    plan: ["Arrive, check in and watch sunset at Anjuna", "North Goa: Fort Aguada, Calangute and Baga", 
    "Old Goa churches and Panjim's Fontainhas", "Breakfast by the beach and departure"] 
   },

  { name: "Manali", image:"/images/Manali.jpg", length: "5 days", season: "March to June, or December to February for snow", color: "#364fc7",  
    plan: ["Arrive and walk around Old Manali", "Hadimba Temple, Vashisht and Mall Road", "Solang Valley activities", "Atal Tunnel and Sissu, if roads are open", "Departure"] },
  { name: "Kerala", image:"/images/kerala.jpg", length: "5 days", season: "September to March", color: "#2b8a3e", 
    plan: ["Arrive in Kochi and explore Fort Kochi", "Drive to Munnar", "Tea gardens and viewpoints", "Houseboat stay in Alleppey", "Return to Kochi and departure"] },
  { name: "Kedarnath",image:"/images/kedarnath.jpg", length: "4 days", season: "May to June, or September to October. Closed in winter", color: "#5f3dc4", 

    plan: ["Haridwar to Guptkashi", "Drive to Sonprayag and Gaurikund, then trek to Kedarnath", "Darshan and trek back down", "Return to Haridwar"] },
  { name: "Jaipur",image:"/images/jaipur.jpg", length: "3 days", season: "October to March", color: "#c2410c", 
    plan: ["City Palace, Jantar Mantar and Hawa Mahal", "Amber Fort and Nahargarh sunset", "Bazaar shopping and departure"] },
];

export default function Trips() {
  return (
    <main className="trips">
      <h1>Upcoming <span>trips</span></h1>
      <p>Pick a place and open its day-by-day plan.</p>

      <div className="trips-grid">
        {TRIPS.map((trip) => (
          <article className="trip" key={trip.name}>
            <div className="trip-cover" style={{ background: trip.color }}>
              {trip.image && <img src={trip.image} alt={trip.name} />}
              <h2>{trip.name}</h2>
            </div>
            <div className="trip-body">
              <p><strong>{trip.length}</strong></p>
              <p>Best time: {trip.season}</p>
              <details>
                <summary>View plan</summary>
                <ol>
                  {trip.plan.map((day) => <li key={day}>{day}</li>)}
                </ol>
              </details>
              <a href="/contact">Ask about dates and price</a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}