import React, { use, useState } from 'react';
import './Countries.css'
import Country from '/Alvi/Webdev/React/learn-world/src/component//Country/Country';

const Countries = ({ countriesPromise }) => {
  const [visitedCountries, setvisitedCountries] = useState([])
  
  const handleVisitCountries = (country) => {
    const newVisitedCountries = [...visitedCountries, country];
    setvisitedCountries(newVisitedCountries);
    //console.log('Handle visited country clicked',country)
  }
  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;
  return (
    <div>
      <h1>In the countries : {countries.length}</h1>
      <h3>Total Country Visited: {visitedCountries.length}</h3>
      <ol>
        {visitedCountries.map(country => (
          <li key={country.cca3.cca3}>{country.name.common}</li>
        ))}
      </ol>
      <div className="countries">
        {countries.map(country => (
          <Country
            key={country.cca3.cca3}
            country={country}
            handleVisitCountries={handleVisitCountries}
          ></Country>
        ))}
      </div>
    </div>
  );
};
 
export default Countries;
