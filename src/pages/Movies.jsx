
import { Link, useSearchParams } from "react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getMovies, createMovie } from "../api.js";
import { useState } from "react";

function Movies() {

  // States של הטופס
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");

  // קבלת הפרמטרים מהכתובת
  const [searchParams, setSearchParams] = useSearchParams();

  // קבלת הז'אנר הנוכחי
  const selectedGenre = searchParams.get("genre");

  // טעינת הסרטים
  const {
    data: movies = [],
    isLoading,
    isError
  } = useQuery({
    queryKey: ["movies"],
    queryFn: getMovies,
  });

  // הגדרת Mutation
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createMovie,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["movies"],
      });

      setTitle("");
      setYear("");
      setGenre("");
    },
  });

  // שליחת הטופס
  function handleSubmit(e) {
    e.preventDefault();

    const newMovie = {
      id: crypto.randomUUID(),
      title,
      year: Number(year),
      genre,
    };

    mutation.mutate(newMovie);
  }

  // שינוי הז'אנר בכתובת
  function handleFilter(selectedGenre) {
    if (selectedGenre === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ genre: selectedGenre });
    }
  }

  // בזמן טעינה
  if (isLoading) {
    return <p>טוען סרטים...</p>;
  }

  // במקרה של שגיאה
  if (isError) {
    return <p>שגיאה בטעינת הסרטים</p>;
  }

  // סינון הסרטים
  const filteredMovies = selectedGenre
    ? movies.filter((movie) => movie.genre === selectedGenre)
    : movies;

  return (
    <div>
      <h1>Discover Movies 🎬</h1>

      <div className="filters">
        <button onClick={() => handleFilter("all")}>הכל</button>
        <button onClick={() => handleFilter("sci-fi")}>sci-fi</button>
        <button onClick={() => handleFilter("animation")}>animation</button>
        <button onClick={() => handleFilter("drama")}>drama</button>
      </div>

      <ul>
        {filteredMovies.map((movie) => (
          <li key={movie.id}>
            <Link to={`/movies/${movie.id}`}>
              {movie.title}
            </Link>
            <p>{movie.year}</p>
            <p>{movie.genre}</p>
          </li>
        ))}
      </ul>

      {filteredMovies.length === 0 && (
        <p>לא נמצאו סרטים בז'אנר הזה</p>
      )}

      <form onSubmit={handleSubmit}>
        <h2>הוספת סרט חדש</h2>

        <input
          type="text"
          placeholder="שם הסרט"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="שנה"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />

        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          required
        >
          <option value="">בחרי ז'אנר</option>
          <option value="sci-fi">sci-fi</option>
          <option value="animation">animation</option>
          <option value="drama">drama</option>
        </select>

        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Saving..." : "הוספת סרט"}
        </button>

        {mutation.isError && (
          <p>שגיאה בהוספת הסרט</p>
        )}
      </form>
    </div>
  );
}

export default Movies;
