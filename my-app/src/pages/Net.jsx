////////22222222



// import React, { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// import backgroundimage from "../assets/home.jpg";
// import Movielogo from "../assets/homeTitle.webp";
// import { FaPlay } from "react-icons/fa";
// import { AiOutlineInfoCircle } from "react-icons/ai";
// import styled from "styled-components";
// import { useNavigate } from "react-router-dom";

// const Net = () => {
//   const navigate = useNavigate();
//   const [isScrolled, setScrolled] = useState(false);

//   // ✅ Proper scroll handling
//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.pageYOffset !== 0);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <Container>
//       <Navbar isScrolled={isScrolled} />
//       <div className="hero">
//         {/* ✅ Darkened background image */}
//         <img className="background-image" src={backgroundimage} alt="background" />

//         <div className="container">
//           <div className="logo">
//             <img src={Movielogo} alt="Movielogo" />
//           </div>

//           <div className="buttons flex">
//             <button
//               className="flex j-center a-center"
//               onClick={() => navigate("/player")}
//             >
//               <FaPlay /> Play
//             </button>
//             <button className="flex j-center a-center">
//               <AiOutlineInfoCircle /> More info
//             </button>
//           </div>
//         </div>
//       </div>
//     </Container>
//   );
// };

// const Container = styled.div`
//   background-color: black;
//   .hero {
//     position: relative;
//     .background-image {
//       filter: brightness(60%);
//     }
//     img {
//       height: 100vh;
//       width: 100vw;
//     }
//     .container {
//       position: absolute;
//       bottom: 5rem;
//       .logo {
//         img {
//           width: 100%;
//           height: 100%;
//           margin-left: 5rem;
//         }
//       }
//       .buttons {
//         margin: 5rem;
//         gap: 2rem;
//         button {
//           font-size: 1.4rem;
//           gap: 1rem;
//           border-radius: 0.2rem;
//           padding: 0.5rem;
//           padding-left: 2rem;
//           padding-right: 2.4rem;
//           border: none;
//           cursor: pointer;
//           transition: 0.2s ease-in-out;
//           &:hover {
//             opacity: 0.8;
//           }
//           &:nth-of-type(2) {
//             background-color: rgba(109, 109, 110, 0.7);
//             color: white;
//             svg {
//               font-size: 1.8rem;
//             }
//           }
//         }
//       }
//     }
//   }
// `;

// export default Net;




//////////////////////////////////////////////////////////////////////////////////




// import React, { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// import backgroundimage from "../assets/home.jpg";
// import Movielogo from "../assets/homeTitle.webp";
// import { FaPlay } from "react-icons/fa";
// import { AiOutlineInfoCircle } from "react-icons/ai";
// import styled from "styled-components";
// import { useNavigate } from "react-router-dom";

// // 👇 import the MovieList component
// import MovieList from "./MovieList";
// import Slider from "../components/Slider";

// const Net = () => {
//   const navigate = useNavigate();
//   const [isScrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.pageYOffset !== 0);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <Container>
//       <Navbar isScrolled={isScrolled} />
//       <div className="hero">
//         <img className="background-image" src={backgroundimage} alt="background" />

//         <div className="container">
//           <div className="logo">
//             <img src={Movielogo} alt="Movielogo" />
//           </div>

//           <div className="buttons flex">
//             <button
//               className="flex j-center a-center"
//               onClick={() => navigate("/player")}
//             >
//               <FaPlay /> Play
//             </button>
//             <button className="flex j-center a-center">
//               <AiOutlineInfoCircle /> More info
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* 👇 show the movie list below hero */}
//       <div className="movie-section">
//         <MovieList />
//         <Slider movies={movies}/>
//       </div>
//     </Container>
//   );
// };

// const Container = styled.div`
//   background-color: black;
//   color: white;

//   .hero {
//     position: relative;
//     .background-image {
//       filter: brightness(60%);
//     }
//     img {
//       height: 100vh;
//       width: 100vw;
//     }
//     .container {
//       position: absolute;
//       bottom: 5rem;
//       .logo {
//         img {
//           width: 100%;
//           height: 100%;
//           margin-left: 5rem;
//         }
//       }
//       .buttons {
//         margin: 5rem;
//         gap: 2rem;
//         button {
//           font-size: 1.4rem;
//           gap: 1rem;
//           border-radius: 0.2rem;
//           padding: 0.5rem 2rem;
//           border: none;
//           cursor: pointer;
//           transition: 0.2s ease-in-out;
//           &:hover {
//             opacity: 0.8;
//           }
//           &:nth-of-type(2) {
//             background-color: rgba(109, 109, 110, 0.7);
//             color: white;
//             svg {
//               font-size: 1.8rem;
//             }
//           }
//         }
//       }
//     }
//   }

//   .movie-section {
//     padding: 2rem;
//   }
// `;

// export default Net;











///////////////////


import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import backgroundimage from "../assets/home.jpg";
import Movielogo from "../assets/homeTitle.webp";
import { FaPlay } from "react-icons/fa";
import { AiOutlineInfoCircle } from "react-icons/ai";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { getJSON } from "../api"; // your API helper

import MovieList from "./MovieList";
import Slider from "../components/Slider";

const Net = () => {
  const navigate = useNavigate();
  const [isScrolled, setScrolled] = useState(false);
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.pageYOffset !== 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Fetch movies on mount
  useEffect(() => {
    (async () => {
      try {
        // backend endpoint that returns a list of movies
        const res = await getJSON("/api/omdb/search", { q: "batman", page: 1 });
        setMovies(res.Search || []); // OMDb gives "Search" array
      } catch (e) {
        console.error("Failed to load movies", e);
      }
    })();
  }, []);

  return (
    <Container>
      <Navbar isScrolled={isScrolled} />
      <div className="hero">
        <img className="background-image" src={backgroundimage} alt="background" />
        <div className="container">
          <div className="logo">
            <img src={Movielogo} alt="Movielogo" />
          </div>
          <div className="buttons flex">
            <button
              className="flex j-center a-center"
              onClick={() => navigate("/player")}
            >
              <FaPlay /> Play
            </button>
            <button className="flex j-center a-center">
              <AiOutlineInfoCircle /> More info
            </button>
          </div>
        </div>
      </div>

      {/* 👇 now movies are actually passed */}
      <div className="movie-section">
        {/* <MovieList /> */}
        {movies.length > 0 && <Slider movies={movies} />}
      </div>
    </Container>
  );
};

const Container = styled.div`
  background-color: black;
  color: white;

  .hero {
    position: relative;
    .background-image {
      filter: brightness(60%);
    }
    img {
      height: 100vh;
      width: 100vw;
    }
    .container {
      position: absolute;
      bottom: 5rem;
      .logo {
        img {
          width: 100%;
          height: 100%;
          margin-left: 5rem;
        }
      }
      .buttons {
        margin: 5rem;
        gap: 2rem;
        button {
          font-size: 1.4rem;
          gap: 1rem;
          border-radius: 0.2rem;
          padding: 0.5rem 2rem;
          border: none;
          cursor: pointer;
          transition: 0.2s ease-in-out;
          &:hover {
            opacity: 0.8;
          }
          &:nth-of-type(2) {
            background-color: rgba(109, 109, 110, 0.7);
            color: white;
            svg {
              font-size: 1.8rem;
            }
          }
        }
      }
    }
  }

  .movie-section {
    padding: 2rem;
  }
`;

export default Net;
