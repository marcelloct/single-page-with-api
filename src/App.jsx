import { useEffect, useState } from "react";
import Search from "./components/Search";
import Spinner from "./components/Spinner";
import Card from "./components/Card";

const API_BASE_URL = "https://api.jikan.moe/v4";
// const API_KEY = import.meta.env.API_KEY

// const API_OPTIONS = {
//   method: "GET",
//   headers: {
//     accept: "application/json",
//   },
// };

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const [errorMessage, setErrorMessage] = useState("");

  const [animeList, setAnimeList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAnimes = async (query = "") => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const endpoint = query
        ? `${API_BASE_URL}/anime?q=${encodeURIComponent(query)}&limit=20`
        : `${API_BASE_URL}/top/anime`;

      const res = await fetch(endpoint);

      if (!res.ok) {
        throw new Error("Failed to Fetch");
      }

      const data = await res.json();
      console.log(data);

      setAnimeList(data.data || []);
    } catch (err) {
      console.error("Error fetching: ", err);
      setErrorMessage("Error fetching anime. Please try again!");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!searchTerm.trim()) {
      fetchAnimes();
      return;
    }

    const timeoutId = setTimeout(() => {
      fetchAnimes(searchTerm);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  return (
    <>
      <main>
        <div className="pattern">
          <div className="wrapper">
            <header>
              {/* <img src="#" alt="hero banner" /> */}
              <h1>
                Find <span className="text-gradient">Animes</span> You'll Enjoy
                without the Hassle
              </h1>

              <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </header>

            <section>
              <h2>All Animes</h2>
              {isLoading ? (
                <Spinner />
              ) : errorMessage ? (
                <p className="text-red-500">{errorMessage}</p>
              ) : (
                <div>
                  {animeList.map((anime) => (
                    <Card key={anime.mal_id} anime={anime} />
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
