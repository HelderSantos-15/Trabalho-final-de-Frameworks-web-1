import { useState, useEffect } from "react";
import axios from "axios";
import "./NewPost.css";

const NewPost = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  const getPosts = async () => {
    try {
      const response = await axios.get(
        `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=5`
      );
      setPosts(response.data);
    } catch (err) {
      console.error("Erro ao buscar posts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPosts();
  }, [page]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !body) return;

    try {
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        { title, body, userId: 1 }
      );

      setPosts([response.data, ...posts]);
      setTitle("");
      setBody("");
      setError(null);
      alert("✅ Post criado com sucesso!");
    } catch (err) {
      console.error("Erro ao criar post:", err);
      setError("Erro ao criar post. Tente novamente.");
    }
  };

  return (
    <div className="posts-container">
      <div className="new-post-section">
        <h2>Criar Novo Post</h2>
        <form onSubmit={handleSubmit} className="new-post-form">
          <label>Título:</label>
          <input
            type="text"
            placeholder="Título do post"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Mensagem:</label>
          <textarea
            placeholder="Escreva sua mensagem..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          />

          <button type="submit">
            {loading ? "Carregando..." : "Criar Post"}
          </button>
        </form>

        {error && <p className="error">{error}</p>}
      </div>

      <div className="latest-posts-section">
        <h2>Últimos Posts</h2>
        {loading ? (
          <div className="spinner"></div>
        ) : posts.length === 0 ? (
          <p>Nenhum post encontrado.</p>
        ) : (
          <div className="posts-list">
            {posts.map((post) => (
              <a key={post.id} href={`/post/${post.id}`} className="post-card">
                <h3>{post.title}</h3>
                <p>{post.body}</p>
              </a>
            ))}
          </div>
        )}
        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Anterior
          </button>
          <button onClick={() => setPage(page + 1)}>Próximo</button>
        </div>
      </div>
    </div>
  );
};

export default NewPost;
