import React from 'react';
import "../styles/Home.css"

const Home = () => {
  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Health Medical Record Tracking </h1>
        <p>Manage your patients' health records easily and securely.</p>
      </header>
      <section className="home-features">
        <div className="feature-card">
          <h2>Patient Records</h2>
        </div>
        <div className="feature-card">
          <h2>Health Monitoring</h2>
        </div>
        <div className="feature-card">
          <h2>Secure Access</h2>
          
        </div>
      </section>
    </div>
  );
}

export default Home;