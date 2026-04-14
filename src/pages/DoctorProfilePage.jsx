import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import BookingCalendar from '../components/BookingCalendar';
import ReviewList from '../components/ReviewList';
import { Star, Clock, ArrowLeft, Award } from 'lucide-react';
import './DoctorProfilePage.css';

const DoctorProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { doctors, bookAppointment } = useAppContext();
  
  const doctor = doctors.find(d => d.id === id);

  if (!doctor) {
    return (
      <div className="container not-found">
        <h2>Doctor not found</h2>
        <button className="btn btn-primary" onClick={() => navigate('/')}>Go Back</button>
      </div>
    );
  }

  const handleBook = (bookingData) => {
    bookAppointment({
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorImage: doctor.image,
      date: bookingData.date,
      timeSlot: bookingData.timeSlot
    });
    alert(`Appointment Confirmed for ${bookingData.date} at ${bookingData.timeSlot}! Redirecting to Dashboard...`);
    navigate('/dashboard');
  };

  return (
    <div className="profile-page container">
      <button className="btn btn-ghost back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Back to Search
      </button>

      <div className="profile-grid">
        <div className="profile-main">
          <div className="doctor-header glass animate-fade-in">
            <img src={doctor.image} alt={doctor.name} className="doctor-avatar" />
            <div className="doctor-info">
              <h1 className="title">{doctor.name}</h1>
              <p className="doctor-spec detail-pill"><Award size={16}/> {doctor.specialization}</p>
              
              <div className="doctor-stats">
                <span className="stat"><Star size={18} className="icon-warning"/> {doctor.rating} Rating</span>
                <span className="stat"><Clock size={18} className="icon-primary"/> {doctor.experience} Experience</span>
              </div>
            </div>
          </div>

          <div className="doctor-about glass animate-fade-in">
            <h3 className="section-title">About</h3>
            <p>{doctor.about}</p>
          </div>

          <div className="doctor-reviews glass animate-fade-in">
            <h3 className="section-title">Patient Reviews</h3>
            <ReviewList reviews={doctor.reviews} />
          </div>
        </div>

        <div className="profile-sidebar animate-fade-in">
          <BookingCalendar onBook={handleBook} />
        </div>
      </div>
    </div>
  );
};

export default DoctorProfilePage;
