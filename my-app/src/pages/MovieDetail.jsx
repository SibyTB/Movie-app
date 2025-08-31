// src/pages/MovieDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styled from "styled-components";
import { getJSON, postJSON, del } from "../api";

export default function MovieDetail() {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    (async () => {
      const data = await getJSON(`/api/omdb/movie/${imdbID}`); // backend proxies OMDb detail
      setMovie(data);
    })();
  }, [imdbID]);

  useEffect(() => {
    (async () => {
      try {
        const wl = await getJSON("/api/watchlist", { page: 1, limit: 200 });
        setIsSaved(!!wl.items.find((x) => x.imdbID === imdbID));
      } catch {}
    })();
  }, [imdbID]);

  if (!movie)
    return (
      <Container>
        <p>⏳ Loading details…</p>
      </Container>
    );

  const toggleWatch = async () => {
    if (isSaved) {
      await del(`/api/watchlist/${imdbID}`);
      setIsSaved(false);
    } else {
      await postJSON("/api/watchlist", {
        imdbID: movie.imdbID,
        Title: movie.Title,
        Year: movie.Year,
        Poster: movie.Poster,
        Type: movie.Type,
      });
      setIsSaved(true);
    }
  };

  return (
    <Container>
      <Poster>
        <img src={movie.Poster} alt={movie.Title} />
      </Poster>
      <Details>
        <h2>
          {movie.Title} <span>({movie.Year})</span>
        </h2>
        <p>
          <strong>Genre:</strong> {movie.Genre}
        </p>
        <p>
          <strong>Plot:</strong> {movie.Plot}
        </p>
        <p>
          <strong>Actors:</strong> {movie.Actors}
        </p>
        <p>
          <strong>IMDB Rating:</strong> ⭐ {movie.imdbRating}
        </p>
        <ActionButton onClick={toggleWatch}>
          {isSaved ? "Remove from Watchlist" : "Add to Watchlist"}
        </ActionButton>
      </Details>
    </Container>
  );
}

const Container = styled.div`
  background: black;
  color: white;
  min-height: 100vh;
  padding: 2rem;
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  margin-top:100px;
 
`;

const Poster = styled.div`
  flex: 1;
  min-width: 280px;

  img {
    width: 100%;
    max-width: 350px;
    border-radius: 10px;
    box-shadow: 0 4px 15px rgba(255, 0, 0, 0.4);
  }
`;

const Details = styled.div`
  flex: 2;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  h2 {
    font-size: 2rem;
    margin-bottom: 1rem;

    span {
      color: #aaa;
      font-size: 1.2rem;
    }
  }

  p {
    font-size: 1.1rem;
    line-height: 1.6;
  }
`;

const ActionButton = styled.button`
  margin-top: 1.5rem;
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 6px;
  background: red;
  color: white;
  font-weight: bold;
  font-size: 1rem;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    opacity: 0.8;
    transform: scale(1.05);
  }
`;













