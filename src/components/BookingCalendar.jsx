import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import './BookingCalendar.css';

const MOCK_SLOTS = {
  morning: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM'],
  evening: ['02:00 PM', '02:30 PM', '03:00 PM', '04:00 PM', '04:30 PM']
};

const getUpcomingDates = (daysCount) => {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < daysCount; i++) {
    const nextDate = new Date(today);
    nextDate.setDate(today.getDate() + i);
    dates.push(nextDate);
  }
  return dates;
};

const BookingCalendar = ({ onBook }) => {
  const [dates] = useState(getUpcomingDates(7));
  const [selectedDate, setSelectedDate] = useState(dates[0]);
  const [selectedSlot, setSelectedSlot] = useState(null);

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setSelectedSlot(null);
  };

  const handleBook = () => {
    if (selectedDate && selectedSlot) {
      onBook({
        date: selectedDate.toISOString().split('T')[0],
        timeSlot: selectedSlot
      });
    }
  };

  return (
    <div className="booking-widget glass">
      <div className="booking-header">
        <h3 className="section-title"><CalendarIcon size={20} /> Select a Date</h3>
        <div className="date-scroller">
          {dates.map((date, idx) => {
            const isSelected = selectedDate.toDateString() === date.toDateString();
            return (
              <button
                key={idx}
                className={`date-chip ${isSelected ? 'selected' : ''}`}
                onClick={() => handleDateSelect(date)}
              >
                <span className="date-day">{date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                <span className="date-num">{date.getDate()}</span>
                <span className="date-month">{date.toLocaleDateString('en-US', { month: 'short' })}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="slots-container animate-fade-in">
        <h3 className="section-title"><Clock size={20} /> Available Slots</h3>
        
        <div className="slot-group">
          <h4 className="slot-group-title">Morning</h4>
          <div className="slots-grid">
            {MOCK_SLOTS.morning.map((slot, idx) => (
              <button
                key={idx}
                className={`slot-btn ${selectedSlot === slot ? 'selected' : ''}`}
                onClick={() => setSelectedSlot(slot)}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        <div className="slot-group">
          <h4 className="slot-group-title">Evening</h4>
          <div className="slots-grid">
            {MOCK_SLOTS.evening.map((slot, idx) => (
              <button
                key={idx}
                className={`slot-btn ${selectedSlot === slot ? 'selected' : ''}`}
                onClick={() => setSelectedSlot(slot)}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button 
        className={`btn btn-primary book-btn ${!selectedSlot ? 'disabled' : ''}`}
        disabled={!selectedSlot}
        onClick={handleBook}
      >
        Confirm Appointment
      </button>
    </div>
  );
};

export default BookingCalendar;
