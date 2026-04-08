import React from 'react';
import { Container, Nav, Navbar, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router';
import "../styles/Menu.css";

const Menu = () => {
  let navigate = useNavigate();

  return (
    <Navbar expand="lg" className="custom-navbar" variant="dark" fixed="top">
      <Container fluid className="px-4">
        <Navbar.Brand 
          className="navbar-brand-custom d-flex align-items-center"
          onClick={() => navigate("/")}
          style={{ cursor: 'pointer' }}
        >
          <span className="me-2">🏥</span> 
          <span className="brand-text">Health Medical Record</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto nav-links">
            <Nav.Link onClick={() => navigate("/")}>🏠Home</Nav.Link>
            <Nav.Link onClick={() => navigate("/patient")}>🧑Patient</Nav.Link>
            <Nav.Link onClick={() => navigate("/doctor")}>👨‍⚕️Doctor</Nav.Link>
            <Nav.Link onClick={() => navigate("/appointment")}>📅Appointment</Nav.Link>
            <Nav.Link onClick={() => navigate("/healthrecord")}>📋Health Record</Nav.Link>
            <Nav.Link onClick={() => navigate("/medication")}>💊Medication</Nav.Link>
          </Nav>

          <Nav>
            <Button 
              variant="warning" 
              className="dashboard-btn fw-bold"
              onClick={() => navigate("/dashboard")}
            >
              DASHBOARD
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Menu;  