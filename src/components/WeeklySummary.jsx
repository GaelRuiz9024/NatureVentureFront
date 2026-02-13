import React, { useState, useEffect } from 'react';
import './styles/WeeklySummary.css';
import axios from 'axios';

const API_BASE_URL = 'https://t7nkopxbh6.execute-api.us-east-1.amazonaws.com';
const STATIC_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6IkNvcm9uZWxHIiwiZ2FtZXJ0YWciOiJnYWVsQGdtYWlsLmNvbSIsImlhdCI6MTc0NTg2MjUyOSwiZXhwIjoxNzQ1ODY5NzI5fQ.O9DHOMU664Q_V5WePCyqclx42dBS91T4iUMxGrZfiSk';

export default function WeeklySummary() {
  const [weeklyData, setWeeklyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const translateDay = (englishDay) => {
    const translations = {
      'Monday': 'Lun',
      'Tuesday': 'Mar',
      'Wednesday': 'Mié',
      'Thursday': 'Jue',
      'Friday': 'Vie',
      'Saturday': 'Sáb',
      'Sunday': 'Dom'
    };
    return translations[englishDay] || englishDay;
  };

  useEffect(() => {
    const fetchWeeklySummary = async () => {
      try {
        const userId = localStorage.getItem('userId') || '23'; 
        const token = localStorage.getItem('Token') || STATIC_TOKEN;
        
        const config = {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        };

        const response = await axios.get(`${API_BASE_URL}/estadisticas/weeklySummary/${userId}`, config);
        setWeeklyData(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error al obtener el resumen semanal:", err);
        setError("No se pudo cargar el resumen semanal");
        setLoading(false);
      }
    };

    fetchWeeklySummary();
  }, []);

  const processChartData = () => {
    const allDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  
    if (!weeklyData || weeklyData.length === 0) {
      return {
        bars: [0, 0, 0, 0, 0, 0, 0],
        days: allDays.map(day => translateDay(day))
      };
    }

    const chartData = allDays.map(day => {
      const dayData = weeklyData.find(item => item.dia === day);
      return dayData ? Math.round((Number(dayData.total) ))  : 0;
    });
  
    return {
      bars: chartData,
      days: allDays.map(day => translateDay(day))
    };
  };
  
  const chartData = processChartData();
  const maxVal = Math.max(...chartData.bars);

  // Cálculo correcto del día de hoy
  const todayIndex = (new Date().getDay() === 0 ? 6 : new Date().getDay() - 1);

  if (loading) return <div className="weeklysummary loading">Cargando resumen semanal...</div>;
  if (error) return <div className="weeklysummary error">{error}</div>;

  return (
    <div className="weeklysummary">
      <h2>Weekly Summary</h2>
      <hr />
      <div className="chart-container">
        <div className="chart-bg">
          {[...Array(5)].map((_, i) => (
            <div className="grid-line" key={i}></div>
          ))}
        </div>
        <div className="chart">
          {chartData.bars.map((val, i) => (
            <div className="bar-container" key={i}>
              <div className="bar">
              <div className="bar-value">{val > 0 ? val : ''}</div>
              <div 
                className={`fill ${i === todayIndex ? 'today' : ''}`}
                style={{ 
                  height: `${Math.max(5, (val * 80))}%`
                }}
              >
                {i === todayIndex && (
                  <div className="bar-shine"></div>
                )}
                {val === maxVal && val > 0 && (
                  <div className="crown-icon">👑</div>
                )}
              </div>
              <span className="day-label">{chartData.days[i]}</span>
            </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
