# 🌤️ Weather Forecast App

A responsive React weather application built with a modern dark-mode Glassmorphism UI. It fetches real-time weather metrics worldwide using the OpenWeatherMap API.

---

## 📸 Preview

![App Screenshot](./preview.png)

---

## ✨ Features

- 🔍 **City Search:** Search any city using the input field or pressing the `Enter` key.
- 📍 **Default Location:** Loads weather for **Lahore** by default on launch.
- 🖼️ **Dynamic Icons:** Displays real-time weather icons directly from OpenWeatherMap.
- 📊 **Detailed Weather Metrics:**
  - **Feels Like:** Temperature perception.
  - **Humidity:** Atmospheric moisture level (%).
  - **Wind Speed:** Current speed in m/s.
  - **Pressure:** Atmospheric pressure in hPa.
- 🎨 **Modern Glassmorphism Design:** Custom CSS utilizing `backdrop-filter`, dark gradients, and responsive CSS Grid/Flexbox layout.
- ⚡ **Error & Loading States:** Interactive UI feedback while fetching data or handling invalid search queries.

---

## 🛠️ Tech Stack

- **Frontend Framework:** React.js (`useState`, `useEffect`)
- **Styling:** Custom Vanilla CSS3 (Google Fonts - Inter, Glassmorphism UI)
- **API:** [OpenWeatherMap API](https://openweathermap.org/api)

---

## 🚀 Getting Started

Follow these steps to run the project locally on your machine:

### 1. Clone the Repository
```bash
git clone https://github.com/Samavia897/weatherly-01.git
cd weatherly-01
```
### 2. Install Dependencies
```bash
npm install
```
### 3. Environment Variable Setup

Create a .env file in the root directory and place your OpenWeather API Key:
```env
VITE_WEATHER_API_KEY=2345d113a4fafa4ccd07f9f38bb219c2
```
### 4. Run the Development Server
```bash
npm run dev
```
## 📂 Project Structure
```bash
src/
 ├── App.css       # Custom Glassmorphism styles and layout grid
 ├── App.jsx       # Main Weather component logic and API fetching
 └── main.jsx      # React DOM entry point
 ```
## 📄 License
This project is open-source and available under the MIT License.
