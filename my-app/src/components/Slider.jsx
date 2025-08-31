// import React from 'react'
// import CardSlider from './CardSlider'

// const Slider = ({movies}) => {
//    const getMoviesFromRanga=(from,to)=>{
//     return movies.slice(from,to)

//    }

//   return (
//     <div>
//       <CardSlider title="Trendng Now" data={getMoviesFromRanga(0,10)} />
//       <CardSlider title="New Releases" data={getMoviesFromRanga(10,20)} />
//       <CardSlider title="BlockBuster" data={getMoviesFromRanga(20,30)} />
//       <CardSlider title="Popular" data={getMoviesFromRanga(30,40)} />
//       <CardSlider title="Action" data={getMoviesFromRanga(40,50)} />
//        <CardSlider title="Epics" data={getMoviesFromRanga(50,50)} />
//     </div>
//   )
// }

// export default Slider






import React from "react";
import CardSlider from "./CardSlider";

const Slider = ({ movies }) => {
  const getMoviesFromRange = (from, to) => {
    return movies.slice(from, to);
  };

  return (
    <div>
      <CardSlider title="Trending Now" data={getMoviesFromRange(0, 10)} />
      {/* <CardSlider title="New Releases" data={getMoviesFromRange(10, 20)} />
      <CardSlider title="BlockBuster" data={getMoviesFromRange(20, 30)} />
      <CardSlider title="Popular" data={getMoviesFromRange(30, 40)} />
      <CardSlider title="Action" data={getMoviesFromRange(40, 50)} />
      <CardSlider title="Epics" data={getMoviesFromRange(50, 60)} /> */}
    </div>
  );
};

export default Slider;

