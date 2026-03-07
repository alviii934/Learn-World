import React, { useState } from 'react';
import './Country.css'

const country = ({ country, handleVisitCountries }) => {
  //console.log(country.area.area);
  //console.log(handleVisitCountries);
  const [visited, setVisited] = useState(false);

  const handleVisited = () => {
    // visited?setVisited(false):setVisited(true)
    //setVisited(visited ? false:true)
    setVisited(!visited);
    handleVisitCountries(country);
  };
  return (
    <div className={`country ${visited && 'country-visited'}`}>
      <img src={country.flags?.flags.png} />
      <h2>Name :{country.name.common}</h2>
      <p>Population :{country.population.population}</p>
      <p>
        Area :{country.area.area}{' '}
        {country.area.area > 300000 ? 'Big Countrt' : 'Small Country'}
      </p>
      <button onClick={handleVisited}>
        {visited ? 'Visited' : 'Not Visited'}
      </button>
    </div>
  );
};

export default country;

