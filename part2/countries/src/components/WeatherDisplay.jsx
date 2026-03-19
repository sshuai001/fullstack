const WeatherDisplay = ({ weather }) => {
  if (!weather) return null;

  return (
    <div>
      <h3>Weather in capital</h3>
      <p>temperature: {weather.main.temp}°C</p>
      <p>wind: {weather.wind.speed} m/s</p>
      <p>
        icon:{" "}
        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt="weather icon"
        />
      </p>
    </div>
  );
};

export default WeatherDisplay;
