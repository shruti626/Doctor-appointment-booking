import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import DoctorSearchPage from './pages/DoctorSearchPage';
import DoctorProfilePage from './pages/DoctorProfilePage';
import PatientDashboard from './pages/PatientDashboard';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<DoctorSearchPage />} />
            <Route path="/doctor/:id" element={<DoctorProfilePage />} />
            <Route path="/dashboard" element={<PatientDashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
