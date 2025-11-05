import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Wallet
} from "lucide-react";

function Navbar() {
  const { user } = useSelector((state) => state.auth);

  return (
    <nav className="navbar">
      <div className="logo">
      <Wallet className="w-8 h-8" />
      <span>SMARTSPEND</span>
      </div>

      <div className="nav-links">
        {!user ? (
          <>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/signup">Signup</NavLink>
            <NavLink to="/login">Login</NavLink>
          </>
        ) : (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/transactions">Transactions</NavLink>
            <NavLink to="/transactionsform">Create Transaction</NavLink>
            <NavLink to="/profile">Profile</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
