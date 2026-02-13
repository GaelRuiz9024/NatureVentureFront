import React, { useState, useEffect } from "react";
import "./styles/UserInfo.css";
import { FaStar } from "react-icons/fa";
import axios from "axios";

// URL base del servidor de API (puedes cambiarla según tu configuración)
const API_BASE_URL = 'https://t7nkopxbh6.execute-api.us-east-1.amazonaws.com';

// Token estático para pruebas (deberías quitarlo en producción)
const STATIC_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6IkNvcm9uZWxHIiwiZ2FtZXJ0YWciOiJnYWVsQGdtYWlsLmNvbSIsImlhdCI6MTc0NTg2MjUyOSwiZXhwIjoxNzQ1ODY5NzI5fQ.O9DHOMU664Q_V5WePCyqclx42dBS91T4iUMxGrZfiSk';
const loggedInUserId = localStorage.getItem('userId'); // <-- Guarda el id del usuario loggeado

const UserInfo = () => {
  const [userStats, setUserStats] = useState({
    nivel: 1,
    dinero: 0,
    defensas: 0,
    powerups: 0,
    animales: 0,
    plantas: 0,
    animalesDescubiertos: [], // Asegurando que esté inicializado como arreglo
    plantasDescubiertas: []   // Asegurando que esté inicializado como arreglo
  });
  
  const [mejorasActivas, setMejorasActivas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Colores para los animales y plantas (mantenemos los originales para el ejemplo)
  const animalColors = ["#f48fb1", "#ffffff", "#424242", "#ccff90", "#a7ffeb", "#ff7043"];
  const plantColors = ["#b2ebf2", "#d1c4e9", "#c5e1a5", "#ffccbc"];
  
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // Obtener el ID del usuario desde localStorage o usar un valor predeterminado
        const userId = localStorage.getItem('userId') || '23'; 
        
        // Obtener el token de autorización del localStorage o usar el estático
        const token = localStorage.getItem('Token') || STATIC_TOKEN;
        
        // Configurar los headers de la petición
        const config = {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        };
        
        // Usar solo el endpoint getUserStats que ya incluye toda la información necesaria
        const statsResponse = await axios.get(
          `${API_BASE_URL}/estadisticas/stats/${userId}`, 
          config
        );
        
        // Actualizamos el estado con los datos recibidos del endpoint
        setUserStats(statsResponse.data);
        
        // NOTA: Ya no necesitamos hacer una petición separada para mejoras-activas
        // ya que podríamos incluir esa información en el endpoint /stats
        // Por ahora, dejamos un array vacío o podríamos tomar datos de ejemplo
        setMejorasActivas([
          // Ejemplos de mejoras activas (deberías obtener estos datos de tu endpoint /stats)
          // { ubicacion: "Jardín", fechaHoraInicio: new Date(), duracion: 2 }
        ]);
        
        setLoading(false);
      } catch (err) {
        console.error("Error al obtener información del usuario:", err);
        setError("No se pudo cargar la información del usuario");
        setLoading(false);
      }
    };
    
    fetchUserData();
  }, []);
  
  
  if (loading) return <div className="user-info loading">Cargando información del usuario...</div>;
  if (error) return <div className="user-info error">{error}</div>;
  
  // Mostrar solo los colores según la cantidad de animales/plantas descubiertos
  const animalColorsToShow = animalColors.slice(0, userStats.animales);
  const plantColorsToShow = plantColors.slice(0, userStats.plantas);
  
  return (
    <div className="user-info">
      <div className="info-container">
        {/* Left Side: Title and Known items */}
        <div className="left-section">
          <h2 className="user-info-title">User Info</h2>
        <div className="info-card">
            <h3 className="card-subtitle">Known Animals</h3>
            <div className="known-icons">
              {userStats.animales > 0 ? (
                userStats.animalesDescubiertos.map((id, index) => (
                  <span key={index} className="circle" style={{ backgroundColor: "#cde" }}>
                    <img
                      src={`/animales/${id}.png`}
                      alt={`Animal ${id}`}
                      className="circle-img"
                    />
                  </span>
                ))
              ) : (
                <span className="empty-message">No animals discovered yet</span>
              )}
            </div>

            <h3 className="card-subtitle">Known Plants</h3>
            <div className="known-icons">
              {userStats.plantas > 0 ? (
                userStats.plantasDescubiertas.map((id, index) => (
                  <span key={index} className="circle" style={{ backgroundColor: "#dfc" }}>
                    <img
                      src={`/plantas/${id}.png`}
                      alt={`Planta ${id}`}
                      className="circle-img"
                    />
                  </span>
                ))
              ) : (
                <span className="empty-message">No plants discovered yet</span>
              )}
            </div>

            
          
          </div>
        </div>
        
        {/* Right Side: Level and Stats */}
        <div className="right-section">
          <div className="level-card">
            <div className="level-section">
              <div className="level-row">
                <div className="level-info">
                  <div className="coin">
                    <FaStar />
                  </div>
                  <p className="level-label">Level {userStats.nivel}</p>
                </div>
              </div>
            </div>
            
            <div className="stats-section">
              <div className="stat-item">
                <p>Successful Defenses</p>
                <h3>{userStats.defensas || 0}</h3>
              </div>
              
              <div className="stat-item">
                <p>Utilized power-ups</p>
                <h3>{userStats.powerups || 0}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};



export default UserInfo;