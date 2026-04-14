import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Calendar as CalendarIcon, Clock, XCircle, RefreshCw, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './PatientDashboard.css';

const PatientDashboard = () => {
  const { appointments, cancelAppointment } = useAppContext();
  const [activeTab, setActiveTab] = useState('upcoming');
  const navigate = useNavigate();

  const upcomingAppointments = appointments.filter(a => a.status === 'Upcoming');
  const pastAppointments = appointments.filter(a => a.status !== 'Upcoming');

  const displayedAppointments = activeTab === 'upcoming' ? upcomingAppointments : pastAppointments;

  const handleCancel = (id) => {
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      cancelAppointment(id);
    }
  };

  const handleReschedule = (doctorId) => {
    // Navigate strictly back to doctor profile so they use the calendar again
    navigate(`/doctor/${doctorId}`);
  };

  return (
    <div className="dashboard-page container">
      <div className="dashboard-header animate-fade-in">
        <h1 className="title">Patient Dashboard</h1>
        <p className="subtitle">Manage your medical appointments</p>
      </div>

      <div className="tabs glass animate-fade-in">
        <button 
          className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
          onClick={() => setActiveTab('upcoming')}
        >
          Upcoming Appointments
          <span className="badge badge-warning">{upcomingAppointments.length}</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === 'past' ? 'active' : ''}`}
          onClick={() => setActiveTab('past')}
        >
          Past / Cancelled
        </button>
      </div>

      <div className="appointments-list">
        {displayedAppointments.length === 0 ? (
          <div className="no-appointments glass">
            <CalendarIcon size={48} className="icon-muted" />
            <p>No {activeTab} appointments found.</p>
            {activeTab === 'upcoming' && (
              <button className="btn btn-primary mt-4" onClick={() => navigate('/')}>
                Find a Doctor
              </button>
            )}
          </div>
        ) : (
          displayedAppointments.map((appt) => (
            <div key={appt.id} className="appt-card glass animate-fade-in">
              <img src={appt.doctorImage} alt="Doctor" className="appt-avatar" />
              <div className="appt-info">
                <h3 className="appt-doctor">{appt.doctorName}</h3>
                <div className="appt-datetime">
                  <span><CalendarIcon size={16}/> {appt.date}</span>
                  <span><Clock size={16}/> {appt.timeSlot}</span>
                </div>
                <div className="appt-status">
                  Status: 
                  <span className={`status-badge ${appt.status.toLowerCase()}`}>
                     {appt.status}
                  </span>
                </div>
              </div>
              
              {appt.status === 'Upcoming' && (
                <div className="appt-actions">
                  <button className="btn btn-outline" onClick={() => handleReschedule(appt.doctorId)}>
                    <RefreshCw size={16}/> Reschedule
                  </button>
                  <button className="btn btn-danger" onClick={() => handleCancel(appt.id)}>
                    <XCircle size={16}/> Cancel
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PatientDashboard;
