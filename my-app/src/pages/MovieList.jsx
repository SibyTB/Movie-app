// import React, { useEffect, useState } from "react";
// import styled from "styled-components";
// import { getJSON, postJSON, del } from "../api";
// import CardSlider from "../components/CardSlider";

// export default function MovieList() {
//   const [sections, setSections] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [saving, setSaving] = useState({});
//   const [watchIdx, setWatchIdx] = useState({});
//   const [searchResults, setSearchResults] = useState(null);

//   const defaultTitles = ["batman", "spiderman", "nun"];

//   // Load watchlist
//   useEffect(() => {
//     (async () => {
//       try {
//         const wl = await getJSON("/api/watchlist", { page: 1, limit: 200 });
//         const map = {};
//         wl.items.forEach((m) => (map[m.imdbID] = true));
//         setWatchIdx(map);
//       } catch {}
//     })();
//   }, []);

//   // Load default movies
//   useEffect(() => {
//     (async () => {
//       setLoading(true);
//       try {
//         const results = await Promise.all(
//           defaultTitles.map((t) => getJSON("/api/omdb/search", { q: t, page: 1 }))
//         );
//         setSections(
//           results.map((res, i) => ({
//             title: defaultTitles[i],
//             movies: res.Search || [],
//           }))
//         );
//       } catch (e) {
//         console.error(e);
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   const add = async (m) => {
//     setSaving((s) => ({ ...s, [m.imdbID]: true }));
//     try {
//       await postJSON("/api/watchlist", m);
//       setWatchIdx((w) => ({ ...w, [m.imdbID]: true }));
//     } finally {
//       setSaving((s) => ({ ...s, [m.imdbID]: false }));
//     }
//   };

//   const remove = async (imdbID) => {
//     setSaving((s) => ({ ...s, [imdbID]: true }));
//     try {
//       await del(`/api/watchlist/${imdbID}`);
//       setWatchIdx((w) => {
//         const n = { ...w };
//         delete n[imdbID];
//         return n;
//       });
//     } finally {
//       setSaving((s) => ({ ...s, [imdbID]: false }));
//     }
//   };

//   const onSubmit = async (e) => {
//     e.preventDefault();
//     const t = e.target.title.value.trim();
//     if (!t) return alert("Title is required");
//     setLoading(true);
//     try {
//       const res = await getJSON("/api/omdb/search", { q: t, page: 1 });
//       setSearchResults({ title: t, movies: res.Search || [] });
//     } catch (e) {
//       setSearchResults({ title: t, movies: [] });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Container>
//       <Content>
//         {/* <h2>🎬 Movie List</h2> */}
//         <form onSubmit={onSubmit} className="search-form">
//           <input name="title" placeholder="Search a movie..." />
//           <button type="submit">Search</button>
//         </form>

//         {loading && <p>⏳ Loading…</p>}

//         {searchResults ? (
//           <CardSlider
//             title={`Results for "${searchResults.title}"`}
//             data={searchResults.movies.map((m) => ({
//               ...m,
//               Poster: m.Poster !== "N/A"
//                 ? m.Poster
//                 : "https://via.placeholder.com/300x445?text=No+Image",
//               isSaved: !!watchIdx[m.imdbID],
//               saving: !!saving[m.imdbID],
//               add: () => add(m),
//               remove: () => remove(m.imdbID),
//             }))}
//           />
//         ) : (
//           sections.map((sec) => (
//             <CardSlider
//               key={sec.title}
//               title={sec.title}
//               data={sec.movies.map((m) => ({
//                 ...m,
//                 Poster: m.Poster !== "N/A"
//                   ? m.Poster
//                   : "https://via.placeholder.com/300x445?text=No+Image",
//                 isSaved: !!watchIdx[m.imdbID],
//                 saving: !!saving[m.imdbID],
//                 add: () => add(m),
//                 remove: () => remove(m.imdbID),
//               }))}
//             />
//           ))
//         )}
//       </Content>
//     </Container>
//   );
// }

// const Container = styled.div`
//   background: black;
//   color: white;
//   min-height: 100vh;
// `;

// const Content = styled.div`
//   padding: 2rem;
//   margin-top:80px;
//   .search-form {
//     display: flex;
//     gap: 0.5rem;
//     margin-bottom: 1.5rem;
//     input {
//       padding: 0.6rem 1rem;
//       border-radius: 4px;
//       border: none;
//       outline: none;
//       font-size: 1rem;
//     }
//     button {
//       padding: 0.6rem 1.2rem;
//       border: none;
//       border-radius: 4px;
//       background: red;
//       color: white;
//       font-weight: bold;
//       cursor: pointer;
//     }
//   }
// `;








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

  const [page, setPage] = useState(1);       // ✅ pagination state
  const [totalResults, setTotalResults] = useState(0);

  const defaultTitles = ["batman", "Harry", "nun"];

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

  // Load default sections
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

  // ✅ Handle search with pagination
  const onSubmit = async (e) => {
    e.preventDefault();
    const t = e.target.title.value.trim();
    if (!t) return alert("Title is required");
    setPage(1); // reset page when new search
    await fetchSearch(t, 1);
  };

  const fetchSearch = async (query, pageNo) => {
    setLoading(true);
    try {
      const res = await getJSON("/api/omdb/search", { q: query, page: pageNo });
      setSearchResults({
        title: query,
        movies: res.Search || [],
      });
      setTotalResults(parseInt(res.totalResults || "0", 10)); // ✅ store total results
    } catch (e) {
      setSearchResults({ title: query, movies: [] });
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Pagination controls
  const totalPages = Math.ceil(totalResults / 10);

  return (
    <Container>
      <Content>
        <form onSubmit={onSubmit} className="search-form">
          <input name="title" placeholder="Search a movie..." />
          <button type="submit">Search</button>
        </form>

        {loading && <p>⏳ Loading…</p>}

        {searchResults ? (
          <>
            <CardSlider
              title={`Results for "${searchResults.title}" (Page ${page})`}
              data={searchResults.movies.map((m) => ({
                ...m,
                Poster:
                  m.Poster !== "N/A"
                    ? m.Poster
                    : "https://via.placeholder.com/300x445?text=No+Image",
                isSaved: !!watchIdx[m.imdbID],
                saving: !!saving[m.imdbID],
                add: () => add(m),
                remove: () => remove(m.imdbID),
              }))}
            />

            {/* ✅ Pagination buttons */}
            {totalPages > 1 && (
              <Pagination>
                <button
                  disabled={page <= 1}
                  onClick={() => {
                    const newPage = page - 1;
                    setPage(newPage);
                    fetchSearch(searchResults.title, newPage);
                  }}
                >
                  ◀ Prev
                </button>
                <span>
                  Page {page} / {totalPages}
                </span>
                <button
                  disabled={page >= totalPages}
                  onClick={() => {
                    const newPage = page + 1;
                    setPage(newPage);
                    fetchSearch(searchResults.title, newPage);
                  }}
                >
                  Next ▶
                </button>
              </Pagination>
            )}
          </>
        ) : (
          sections.map((sec) => (
            <CardSlider
              key={sec.title}
              title={sec.title}
              data={sec.movies.map((m) => ({
                ...m,
                Poster:
                  m.Poster !== "N/A"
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
  margin-top: 80px;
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

const Pagination = styled.div`
  margin-top: 1.5rem;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;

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
`;

