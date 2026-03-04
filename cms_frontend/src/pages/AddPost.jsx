import React, { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AdminPageNav from '../components/AdminPageNav';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Spinner from 'react-bootstrap/Spinner';

const AddPost = () => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    content: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.title.trim() || !formData.author.trim() || !formData.content.trim()) {
      toast.error('All fields are required!');
      return;
    }

    setLoading(true);

    try {
      await axios.post('http://localhost:5000/api/addpost', formData);
      
      toast.success('Post created successfully! 🎉');
      
      // Reset form
      setFormData({
        title: '',
        author: '',
        content: '',
      });
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 bg-light">
      <AdminPageNav />
      
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={8} lg={7}>
            <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
              <div className="card-header bg-gradient-primary text-white py-4">
                <h2 className="mb-0 text-center">Create New Post</h2>
              </div>
              
              <div className="card-body p-4 p-md-5">
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-4" controlId="formTitle">
                    <Form.Label className="fw-bold">Post Title</Form.Label>
                    <Form.Control
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Enter an attractive title..."
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="formAuthor">
                    <Form.Label className="fw-bold">Author Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="author"
                      value={formData.author}
                      onChange={handleChange}
                      placeholder="Your name or pen name"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="formContent">
                    <Form.Label className="fw-bold">Content</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={8}
                      name="content"
                      value={formData.content}
                      onChange={handleChange}
                      placeholder="Write your blog content here..."
                      required
                    />
                  </Form.Group>

                  <div className="d-grid mt-5">
                    <Button 
                      variant="primary" 
                      type="submit" 
                      size="lg"
                      disabled={loading}
                      className="py-3 fw-bold"
                    >
                      {loading ? (
                        <>
                          <Spinner
                            as="span"
                            animation="border"
                            size="sm"
                            role="status"
                            aria-hidden="true"
                            className="me-2"
                          />
                          Creating Post...
                        </>
                      ) : (
                        'Publish Post'
                      )}
                    </Button>
                  </div>
                </Form>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      <ToastContainer position="top-right" autoClose={4000} theme="colored" />
    </div>
  );
};

export default AddPost;