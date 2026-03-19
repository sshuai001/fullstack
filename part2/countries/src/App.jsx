import { useState, useEffect } from "react";
import countries from "./services/countries";
import weatherService from "./services/weather";
import SearchForm from "./components/SearchForm";
import CountryList from "./components/CountryList";
import CountryDetail from "./components/CountryDetail";
import ErrorMessage from "./components/ErrorMessage";
import WarningMessage from "./components/WarningMessage";
import NoResultsMessage from "./components/NoResultsMessage";

function App() {
  const [country, setCountry] = useState("");
  const [allCountries, setAllCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  // 派生状态：直接根据 country 和 allCountries 计算
  const filteredCountries =
    country === ""
      ? []
      : allCountries.filter((c) =>
          c.name.common.toLowerCase().includes(country.toLowerCase()),
        );

  const showCountry = (country) => {
    setSelectedCountry(country);
  };

  useEffect(() => {
    countries
      .getAll()
      .then((data) => {
        setAllCountries(data);
      })
      .catch((err) => {
        setError("Network Error: Failed to fetch countries");
        console.error(err);
      });
  }, []);

  // 当选择国家时，获取首都天气
  useEffect(() => {
    if (selectedCountry?.capital?.[0]) {
      weatherService
        .getCurrentWeather(selectedCountry.capital[0])
        .then((data) => setWeather(data))
        .catch((err) => {
          console.error("Failed to fetch weather:", err);
          setWeather(null);
        });
    }
  }, [selectedCountry]);

  const findCountry = (e) => {
    e.preventDefault();
  };

  return (
    <div>
      <SearchForm
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        onSubmit={findCountry}
      />

      <ErrorMessage message={error} />

      {filteredCountries.length > 10 && <WarningMessage />}

      {filteredCountries.length > 0 &&
        filteredCountries.length <= 10 &&
        !selectedCountry && (
          <CountryList countries={filteredCountries} onSelect={showCountry} />
        )}

      {selectedCountry && (
        <CountryDetail
          country={selectedCountry}
          weather={weather}
          onBack={() => {
            setSelectedCountry(null);
            setWeather(null);
          }}
        />
      )}

      {country && filteredCountries.length === 0 && !error && (
        <NoResultsMessage />
      )}
    </div>
  );
}

export default App;
