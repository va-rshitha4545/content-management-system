import { BrowserRouter, Routes, Route } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";

// Pages
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AdminDashboard from "./pages/AdminDashboard";
import AddPost from "./pages/AddPost";
import ViewPost from "./pages/ViewPost";
import UpdatePost from "./pages/UpdatePost";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<LoginPage />} />
        <Route path="/signup" element={<RegisterPage />} />

        {/* Admin / protected routes */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/add-post" element={<AddPost />} />
        <Route path="/view-posts" element={<ViewPost />} />
        <Route path="/update-posts" element={<UpdatePost />} />

        {/* Optional: 404 fallback */}
        <Route path="*" element={
          <div className="text-center py-5">
            <h1>404 - Page Not Found</h1>
            <p>The page you're looking for doesn't exist.</p>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;