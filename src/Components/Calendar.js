import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../css/styles-calendar.css';

const CalendarComponent = () => {
  const [date, setDate] = useState(new Date());
  const [day, setDay] = useState('');
  const [daysLeft, setDaysLeft] = useState('');
  const [selectRange, setSelectRange] = useState(false);
  const [daysBetween, setDaysBetween] = useState('');

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const onChange = (newDate) => {
    setDate(newDate);

    if (Array.isArray(newDate)) {
      setDay('');
      setDaysLeft('');
      const [start, end] = newDate;
      const diffInTime = Math.abs(end.getTime() - start.getTime());
      const diffInDays = Math.ceil(diffInTime / (1000 * 3600 * 24));
      setDaysBetween(diffInDays);
    } else {
      setDaysBetween('');
      setDay(days[newDate.getDay()]);

      const endOfYear = new Date(newDate.getFullYear(), 11, 31);
      const diffInTime = endOfYear.getTime() - newDate.getTime();
      const diffInDays = Math.ceil(diffInTime / (1000 * 3600 * 24));
      setDaysLeft(diffInDays);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6">
          <div className="form-check mb-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="rangeCheckbox"
              checked={selectRange}
              onChange={() => {
                setSelectRange(!selectRange);
                setDate(new Date());
                setDay('');
                setDaysLeft('');
                setDaysBetween('');
              }}
            />
            <label className="form-check-label" htmlFor="rangeCheckbox">
              Select Date Range
            </label>
          </div>
          <Calendar
            onChange={onChange}
            value={date}
            selectRange={selectRange}
          />
        </div>
        <div className="col-md-6 d-flex flex-column align-items-center justify-content-center">
          {day && <h2 className="display-4">{day}</h2>}
          {daysLeft && <p className="lead">{daysLeft} days until the end of the year.</p>}
          {daysBetween !== '' && <p className="lead">{daysBetween} days between selected dates.</p>}
          {Array.isArray(date) && (
            <p className="lead">Selected range: {date[0].toDateString()} - {date[1].toDateString()}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CalendarComponent;
