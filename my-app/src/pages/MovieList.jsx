import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { getJSON, postJSON, del } from "../api";
import CardSlider from "../components/CardSlider";

export default function MovieList() {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState({});
  const [watchIdx, setWatchIdx] = useState({});
  const [searchResults, setSearchResults] = useState(null);

  const defaultTitles = ["batman", "spiderman", "nun"];

  // Load watchlist
  useEffect(() => {
    (async () => {
      try {
        const wl = await getJSON("/api/watchlist", { page: 1, limit: 200 });
        const map = {};
        wl.items.forEach((m) => (map[m.imdbID] = true));
        setWatchIdx(map);
      } catch {}
    })();
  }, []);

  // Load default movies
  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const results = await Promise.all(
          defaultTitles.map((t) => getJSON("/api/omdb/search", { q: t, page: 1 }))
        );
        setSections(
          results.map((res, i) => ({
            title: defaultTitles[i],
            movies: res.Search || [],
          }))
        );
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const add = async (m) => {
    setSaving((s) => ({ ...s, [m.imdbID]: true }));
    try {
      await postJSON("/api/watchlist", m);
      setWatchIdx((w) => ({ ...w, [m.imdbID]: true }));
    } finally {
      setSaving((s) => ({ ...s, [m.imdbID]: false }));
    }
  };

  const remove = async (imdbID) => {
    setSaving((s) => ({ ...s, [imdbID]: true }));
    try {
      await del(`/api/watchlist/${imdbID}`);
      setWatchIdx((w) => {
        const n = { ...w };
        delete n[imdbID];
        return n;
      });
    } finally {
      setSaving((s) => ({ ...s, [imdbID]: false }));
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const t = e.target.title.value.trim();
    if (!t) return alert("Title is required");
    setLoading(true);
    try {
      const res = await getJSON("/api/omdb/search", { q: t, page: 1 });
      setSearchResults({ title: t, movies: res.Search || [] });
    } catch (e) {
      setSearchResults({ title: t, movies: [] });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Content>
        {/* <h2>🎬 Movie List</h2> */}
        <form onSubmit={onSubmit} className="search-form">
          <input name="title" placeholder="Search a movie..." />
          <button type="submit">Search</button>
        </form>

        {loading && <p>⏳ Loading…</p>}

        {searchResults ? (
          <CardSlider
            title={`Results for "${searchResults.title}"`}
            data={searchResults.movies.map((m) => ({
              ...m,
              Poster: m.Poster !== "N/A"
                ? m.Poster
                : "https://via.placeholder.com/300x445?text=No+Image",
              isSaved: !!watchIdx[m.imdbID],
              saving: !!saving[m.imdbID],
              add: () => add(m),
              remove: () => remove(m.imdbID),
            }))}
          />
        ) : (
          sections.map((sec) => (
            <CardSlider
              key={sec.title}
              title={sec.title}
              data={sec.movies.map((m) => ({
                ...m,
                Poster: m.Poster !== "N/A"
                  ? m.Poster
                  : "https://via.placeholder.com/300x445?text=No+Image",
                isSaved: !!watchIdx[m.imdbID],
                saving: !!saving[m.imdbID],
                add: () => add(m),
                remove: () => remove(m.imdbID),
              }))}
            />
          ))
        )}
      </Content>
    </Container>
  );
}

const Container = styled.div`
  background: black;
  color: white;
  min-height: 100vh;
`;

const Content = styled.div`
  padding: 2rem;
  margin-top:80px;
  .search-form {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    input {
      padding: 0.6rem 1rem;
      border-radius: 4px;
      border: none;
      outline: none;
      font-size: 1rem;
    }
    button {
      padding: 0.6rem 1.2rem;
      border: none;
      border-radius: 4px;
      background: red;
      color: white;
      font-weight: bold;
      cursor: pointer;
    }
  }
`;
