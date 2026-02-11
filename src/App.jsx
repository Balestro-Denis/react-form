import { useState } from "react";
import "./App.css";
function App() {
  const [articles, setArticles] = useState([
    "Primo articolo",
    "Secondo articolo",
    "Terzo articolo",
  ]);

  const [newArticle, setNewArticle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (newArticle.trim() === "") return;

    setArticles([...articles, newArticle]);
    setNewArticle("");
  };

  return (
    <div className="container">
      <h1>Blog</h1>

      <ul>
        {articles.map((article, index) => (
          <li key={index}>{article}</li>
        ))}
      </ul>

      <form onSubmit={handleSubmit}>
        <input
          className="input"
          type="text"
          placeholder="Nuovo articolo"
          value={newArticle}
          onChange={(e) => setNewArticle(e.target.value)}
        />
        <button className="btn" type="submit">
          Aggiungi
        </button>
      </form>
    </div>
  );
}

export default App;
