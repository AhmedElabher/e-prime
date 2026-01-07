import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { BsCartDash } from "react-icons/bs";
import "../CSS/Nav.css";
import { VscAccount } from "react-icons/vsc";
import { Offcanvas } from "react-bootstrap";
import { useContext, useState } from "react";
import { FaBars } from "react-icons/fa";
import { Badge } from "react-bootstrap";
import { CartContext } from "./CartContext";
import { Link } from "react-router";
function Header({ GetProductsinCategory, categories }) {
  const [show, setShow] = useState(false);
  const { cart } = useContext(CartContext);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Navbar expand="lg" className="mynav p-3 navbar-dark">
        <Container fluid>
          <Navbar.Brand href="#" className="logo text-white fw-bold">
            E-PRIME
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="my-2 my-lg-0"
              style={{ maxHeight: "100px" }}
              navbarScroll
            ></Nav>

            <Form className="d-flex justify-content-center w-50 mx-auto">
              <Form.Control
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
              />
              <Button
                variant="outline-light"
                onClick={() => {
                  alert("we are sorry this service not available right now");
                }}
              >
                Search
              </Button>
            </Form>
            <div className="tools">
              <div className="cart-side">
                <Link to="/cart">
                  <BsCartDash className="cart" />
                </Link>
                <Badge bg="secondary">{cart.length}</Badge>
                <p>My Cart</p>
              </div>
              <div className="sign-in">
                <VscAccount
                  className="sign text-primary"
                  onClick={() => {
                    alert("Sorry this service not available right now");
                  }}
                />
                <p>Sign in</p>
              </div>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Navbar expand="lg" className="mynav-two p-2">
        <Container fluid className="d-flex align-items-center">
          {/* Burger Icon */}
          <FaBars
            className="text-white fs-2 me-3 burger"
            onClick={handleShow}
            style={{ cursor: "pointer" }}
          />
          {/* Links beside sidebar */}
          <Nav className="me-3 d-flex align-items-center navbar-links">
            <Link to="contact" className="contact-link">
              📞 Contact
            </Link>
          </Nav>
        </Container>
      </Navbar>

      {/* Sidebar Offcanvas */}
      <Offcanvas show={show} onHide={handleClose}>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title className="fw-bold">Hello, Sign in</Offcanvas.Title>
        </Offcanvas.Header>

        <Offcanvas.Body>
          <Nav className="flex-column">
            <Nav.Link className="fw-bold fs-5">Shop by Category</Nav.Link>
            {Array.isArray(categories) &&
              categories.map((cat, index) => {
                return (
                  <Nav.Link
                    key={index}
                    className="ms-3"
                    onClick={() => GetProductsinCategory(cat.slug)}
                  >
                    {cat.name}
                  </Nav.Link>
                );
              })}
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}

export default Header;
