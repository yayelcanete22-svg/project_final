import React, { useEffect, useState } from "react";
import { Row, Col, Card, Container, Spinner, Alert } from "react-bootstrap";
import axios from "axios";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const [stats, setStats] = useState({
    patients: 0,
    doctors: 0,
    appointments: 0,
    records: 0,
    medications: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchStats = async () => {
    try {
      setLoading(true);
      // Fetch all data concurrently
      const [p, d, a, hr, m] = await Promise.all([
        axios.get("http://localhost:3005/api/patient"),
        axios.get("http://localhost:3005/api/doctor"),
        axios.get("http://localhost:3005/api/appointment"),
        axios.get("http://localhost:3005/api/healthrecord"),
        axios.get("http://localhost:3005/api/medication"),
      ]);

      setStats({
        patients: p.data.length,
        doctors: d.data.length,
        appointments: a.data.length,
        records: hr.data.length,
        medications: m.data.length,
      });
      setError(false);
    } catch (err) {
      console.error("Database connection error:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  // Professional Error State
  if (error) {
    return (
      <div className="dashboard-container error-state">
        <Container>
          <Row className="justify-content-center">
            <Col md={6}>
              <Alert variant="danger" className="text-center shadow-lg border-0 py-5">
                <div className="mb-3" style={{ fontSize: "3rem" }}>⚠️</div>
                <Alert.Heading className="fw-bold">Database Connection Failed</Alert.Heading>
                <p className="mb-0">
                  We are unable to retrieve data at this time. 
                  Please ensure your <strong>backend server</strong> is running and try again.
                </p>
              </Alert>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Container>
        <div className="text-center mb-5 mt-4">
          <h1 className="dashboard-title">🏥 Health Medical Records Dashboards</h1>
          <p className="text-muted fs-5">Comprehensive real-time overview of medical records</p>
        </div>

        {loading ? (
          <div className="text-center mt-5">
            <Spinner animation="border" variant="success" size="lg" />
            <p className="mt-3 text-muted">Fetching latest records...</p>
          </div>
        ) : (
          <Row className="g-4">
            <Col lg={4} md={6}>
              <Card className="stat-card patient-card shadow-sm h-100">
                <Card.Body>
                  <div className="icon-circle">🧑</div>
                  <h3>{stats.patients}</h3>
                  <p>Total Patients</p>
                </Card.Body>
              </Card>
            </Col>
            
            <Col lg={4} md={6}>
              <Card className="stat-card doctor-card shadow-sm h-100">
                <Card.Body>
                  <div className="icon-circle">👨‍⚕️</div>
                  <h3>{stats.doctors}</h3>
                  <p>Total Doctors</p>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={4} md={6}>
              <Card className="stat-card appointment-card shadow-sm h-100">
                <Card.Body>
                  <div className="icon-circle">📅</div>
                  <h3>{stats.appointments}</h3>
                  <p>Scheduled Appointments</p>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={6} md={6}>
              <Card className="stat-card record-card shadow-sm h-100">
                <Card.Body>
                  <div className="icon-circle">📋</div>
                  <h3>{stats.records}</h3>
                  <p>Health Records Filed</p>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={6} md={12}>
              <Card className="stat-card medication-card shadow-sm h-100">
                <Card.Body>
                  <div className="icon-circle">💊</div>
                  <h3>{stats.medications}</h3>
                  <p>Active Medications</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </Container>
    </div>
  );
};

export default Dashboard;