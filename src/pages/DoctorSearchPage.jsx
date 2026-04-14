import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import DoctorCard from '../components/DoctorCard';
import { Search } from 'lucide-react';
import './DoctorSearchPage.css';

const DoctorSearchPage = () => {
  const { doctors } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="search-page">
      <div className="hero-section">
        <div className="container hero-content">
          <h1 className="title">Find Your <span className="gradient-text">Specialist</span></h1>
          <p className="subtitle">Book appointments with top healthcare professionals near you.</p>
          
          <div className="search-bar glass">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search by doctor name or specialization..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="container results-section">
        <h2 className="section-title">Available Doctors</h2>
        {filteredDoctors.length > 0 ? (
          <div className="doctors-grid">
            {filteredDoctors.map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <p>No doctors found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorSearchPage;
