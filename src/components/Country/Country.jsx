import React, { useState } from 'react';
import './country.css'
const Country = ({country, handleVisitedCountries, handleVisitedFlag }) => {
    const [visited, setVisited] = useState(false)

    console.log(country.area)

    const handleVisited = () => {
        if(!visited){
        handleVisitedCountries(country);
    }
    setVisited(true);
        
    }
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src= {country?.flags?.flags?.png} alt=''/>
            <h3>Name:{country.name.common}</h3>
            <p>Population: {country.population.population}</p>
           <p>Languages: {Object.values(country.languages.languages).join(", ")}</p>
            <p>Region: {Object.values(country.region.region)}</p>
            <p>Area: {country.area.area}  {
                country.area.area > 30000 ? "Big Country": 'Small country'
            
             }</p>
             <button onClick={handleVisited}>
            {visited ? 'visited' : 'not visited'}
             </button>

             <button onClick={() =>{handleVisitedFlag(country?.flags?.flags?.png)}}>Add Visited Flag</button>
            
        </div>
    );
};

export default Country;