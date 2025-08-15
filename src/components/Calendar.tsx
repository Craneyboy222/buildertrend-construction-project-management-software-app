import React from 'react';
import { Calendar as ReactCalendar, CalendarProps } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const Calendar: React.FC<CalendarProps> = (props) => {
  return (
    <ReactCalendar {...props} aria-label="Calendar" />
  );
};

export default Calendar;
