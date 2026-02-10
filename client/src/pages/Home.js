import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllLocations } from '../services/locationsAPI';

const Home = () => {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    const fetchLocations = async () => {
      const data = await getAllLocations();
      setLocations(data);
    };
    fetchLocations();
  }, []);

  return (
    <div>
      <h2>Explore Locations</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        {locations.map((location) => (
          <Link key={location.id} to={`/location/${location.id}`} style={{ textDecoration: 'none' }}>
            <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', cursor: 'pointer' }}>
              <h3>{location.name}</h3>
              <p>{location.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;