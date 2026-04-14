import React, { createContext, useContext, useState } from 'react';

const mockDoctors = [
  {
    id: 'd1',
    name: 'Dr. Sarah Jenkins',
    specialization: 'Cardiologist',
    experience: '12 years',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300',
    about: 'Dr. Jenkins is a renowned cardiologist specializing in advanced heart failure and transplant cardiology. She is dedicated to providing compassionate, evidence-based care.',
    reviews: [
      { id: 'r1', patient: 'Michael R.', rating: 5, comment: 'Exceptional care and very thorough in explaining the diagnosis.', date: '2023-10-12' },
      { id: 'r2', patient: 'Emma W.', rating: 4, comment: 'Great doctor, but the wait time was a bit long.', date: '2023-09-05' }
    ]
  },
  {
    id: 'd2',
    name: 'Dr. Marcus Chen',
    specialization: 'Dermatologist',
    experience: '8 years',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300',
    about: 'Dr. Chen specializes in medical and cosmetic dermatology. He stays up-to-date with the latest treatments for acne, eczema, and skin cancer prevention.',
    reviews: [
      { id: 'r3', patient: 'Linda K.', rating: 5, comment: 'Dr. Chen completely cleared my skin in just a few months!', date: '2023-11-20' }
    ]
  },
  {
    id: 'd3',
    name: 'Dr. Emily Foster',
    specialization: 'Pediatrician',
    experience: '15 years',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1594824436998-d40ce208eb67?auto=format&fit=crop&q=80&w=300&h=300',
    about: 'With 15 years of experience, Dr. Foster provides comprehensive care for infants, children, and adolescents, focusing on preventive health and developmental milestones.',
    reviews: [
      { id: 'r4', patient: 'David S.', rating: 5, comment: 'My kids love her! She is incredibly patient and kind.', date: '2023-10-22' },
      { id: 'r5', patient: 'Sarah B.', rating: 5, comment: 'Always takes the time to listen to my concerns as a parent.', date: '2023-08-15' }
    ]
  },
  {
    id: 'd4',
    name: 'Dr. James Wilson',
    specialization: 'Orthopedic Surgeon',
    experience: '20 years',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1537368910025-702800a41753?auto=format&fit=crop&q=80&w=300&h=300',
    about: 'Dr. Wilson is a board-certified orthopedic surgeon specializing in joint replacement and sports medicine.',
    reviews: []
  }
];

const mockAppointments = [
  {
    id: 'a1',
    doctorId: 'd1',
    doctorName: 'Dr. Sarah Jenkins',
    doctorImage: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300',
    date: '2024-05-15',
    timeSlot: '10:00 AM',
    status: 'Upcoming'
  },
  {
    id: 'a2',
    doctorId: 'd2',
    doctorName: 'Dr. Marcus Chen',
    doctorImage: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300',
    date: '2024-02-10',
    timeSlot: '02:30 PM',
    status: 'Completed'
  }
];

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [doctors] = useState(mockDoctors);
  const [appointments, setAppointments] = useState(mockAppointments);

  const bookAppointment = (appointmentData) => {
    const newAppointment = {
      ...appointmentData,
      id: `a${Date.now()}`,
      status: 'Upcoming'
    };
    setAppointments((prev) => [...prev, newAppointment]);
  };

  const cancelAppointment = (appointmentId) => {
    setAppointments((prev) =>
      prev.map((appt) =>
        appt.id === appointmentId ? { ...appt, status: 'Cancelled' } : appt
      )
    );
  };

  const rescheduleAppointment = (appointmentId, newDate, newTimeSlot) => {
    setAppointments((prev) =>
      prev.map((appt) =>
        appt.id === appointmentId
          ? { ...appt, date: newDate, timeSlot: newTimeSlot, status: 'Upcoming' }
          : appt
      )
    );
  };

  const addReview = (doctorId, reviewData) => {
     // For a real app, this would update the doctor. Here we just log or modify state if we wanted to
     console.log("Review added for", doctorId, reviewData);
  }

  return (
    <AppContext.Provider
      value={{
        doctors,
        appointments,
        bookAppointment,
        cancelAppointment,
        rescheduleAppointment,
        addReview
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
