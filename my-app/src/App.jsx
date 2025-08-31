import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Net from './pages/Net';
import Player from './pages/Player';
import MovieList from './pages/MovieList';
import MyList from './pages/MyList';
import MovieDetail from './pages/MovieDetail';
import Navbar from './components/Navbar';
// import MovieList from './pages/MovieList';
// import WatchList from './pages/WatchList';
// import MovieDetail from './pages/MovieDetail';

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
       <Route  path='/' element={<Net/>}/>
      <Route  path='/login' element={<Login/>}/>
      <Route  path='/signup' element={<SignUp/>}/>
     
      <Route  path='/player' element={<Player/>}/>
      <Route path="/movies" element={[<Navbar/>,<MovieList />]} />
      <Route path="/mylist" element={[<Navbar/>,<MyList />]} />  
      <Route path="/movie/:imdbID" element={[<Navbar/>,<MovieDetail/>]} />


      {/* <Route path="/movies" element={<MovieList />} />
  <Route path="/watchlist" element={<WatchList />} />
  <Route path="/movie/:imdbID" element={<MovieDetail />} /> */}




    </Routes>
    </BrowserRouter>
  )
}

export default App
