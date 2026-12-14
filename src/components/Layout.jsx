import React from 'react'
import { NavLink, Outlet } from "react-router";

import { useAuth } from "../pages/auth.jsx";

export default function Layout() {
  const { user  , logout} = useAuth();

  return (
    <div>
       <nav>
     
       <NavLink
  to="/"
  style={({ isActive }) => ({
    fontWeight: isActive ? "bold" : "normal",
  })}
>
  CINEMA. 
</NavLink>


  <NavLink
  to="/movies"
  style={({ isActive }) => ({
    fontWeight: isActive ? "bold" : "normal",
  })}
>
  Movies
</NavLink>

      {user ? (
        <>
        <button onClick={logout}>
          Logout
        </button>
        <p>Welcome, {user.name}!</p>
        </>
      ) : (
        <NavLink
          to="/login"
          style={({ isActive }) => ({
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Login
        </NavLink>
      )}

    </nav>


      <hr />
 <main>
      <Outlet />
      </main>

    </div>
  )
}
