import { FaStar } from "react-icons/fa";

const Card = ({ anime }) => {
  return (
    <div className="anime-card">
      <img src={anime.images.jpg.image_url} alt={anime.title} />
      <h3 key={anime.mal_id}>{anime.title}</h3>
      <div className="card-content">
        <div className="rating">
          <FaStar style={{ color: "yellow" }} />
          <p>{anime.score ? anime.score.toFixed(1) : "N/A"}</p>
        </div>

        <span className="dot-symbol">•</span>
        <p className="aired">
          {`
          ${anime.season || ""}
          ${anime.aired.from.slice(0, 4)}
          `}
        </p>
        <span className="dot-symbol">•</span>
        <p className="eps">
          {anime.type === "Movie" ? "Movie" : `Eps: ${anime.episodes}`}
        </p>
      </div>
    </div>
  );
};

export default Card;
