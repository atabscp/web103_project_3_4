import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getLocationById } from '../services/locationsAPI';
import { getEventsByLocation } from '../services/eventsAPI';

const LocationDetail = () => {
  const { id } = useParams();
  const [location, setLocation] = useState(null);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const loc = await getLocationById(id);
      setLocation(loc);
      const evts = await getEventsByLocation(id);
      setEvents(evts);
    };
    fetchData();
  }, [id]);

  if (!location) return <div>Loading...</div>;

  const now = new Date();
  const formatTimeRemaining = (eventDate) => {
    const diff = new Date(eventDate) - now;
    if (diff < 0) return 'Event has passed';
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    return `${days} days remaining`;
  };

  return (
    <div>
      <Link to="/">← Back to Locations</Link>
      <h2>{location.name}</h2>
      <p>{location.description}</p>
      <h3>Upcoming Events</h3>
      <ul>
        {events.map((event) => (
          <li key={event.id} style={{ textDecoration: new Date(event.event_date) < now ? 'line-through' : 'none' }}>
            <strong>{event.title}</strong> - {event.description}
            <br /> Date: {new Date(event.event_date).toLocaleString()}
            <br /> {formatTimeRemaining(event.event_date)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LocationDetail;