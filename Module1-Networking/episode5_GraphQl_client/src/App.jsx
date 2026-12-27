import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

function App() {
  const [count, setCount] = useState(0)
  const GET_Continents = gql`
  query GetContinents {
    continents {
      id
      name
      countries {
        id
        name
        languages {
          id
          name
        }
      }
    }
  }
`;
  function DisplayLocations() {
    const { loading, error, data } = useQuery(GET_Continents);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error : {error.message}</p>;
    return (
      <div className="continents-container">
        {data.continents.map(({ id, name, countries }) => (
          <section key={id} className="continent-section">
            <h2 className="continent-title">{name}</h2>

            <div className="countries-grid">
              {countries.map((country) => (
                <div key={country.id} className="country-card">
                  <h3 className="country-name">{country.name}</h3>
                  <ul className="language-list">
                    {country.languages.map((language) => (
                      <li key={language.id} className="language-badge">
                        {language.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    );
  }
  return (
    <div>
      <h2>My first Apollo app 🚀</h2>
      <br />
      <DisplayLocations />
    </div>
  );
}

export default App
