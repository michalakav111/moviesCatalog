import { useParams, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getMovie } from "../api.js";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: movie,
    isLoading,
    isError
  } = useQuery({
    queryKey: ["movies", id],
    queryFn: () => getMovie(id),
  });

  if (isLoading) {
    return <p>טוען סרט...</p>;
  }

  if (isError) {
    return <h2>הסרט לא נמצא</h2>;
  }

  return (
    <div>
      <h1>{movie.title}</h1>

      <p>Year: {movie.year}</p>
      <p>Genre: {movie.genre}</p>

      <button onClick={() => navigate(-1)}>
        חזרה
      </button>
    </div>
  );
}

export default MovieDetails;
