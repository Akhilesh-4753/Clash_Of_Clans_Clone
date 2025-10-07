import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import supercellLogo from './assets/supercellLogo.png';
import store from './assets/store.svg';
import c from './assets/C.svg';
import m from './assets/M.svg';
import id from './assets/ID.svg';

function MainPage() {
  return (
    <div className="navbar-bg-image">
      <Navbar expand="lg" className="navbar-custom">
        <Container fluid className="d-flex justify-content-between navPosition align-items-center">
          <Navbar.Brand href="#home">
            <img height={50} src={supercellLogo} alt="Supercell Logo" className="logo-img" />
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" className='text-success' />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto text-center">
              <Nav.Link className="nav-link-custom" href="#games">Games</Nav.Link>
              <Nav.Link className="nav-link-custom" href="#careers">Careers</Nav.Link>
              <Nav.Link className="nav-link-custom" href="#support">Support</Nav.Link>
              <Nav.Link className="nav-link-custom" href="#about">About Us</Nav.Link>
            </Nav>

            <div className="d-flex gap-4 justify-content-center">
              <img className="icon-img" src={store} alt="store" />
              <img className="icon-img" src={c} alt="c" />
              <img className="icon-img" src={m} alt="m" />
              <img className="icon-img" src={id} alt="id" />
            </div>

          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>

  );
}

export default MainPage;