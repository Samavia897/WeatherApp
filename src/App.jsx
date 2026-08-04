import { useEffect, useState } from 'react';
import './App.css';

const Weather = () => {
  const [data, setData] = useState(null);
  const [cityName, setCityName] = useState("");
  const [searchCity, setSearchCity] = useState("Lahore"); // Default city
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!searchCity) return;
    
    const fetchWeather = async () => {
      setLoading(true);
      setError("");
      const apiKey = "2345d113a4fafa4ccd07f9f38bb219c2";
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${apiKey}&units=metric`;
      
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("City not found");
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [searchCity]);

  const handleSearch = () => {
    if (cityName.trim()) {
      setSearchCity(cityName);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className='body'>
      <div className='weather-card'>
        <h2 className='app-title'>Weather Forecast</h2>


        <div className='search-box'>
          <input
            className='search-input'
            type="text"
            value={cityName}
            onChange={(e) => setCityName(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search city..."
          />
          <button 
            disabled={!cityName.trim()} 
            className='search-btn' 
            onClick={handleSearch}
          >
            Search
          </button>
        </div>


        {loading && <p className="status-text">Fetching weather data...</p>}


        {error && <p className="error-text">❌ {error}</p>}


        {!loading && data && (
          <div className='weather-info'>
            <div className='main-info'>
              <img 
                className='weather-icon' 
                src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`} 
                alt={data.weather[0].description} 
              />
              <div className='temp-container'>
                <h1 className='temp'>{Math.round(data.main.temp)}°C</h1>
                <p className='description'>{data.weather[0].description}</p>
              </div>
            </div>

            <h3 className='city-name'>{data.name}, {data.sys.country}</h3>

            <div className='details-grid'>
              <div className='detail-item'>
                <span className='label'>Feels Like</span>
                <span className='value'>{Math.round(data.main.feels_like)}°C</span>
              </div>
              <div className='detail-item'>
                <span className='label'>Humidity</span>
                <span className='value'>{data.main.humidity}%</span>
              </div>
              <div className='detail-item'>
                <span className='label'>Wind Speed</span>
                <span className='value'>{data.wind.speed} m/s</span>
              </div>
              <div className='detail-item'>
                <span className='label'>Pressure</span>
                <span className='value'>{data.main.pressure} hPa</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;