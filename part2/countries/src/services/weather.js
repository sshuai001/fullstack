import axios from "axios";

const baseUrl = "https://api.openweathermap.org/data/2.5";
const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

/**
 * 获取指定城市的当前天气（免费 API）
 * @param {string} city - 城市名称，例如 "London" 或 "Beijing"
 * @returns {Promise} 天气数据
 */
const getCurrentWeather = (city) => {
  const request = axios.get(`${baseUrl}/weather`, {
    params: {
      q: city,
      appid: apiKey,
      units: "metric",
    },
  });
  return request.then((response) => response.data);
};

/**
 * 根据经纬度获取天气（免费 API）
 * @param {number} lat - 纬度
 * @param {number} lon - 经度
 * @returns {Promise} 天气数据
 */
const getWeatherByCoords = (lat, lon) => {
  const request = axios.get(`${baseUrl}/weather`, {
    params: {
      lat: lat,
      lon: lon,
      appid: apiKey,
      units: "metric",
    },
  });
  return request.then((response) => response.data);
};

export default { getCurrentWeather, getWeatherByCoords };
