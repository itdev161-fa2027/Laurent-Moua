import { useState, useEffect, useContext } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PostCard from '../components/PostCard';
import Pagination from '../components/Pagination';
import { getPosts } from '../services/api';
import { AuthContext } from '../context/authContext';
import './Home.css';

const POSTS_PER_PAGE = 5;

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [totalPages, setTotalPages] = useState(1);
  const [totalPosts, setTotalPosts] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedPage = Number.parseInt(searchParams.get('page'), 10);
  const currentPage = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const { user } = useContext(AuthContext);

  const changePage = (nextPage) => {
    const params = new URLSearchParams(searchParams);
    if (nextPage <= 1) {
      params.delete('page');
    } else {
      params.set('page', String(nextPage));
    }
    setSearchParams(params);
  };

  const handleSearchChange = (event) => {
    setSearch(event.target.value);
    const params = new URLSearchParams(searchParams);
    params.delete('page');
    setSearchParams(params);
  };

  useEffect(() => {
    let cancelled = false;
    const timeoutId = setTimeout(async () => {
      try {
        setLoading(true);
        const data = await getPosts(search.trim(), currentPage, POSTS_PER_PAGE);
        if (!cancelled) {
          setPosts(data.posts);
          setTotalPages(data.totalPages);
          setTotalPosts(data.totalPosts);
          setError(null);
          if (data.currentPage !== currentPage) {
            setSearchParams((params) => {
              const nextParams = new URLSearchParams(params);
              if (data.currentPage <= 1) {
                nextParams.delete('page');
              } else {
                nextParams.set('page', String(data.currentPage));
              }
              return nextParams;
            }, { replace: true });
          }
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
  }, [search, currentPage, setSearchParams]);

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
          onChange={handleSearchChange}
          placeholder="Search posts by title or body..."
          aria-label="Search posts by title or body"
        />
        {search && (
          <button type="button" onClick={() => {
            setSearch('');
            const params = new URLSearchParams(searchParams);
            params.delete('page');
            setSearchParams(params);
          }} className="clear-search-button">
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

      {!error && totalPosts > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={changePage}
        />
      )}
    </div>
  );
};

export default Home;
