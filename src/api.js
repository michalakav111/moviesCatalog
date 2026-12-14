
const BASE_URL = "http://localhost:3001/movies";

// שליפת כל הסרטים
export async function getMovies() {
  const res = await fetch(BASE_URL);

  if (!res.ok) {
    throw new Error("Failed to fetch movies");
  }

  return res.json();
}

// שליפת סרט לפי ID
export async function getMovie(id) {
  const res = await fetch(`${BASE_URL}/${id}`);

  if (!res.ok) {
    throw new Error("Failed to fetch movie");
  }

  return res.json();
}

// הוספת סרט חדש
export async function createMovie(movie) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(movie),
  });

  if (!res.ok) {
    throw new Error("Failed to create movie");
  }

  return res.json();
}
