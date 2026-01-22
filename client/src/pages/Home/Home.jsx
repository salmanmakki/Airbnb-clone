import { Link } from "react-router-dom";
import Hero from "../../components/hero/Hero";
import { assets } from "../../assets/assets";
import "./Home.css";


function Home({ listings }) {
  const sectionTitles = [
    "Popular homes in Varanasi",
    "Popular stays in Hyderabad",
    "Best rooms in Delhi",
    "Trending stays in Mumbai"
  ];

  const getFirstListingId = (listings) => {
    if (!listings) return null;
    if (Array.isArray(listings)) return listings.length ? listings[0]._id : null;
    return listings._id || null;
  };

  return (
    <main className="home">
      {sectionTitles.map((title, index) => {
        const firstId = getFirstListingId(listings);
        return (
          <section key={index} className="home-section">
            <div className="home-header">
              {firstId ? (
                <Link to={`/rooms/${firstId}`} className="home-title-link">
                  <h2>{title}</h2>
                </Link>
              ) : (
                <h2>{title}</h2>
              )}

              <div className="buttons">
                <button>
                  <img src={assets.left} alt="previous" />
                </button>
                <button>
                  <img src={assets.right} alt="next" />
                </button>
              </div>
            </div>

            <Hero listing={listings} cityIndex={index} />
          </section>
        );
      })}
    </main>
  );
}

export default Home;
