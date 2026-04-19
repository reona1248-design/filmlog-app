"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [movie, setMovie] = useState("");
  const [movies, setMovies] = useState<string[]>([]);

  // 初回読み込み（保存データを取得）
  useEffect(() => {
    const saved = localStorage.getItem("movies");
    if (saved) {
      setMovies(JSON.parse(saved));
    }
  }, []);

  // データが変わるたび保存
  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  const addMovie = () => {
    if (!movie) return;
    setMovies([...movies, movie]);
    setMovie("");
  };

  const deleteMovie = (index: number) => {
    const newMovies = movies.filter((_, i) => i !== index);
    setMovies(newMovies);
  };

  return (
    <main>
      <h1>FilmLog</h1>
      <p>映画を記録するアプリ</p>

      <input
        type="text"
        placeholder="映画タイトルを入力"
        value={movie}
        onChange={(e) => setMovie(e.target.value)}
      />

      <button onClick={addMovie}>追加</button>

      <ul>
        {movies.map((m, index) => (
          <li key={index}>
            {m}
            <button onClick={() => deleteMovie(index)}>削除</button>
          </li>
        ))}
      </ul>
    </main>
  );
}