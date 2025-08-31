






// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import styled from "styled-components";
// import video from "../assets/video.mp4";
// import { IoPlayCircleSharp } from "react-icons/io5";
// import { RiThumbUpFill, RiThumbDownFill } from "react-icons/ri";
// import { BsCheck } from "react-icons/bs";
// import { AiOutlinePlus } from "react-icons/ai";
// import { BiChevronDown } from "react-icons/bi";

// const Card = ({ movieData, isLiked = false }) => {
//   const [isHovered, setIsHovered] = useState(false);
//   const navigate = useNavigate();

//   return (
//     <Container
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       <img
//         src={
//           movieData.Poster !== "N/A"
//             ? movieData.Poster
//             : "https://via.placeholder.com/300x450?text=No+Image"
//         }
//         alt={movieData.Title}
//       />
//       {isHovered && (
//         <div className="hover">
//           <div className="image-video-container">
//             <img
//               src={
//                 movieData.Poster !== "N/A"
//                   ? movieData.Poster
//                   : "https://via.placeholder.com/300x450?text=No+Image"
//               }
//               alt={movieData.Title}
//               onClick={() => navigate("/player")}
//             />

//             <video
//               src={video}
//               autoPlay
//               loop
//               muted
//               onClick={() => navigate("/player")}
//             />
//           </div>

//           <div className="info-container flex column">
//             <h3 className="name" onClick={() => navigate("/player")}>
//               {movieData.Title}
//             </h3>

//             <div className="icons flex j-between">
//               <div className="controls flex">
//                 <IoPlayCircleSharp title="Play" onClick={() => navigate("/player")} />
//                 <RiThumbUpFill title="Like" />
//                 <RiThumbDownFill title="Dislike" />
//                 {isLiked ? (
//                   <BsCheck title="Remove From List" />
//                 ) : (
//                   <AiOutlinePlus title="Add to My List" />
//                 )}
//               </div>
//               <div className="info">
//                 <BiChevronDown title="More Info" />
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </Container>
//   );
// };





// const Container = styled.div`
//   max-width: 230px;
//   width: 230px;
//   height: 100%;
//   cursor: pointer;
//   position: relative;
//   img {
//     border-radius: 0.2rem;
//     width: 100%;
//     height: 100%;
//     z-index: 10;
//   }
//   .hover {
//     z-index: 99;
//     height: max-content;
//     width: 20rem;
//     position: absolute;
//     top: -18vh;
//     left: 0;
//     border-radius: 0.3rem;
//     box-shadow: rgba(0, 0, 0, 0.75) 0px 3px 10px;
//     background-color: #181818;
//     transition: 0.3s ease-in-out;
//     .image-video-container {
//       position: relative;
//       height: 140px;
//       img {
//         width: 100%;
//         height: 140px;
//         object-fit: cover;
//         border-radius: 0.3rem;
//         top: 0;
//         z-index: 4;
//         position: absolute;
//       }
//       video {
      
//         width: 100%;
//         height: 140px;
//         object-fit: cover;
//         border-radius: 0.3rem;
//         top: 0;
//         z-index: 5;
//         position: absolute;
//       }
//     }
//     .info-container {
//       padding: 1rem;
//       gap: 0.5rem;
//     }
//     .icons {
//       .controls {
//         display: flex;
//         gap: 1rem;
//       }
//       svg {
//         font-size: 2rem;
//         cursor: pointer;
//         transition: 0.3s ease-in-out;
//         &:hover {
//           color: #b8b8b8;
//         }
//       }
//     }
//     .genres {
//       ul {
//         gap: 1rem;
//         li {
//           padding-right: 0.7rem;
//           &:first-of-type {
//             list-style-type: none;
//           }
//         }
//       }
//     }
//   }
// `;

// export default Card;






/////////==============================================






// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import styled from "styled-components";
// import video from "../assets/video.mp4";
// import { IoPlayCircleSharp } from "react-icons/io5";
// import { RiThumbUpFill, RiThumbDownFill } from "react-icons/ri";
// import { BsCheck } from "react-icons/bs";
// import { AiOutlinePlus } from "react-icons/ai";
// import { BiChevronDown } from "react-icons/bi";

// const Card = ({ movieData, isLiked = false }) => {
//   const [isHovered, setIsHovered] = useState(false);
//   const navigate = useNavigate();

//   return (
//     <Container
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       {/* Default Poster */}
//       <img
//         src={
//           movieData.Poster !== "N/A"
//             ? movieData.Poster
//             : "https://via.placeholder.com/300x450?text=No+Image"
//         }
//         alt={movieData.Title}
//       />

//       {/* Hover Effect */}
//       {isHovered && (
//         <div className="hover">
//           <div className="image-video-container">
//             {/* Poster Fallback */}
//             <img
//               src={
//                 movieData.Poster !== "N/A"
//                   ? movieData.Poster
//                   : "https://via.placeholder.com/300x450?text=No+Image"
//               }
//               alt={movieData.Title}
//               onClick={() => navigate("/player")}
//             />
//             {/* Preview Video */}
//             <video
//               src={video}
//               autoPlay
//               loop
//               muted
//               onClick={() => navigate("/player")}
//             />
//           </div>

//           {/* Info + Icons */}
//           <div className="info-container flex column">
//             <h3 className="name" onClick={() => navigate("/player")}>
//               {movieData.Title}
//             </h3>

//             <div className="icons flex j-between">
//               <div className="controls flex">
//                 <IoPlayCircleSharp title="Play" onClick={() => navigate("/player")} />
//                 <RiThumbUpFill title="Like" />
//                 <RiThumbDownFill title="Dislike" />
//                 {isLiked ? (
//                   <BsCheck title="Remove From List" />
//                 ) : (
//                   <AiOutlinePlus title="Add to My List" />
//                 )}
//               </div>
//               <div className="info">
//                 <BiChevronDown title="More Info" />
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </Container>
//   );
// };

// const Container = styled.div`
//   max-width: 230px;
//   width: 230px;
//   height: 100%;
//   cursor: pointer;
//   position: relative;

//   img {
//     border-radius: 0.2rem;
//     width: 100%;
//     height: 100%;
//     z-index: 10;
//     object-fit: cover;
//   }

//   .hover {
//     z-index: 99;
//     width: 20rem;
//     position: absolute;
//     top: -18vh;
//     left: 0;
//     border-radius: 0.3rem;
//     box-shadow: rgba(0, 0, 0, 0.75) 0px 3px 10px;
//     background-color: #181818;
//     transition: 0.3s ease-in-out;

//     .image-video-container {
//       position: relative;
//       height: 140px;

//       img,
//       video {
//         width: 100%;
//         height: 140px;
//         object-fit: cover;
//         border-radius: 0.3rem;
//         position: absolute;
//         top: 0;
//         left: 0;
//       }

//       video {
//         z-index: 1;            /* keep video behind */
//         pointer-events: none;  /* video won't block clicks */
//       }

//       img {
//         z-index: 2;
//       }
//     }

//     .info-container {
//       padding: 1rem;
//       gap: 0.5rem;
//       position: relative;
//       z-index: 10; /* ensure text/icons are above video */

//       h3 {
//         font-size: 1rem;
//         margin: 0;
//         cursor: pointer;
//       }
//     }

//     .icons {
//       display: flex;
//       justify-content: space-between;
//       align-items: center;

//       .controls {
//         display: flex;
//         gap: 1rem;
//       }

//       svg {
//         font-size: 1.5rem;
//         cursor: pointer;
//         transition: 0.3s ease-in-out;
//         color: white;

//         &:hover {
//           color: #b8b8b8;
//         }
//       }
//     }
//   }
// `;

// export default Card;











////========



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import video from "../assets/video.mp4";
import { IoPlayCircleSharp } from "react-icons/io5";
import { RiThumbUpFill, RiThumbDownFill } from "react-icons/ri";
import { BsCheck } from "react-icons/bs";
import { AiOutlinePlus } from "react-icons/ai";
import { BiChevronDown } from "react-icons/bi";
import { postJSON, del } from "../api"; // ✅ API helpers

const Card = ({ movieData, isLiked: initialLiked = false }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(initialLiked);
  const navigate = useNavigate();

  // ✅ Add movie to watchlist
  const addToWatchlist = async () => {
    try {
      await postJSON("/api/watchlist", {
        imdbID: movieData.imdbID,
        Title: movieData.Title,
        Year: movieData.Year,
        Poster: movieData.Poster,
        Type: movieData.Type,
      });
      setIsLiked(true);
    } catch (e) {
      console.error("Failed to add movie:", e);
    }
  };

  // ✅ Remove from watchlist
  const removeFromWatchlist = async () => {
    try {
      await del(`/api/watchlist/${movieData.imdbID}`);
      setIsLiked(false);
    } catch (e) {
      console.error("Failed to remove movie:", e);
    }
  };

  return (
    <Container
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Default Poster */}
      <img
        src={
          movieData.Poster !== "N/A"
            ? movieData.Poster
            : "https://via.placeholder.com/300x450?text=No+Image"
        }
        alt={movieData.Title}
      />

      {/* Hover Effect */}
      {isHovered && (
        <div className="hover">
          <div className="image-video-container">
            <img
              src={
                movieData.Poster !== "N/A"
                  ? movieData.Poster
                  : "https://via.placeholder.com/300x450?text=No+Image"
              }
              alt={movieData.Title}
              onClick={() => navigate("/player")}
            />
            <video src={video} autoPlay loop muted onClick={() => navigate("/player")} />
          </div>

          {/* Info + Icons */}
          <div className="info-container flex column">
            <h3 className="name" onClick={() => navigate("/player")}>
              {movieData.Title}
            </h3>

            <div className="icons flex j-between">
              <div className="controls flex">
                <IoPlayCircleSharp title="Play" onClick={() => navigate("/player")} />
                <RiThumbUpFill title="Like" />
                <RiThumbDownFill title="Dislike" />

                {/* ✅ Toggle Add / Remove */}
                {isLiked ? (
                  <BsCheck title="Remove From List" onClick={removeFromWatchlist} />
                ) : (
                  <AiOutlinePlus title="Add to My List" onClick={addToWatchlist} />
                )}
              </div>
              <div className="info">
                <BiChevronDown title="More Info" />
              </div>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
};

const Container = styled.div`
  max-width: 230px;
  width: 230px;
  height: 100%;
  cursor: pointer;
  position: relative;

  img {
    border-radius: 0.2rem;
    width: 100%;
    height: 100%;
    z-index: 10;
    object-fit: cover;
  }

  .hover {
    z-index: 99;
    width: 20rem;
    position: absolute;
    top: -18vh;
    left: 0;
    border-radius: 0.3rem;
    box-shadow: rgba(0, 0, 0, 0.75) 0px 3px 10px;
    background-color: #181818;
    transition: 0.3s ease-in-out;

    .image-video-container {
      position: relative;
      height: 140px;

      img,
      video {
        width: 100%;
        height: 140px;
        object-fit: cover;
        border-radius: 0.3rem;
        position: absolute;
        top: 0;
        left: 0;
      }

      video {
        z-index: 1;
        pointer-events: none;
      }

      img {
        z-index: 2;
      }
    }

    .info-container {
      padding: 1rem;
      gap: 0.5rem;
      position: relative;
      z-index: 10;

      h3 {
        font-size: 1rem;
        margin: 0;
        cursor: pointer;
      }
    }

    .icons {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .controls {
        display: flex;
        gap: 1rem;
      }

      svg {
        font-size: 1.5rem;
        cursor: pointer;
        transition: 0.3s ease-in-out;
        color: white;

        &:hover {
          color: #b8b8b8;
        }
      }
    }
  }
`;

export default Card;
