import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";

function LandingPageNav() {
  return (
    <Navbar id="nav-container" className="bg-body-tertiary" expand="lg">
      <Container fluid>
        {/* Brand / Logo */}
        <Navbar.Brand href="/" className="d-flex align-items-center">
          <img
            style={{ height: "60px", width: "60px", borderRadius: "50%" }}
            src="https://c8.alamy.com/compfr/dnp0df/le-logo-de-votre-blog-bulle-blogger-bloggers-blogging-website-dnp0df.jpg"
            alt="Ayan's Blogs Logo"
          />
          <h3 className="ms-2 mb-0">Ayan's Blogs</h3>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="landing-nav" />

        <Navbar.Collapse id="landing-nav">
          <div className="ms-auto">
            <a
              href="/signin"
              className="btn btn-primary d-flex align-items-center gap-2 text-decoration-none"
            >
              Sign In
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-box-arrow-right"           // fixed: class → className
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"                         // fixed: fill-rule → fillRule
                  d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z"
                />
                <path
                  fillRule="evenodd"
                  d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z"
                />
              </svg>
            </a>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default LandingPageNav;