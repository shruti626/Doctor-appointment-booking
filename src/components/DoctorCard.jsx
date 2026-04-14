import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, ChevronRight } from 'lucide-react';
import './DoctorCard.css';

const DoctorCard = ({ doctor }) => {
  return (
    <div className="doctor-card animate-fade-in glass">
      <div className="doctor-card-header">
        <img src={doctor.image} alt={doctor.name} className="doctor-image" />
        <div className="rating-badge">
          <Star size={14} fill="currentColor" /> {doctor.rating}
        </div>
      </div>
      <div className="doctor-card-body">
        <h3 className="doctor-name">{doctor.name}</h3>
        <p className="doctor-spec">{doctor.specialization}</p>
        <div className="doctor-meta">
          <span className="meta-item"><Clock size={14} /> {doctor.experience} exp</span>
        </div>
        <Link to={`/doctor/${doctor.id}`} className="btn btn-outline card-btn">
          Book Appointment <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;
