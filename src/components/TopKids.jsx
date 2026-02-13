import React, { useState, useEffect } from 'react';
import './styles/TopKids.css';
import axios from 'axios';

// URL base del servidor de API (puedes cambiarla según tu configuración)
const API_BASE_URL = 'https://t7nkopxbh6.execute-api.us-east-1.amazonaws.com';

// Token estático para pruebas (deberías quitarlo en producción)
const STATIC_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6IkNvcm9uZWxHIiwiZ2FtZXJ0YWciOiJnYWVsQGdtYWlsLmNvbSIsImlhdCI6MTc0NTg2MjUyOSwiZXhwIjoxNzQ1ODY5NzI5fQ.O9DHOMU664Q_V5WePCyqclx42dBS91T4iUMxGrZfiSk';
const loggedInUserId = localStorage.getItem('userId'); // <-- Guarda el id del usuario loggeado

export default function TopKids() {
  // Show only top 10 kids
  const [topUsers, setTopUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchTopUsers = async () => {
      try {
        // Obtener el token de autorización del localStorage o usar el estático
        const token = localStorage.getItem('Token') || STATIC_TOKEN;
        
        // Configurar los headers de la petición
        const config = {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        };
        
        // Usar el endpoint getTopUsers con URL completa
        const response = await axios.get(`${API_BASE_URL}/estadisticas/ranking`, config);
        setTopUsers(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error al obtener el ranking:", err);
        setError("No se pudo cargar el ranking");
        setLoading(false);
      }
    };
    
    fetchTopUsers();
  }, []);
  
  if (loading) return <div className="topkids loading">Cargando ranking...</div>;
  if (error) return <div className="topkids error">{error}</div>;
  
  const formatGameTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    const seconds = 0;
  
    return `${hours}:${remainingMinutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };
  
  
  return (
    <div className="topkids">
      <h2>Global Ranking</h2>
      <div className="table-container">
        <div className="table-header">
          <div>Position</div>
          <div>Nickname</div>
          <div>In Game Time</div>
          <div>Level</div>
        </div>
        <div className="table-body">
        {topUsers.length > 0 ? (
  topUsers.map((user, i) => {
    const isLoggedUser = user.id.toString() === loggedInUserId; // Compara id
    const isFirstPlace = i === 0;
    return (
      <div 
        className={`table-row ${isFirstPlace ? 'first' : isLoggedUser ? 'logged-user' : ''}`} 
        key={user.id}
      >
        <div>{i + 1}</div>
        <div>{user.nickname}</div>
        <div>{formatGameTime(user.tiempo)}</div>
        <div>{user.nivel}</div>
      </div>
    );
  })
) : (
  [...Array(10)].map((_, i) => (
    <div 
      className={`table-row ${i === 0 ? 'first' : ''}`} 
      key={i}
    >
      <div>{i + 1}</div>
      <div>Name</div>
      <div>0:00:00</div>
      <div>X</div>
    </div>
  ))
)}

        </div>
      </div>
    </div>
  );
}