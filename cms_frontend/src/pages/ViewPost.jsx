import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminPageNav from '../components/AdminPageNav';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Spinner from 'react-bootstrap/Spinner';
import Badge from 'react-bootstrap/Badge';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ViewPost = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/getallposts');
        console.log('API response data:', response.data);

        const data = response.data;

        // The actual posts array is inside "allPostDetails"
        if (data && Array.isArray(data.allPostDetails)) {
          setPosts(data.allPostDetails);
        } else {
          console.warn('Expected allPostDetails to be an array, got:', data);
          setPosts([]);
          setError('Unexpected data format from server');
        }
      } catch (err) {
        console.error('Failed to fetch posts:', err);
        setError('Failed to load posts. Please try again later.');
        toast.error('Could not fetch posts');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-vh-100 bg-light">
      <AdminPageNav />

      <Container className="py-5">
        <h1 className="mb-5 text-center fw-bold text-primary">All Blog Posts</h1>

        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
            <p className="mt-3 text-muted">Loading posts...</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger text-center py-4">{error}</div>
        ) : posts.length === 0 ? (
          <div className="alert alert-info text-center py-5">
            No posts found. Create your first post!
          </div>
        ) : (
          <Row xs={1} md={2} lg={3} className="g-4">
            {posts.map((post) => (
              <Col key={post._id || Math.random()}>
                <Card className="h-100 shadow-sm border-0 hover-lift">
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="fw-bold mb-3 text-primary">
                      {post.title || 'Untitled'}
                    </Card.Title>

                    <Card.Text className="text-muted mb-3 flex-grow-1">
                      {post.content?.substring(0, 120) || 'No content'}...
                    </Card.Text>

                    <div className="mt-auto d-flex justify-content-between align-items-center small">
                      <span className="text-muted">
                        By <strong>{post.author || 'Anonymous'}</strong>
                      </span>
                      <Badge bg="secondary" pill>
                        {formatDate(post.createdAt || post.date)}
                      </Badge>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>

      <ToastContainer position="bottom-right" theme="colored" />

      <style>{`
        .hover-lift {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .hover-lift:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 32px rgba(0,0,0,0.12) !important;
        }
      `}</style>
    </div>
  );
};

export default ViewPost;