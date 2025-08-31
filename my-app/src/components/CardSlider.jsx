// import React from 'react'
// import Card from './Card'

// const CardSlider = ({data,title}) => {
//   return (
//     <div>
//         {
//             data.map((movie,index)=>{
//                 return <Card movieData={movie} index={index} key={movie.id}/>
//             })
//         }
      
//     </div>
//   )
// }

// export default CardSlider



import React, { useRef, useState } from "react";
import Card from "./Card";
import styled from "styled-components";
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";

const CardSlider = ({ data, title }) => {
  const [showControls, setShowControls] = useState(false);
  const [sliderPosition, setSliderPosition] = useState(0);
  const listRef = useRef();

  const handleDirection = (direction) => {
    if (!listRef.current) return;

    let distance = listRef.current.getBoundingClientRect().x - 70;

    if (direction === "left" && sliderPosition > 0) {
      listRef.current.style.transform = `translateX(${230 + distance}px)`;
      setSliderPosition(sliderPosition - 1);
    }

    if (direction === "right" && sliderPosition < 4) {
      listRef.current.style.transform = `translateX(${-230 + distance}px)`;
      setSliderPosition(sliderPosition + 1);
    }
  };

  return (
    <Container
      className="flex column"
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      <h1>{title}</h1>
      <div className="wrapper">
        {/* Left Arrow */}
        {showControls && (
          <div className="slider-action left flex j-center a-center">
            <AiOutlineLeft onClick={() => handleDirection("left")} />
          </div>
        )}

        {/* Slider */}
        <div className="flex slider" ref={listRef}>
          {/* {data.map((movie, index) => (
            <Card
              movieData={movie}
              index={index}
              key={`${movie.imdbID || "movie"}-${index}`} // ✅ safe unique key
            />
          ))} */}
          {data.map((movie, idx) => (
  <Card key={movie.imdbID || idx} movieData={movie} />
))}
        </div>

        {/* Right Arrow */}
        {showControls && (
          <div className="slider-action right flex j-center a-center">
            <AiOutlineRight onClick={() => handleDirection("right")} />
          </div>
        )}
      </div>
    </Container>
  );
};

const Container = styled.div`
  gap: 1rem;
  position: relative;
  padding: 2rem 0;

  h1 {
    margin-left: 50px;
  }

  .wrapper {
    position: relative;

    .slider {
      width: max-content;
      gap: 1rem;
      transform: translateX(0px);
      transition: 0.3s ease-in-out;
      margin-left: 50px;
    }

    .slider-action {
      position: absolute;
      z-index: 99;
      height: 100%;
      top: 0;
      bottom: 0;
      width: 50px;
      transition: 0.3s ease-in-out;
      background: rgba(0, 0, 0, 0.3);
      cursor: pointer;

      svg {
        font-size: 2rem;
        color: white;
      }
    }

    .left {
      left: 0;
    }
    .right {
      right: 0;
    }
  }
`;

export default CardSlider;
