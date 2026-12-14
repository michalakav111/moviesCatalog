import React from 'react'
import { Link } from "react-router"

export default function Home() {
  return (
    <div>
      <h1>Welcome to the Movie Catalog</h1>
    <Link to="/movies">View Movies</Link>

    </div>
  )
}
