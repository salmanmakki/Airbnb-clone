import ListingCard from "../ListingCard";
import "./Hero.css";

// Map section index to a city name stored on each listing
const CITY_NAMES = ["Varanasi", "Hyderabad", "Delhi", "Mumbai"];

const Hero = ({ listing = [], cityIndex = 0 }) => {
  const cityName = CITY_NAMES[cityIndex] || null;
  const all = Array.isArray(listing) ? listing : [];

  // Show listings only for this city; keep seed data (without city) visible everywhere
  const filtered = cityName
    ? all.filter((item) => !item.city || item.city === cityName)
    : all;

  return (
    <div className="listings-grid">
      {filtered.map((item) => (
        <ListingCard key={item._id} listing={item} cityIndex={cityIndex} />
      ))}
    </div>
  );
};

export default Hero;
