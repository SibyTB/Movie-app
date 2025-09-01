import React, { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { FaPowerOff, FaBars, FaTimes } from "react-icons/fa"; // ✅ Added bars/times
import { firebaseAuth } from "../utils/firebase.config";

const Navbar = ({ isScrolled }) => {
  const links = [
    { name: "Home", link: "/" },
    { name: "Movies", link: "/movies" },
    { name: "My List", link: "/mylist" },
  ];

  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    onAuthStateChanged(firebaseAuth, (currentUser) => {
      if (!currentUser) navigate("/login");
    });
  }, [navigate]);

  return (
    <Container>
      <nav className={`flex ${isScrolled ? "scrolled" : ""}`}>
        {/* Left - Logo & Links */}
        <div className="left flex a-center">
          <div className="brand flex a-center j-center">
            <img src={logo} alt="logo" />
          </div>
          <ul className={`links flex ${menuOpen ? "open" : ""}`}>
            {links.map(({ name, link }) => (
              <li key={name} onClick={() => setMenuOpen(false)}>
                <Link to={link}>{name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right - Actions */}
        <div className="right flex a-center">
          <button className="logout" onClick={() => signOut(firebaseAuth)}>
            <FaPowerOff />
          </button>
          {/* Mobile Toggle */}
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>
    </Container>
  );
};

export default Navbar;

const Container = styled.div`
  .scrolled {
    background-color: black;
  }

  nav {
    position: fixed;
    top: 0;
    height: 6.5rem;
    width: 100%;
    justify-content: space-between;
    padding: 0 2rem;
    align-items: center;
    z-index: 100;
    transition: 0.3s ease-in-out;
    display: flex;

    .left {
      display: flex;
      gap: 2rem;
      align-items: center;

      .brand img {
        height: 3.5rem;
      }

      .links {
        list-style-type: none;
        display: flex;
        gap: 2rem;

        li a {
          color: white;
          text-decoration: none;
          font-weight: bold;
        }
      }
    }

    .right {
      display: flex;
      gap: 1rem;
      align-items: center;

      .logout {
        background: transparent;
        border: none;
        cursor: pointer;
        svg {
          color: #f34242;
          font-size: 1.4rem;
        }
      }

      .menu-toggle {
        display: none;
        background: none;
        border: none;
        cursor: pointer;
        svg {
          color: white;
          font-size: 1.6rem;
        }
      }
    }
  }

  /* ✅ Responsive */
  @media (max-width: 768px) {
    nav {
      padding: 0 1rem;
    }

    .left {
      width: 100%;
      justify-content: space-between;
    }

    .links {
      position: absolute;
      top: 6.5rem;
      left: 0;
      width: 100%;
      background: black;
      flex-direction: column;
      align-items: center;
      gap: 1.5rem;
      padding: 2rem 0;
      display: none; /* hidden by default */
    }

    .links.open {
      display: flex; /* show when menuOpen true */
    }

    .right {
      .menu-toggle {
        display: block;
      }
    }
  }
`;
