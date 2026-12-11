import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { getPosts } from '../services/api';
import { AuthContext } from '../context/authContext';
import './Home.css';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    let cancelled = false;

    const timeoutId = setTimeout(async () => {
      try {
        setLoading(true);
        const data = await getPosts(search.trim());
        if (!cancelled) {
          setPosts(data);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError('Failed to load posts. Make sure the backend server is running.');
          console.error(err);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [search]);

  return (
    <div className="container">
      <div className="home-header">
        <h1>Recent Posts</h1>
        {user ? (
          <Link to="/posts/create" className="create-post-button">
            Create New Post
          </Link>
        ) : (
          <p className="auth-message">
            <Link to="/login">Login</Link> or <Link to="/register">register</Link> to create posts.
          </p>
        )}
      </div>

      <div className="search-bar">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search posts by title or body..."
          aria-label="Search posts by title or body"
        />
        {search && (
          <button type="button" onClick={() => setSearch('')} className="clear-search-button">
            Clear
          </button>
        )}
      </div>

      <div className="posts-list" aria-live="polite">
        {loading ? (
          <p className="loading">Loading posts...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : posts.length === 0 ? (
          <div className="no-posts">
            <p>{search.trim() ? 'No posts match your search.' : 'No posts yet. Check back later!'}</p>
          </div>
        ) : (
          posts.map((post) => <PostCard key={post._id} post={post} />)
        )}
      </div>
    </div>
  );
};

export default Home;
