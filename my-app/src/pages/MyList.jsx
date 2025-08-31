// src/pages/MyList.jsx
import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import styled from "styled-components";
import { getJSON, del } from "../api";

export default function MyList() {
  const [sp, setSp] = useSearchParams();
  const page = Number(sp.get("page") || 1);
  const [data, setData] = useState({ items: [], total: 0, page: 1, pages: 1 });
  const [loading, setLoading] = useState(false);

  const fetchList = async () => {
    setLoading(true);
    try {
      const res = await getJSON("/api/watchlist", { page, limit: 8 });
      setData(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
  }, [page]);

  const removeItem = async (id) => {
    await del(`/api/watchlist/${id}`);
    fetchList();
  };

  return (
    <Container>
      <h2>📌 My Watch List</h2>

      {loading && <p>⏳ Loading…</p>}
      {!loading && data.items.length === 0 && (
        <EmptyBox>No movies saved yet.</EmptyBox>
      )}

      <Grid>
        {data.items.map((m) => (
          <Card key={m.imdbID}>
            <Poster src={m.Poster} alt={m.Title} />
            <Title>{m.Title}</Title>
            <Year>{m.Year}</Year>
            <Actions>
              <StyledLink to={`/movie/${m.imdbID}`}>View</StyledLink>
              <RemoveButton onClick={() => removeItem(m.imdbID)}>
                Remove
              </RemoveButton>
            </Actions>
          </Card>
        ))}
      </Grid>

      {data.pages > 1 && (
        <Pagination>
          <button disabled={page <= 1} onClick={() => setSp({ page: page - 1 })}>
            ◀ Prev
          </button>
          <span>
            Page {page} / {data.pages}
          </span>
          <button
            disabled={page >= data.pages}
            onClick={() => setSp({ page: page + 1 })}
          >
            Next ▶
          </button>
        </Pagination>
      )}
    </Container>
  );
}

const Container = styled.div`
  background: black;
  color: white;
  min-height: 100vh;
  padding: 2rem;
  margin-top:70px;
`;

const EmptyBox = styled.div`
  margin-top: 2rem;
  padding: 1rem;
  text-align: center;
  background: #222;
  border-radius: 8px;
  color: #bbb;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: 1.2rem;
  margin-top: 1.5rem;
`;

const Card = styled.div`
  background: #181818;
  border-radius: 10px;
  overflow: hidden;
  padding: 0.8rem;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s;
  &:hover {
    transform: scale(1.05);
  }
`;

const Poster = styled.img`
  width: 100%;
  height: 260px;
  object-fit: cover;
  border-radius: 6px;
`;

const Title = styled.h4`
  margin: 0.5rem 0 0.2rem;
  font-size: 1rem;
  font-weight: bold;
  color: white;
`;

const Year = styled.p`
  margin: 0;
  font-size: 0.9rem;
  opacity: 0.7;
`;

const Actions = styled.div`
  display: flex;
  gap: 8px;
  margin-top: auto;
`;

const StyledLink = styled(Link)`
  color: skyblue;
  text-decoration: none;
  font-weight: bold;
  &:hover {
    text-decoration: underline;
  }
`;

const RemoveButton = styled.button`
  background: red;
  border: none;
  color: white;
  padding: 0.4rem 0.8rem;
  border-radius: 4px;
  cursor: pointer;
  transition: 0.2s;
  &:hover {
    opacity: 0.8;
  }
`;

const Pagination = styled.div`
  margin-top: 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;

  button {
    padding: 0.5rem 1rem;
    border-radius: 4px;
    background: #222;
    color: white;
    border: none;
    cursor: pointer;
    transition: 0.2s;

    &:hover:not(:disabled) {
      background: red;
    }

    &:disabled {
      background: #444;
      cursor: not-allowed;
    }
  }

  span {
    font-size: 1rem;
  }
`;













