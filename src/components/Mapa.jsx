import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, ZoomControl, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "../css/mapa.css";
import L from "leaflet";

const SupportIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#ffffff" viewBox="0 0 24 24">
    <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-2h2v2zm1.07-7.75l-.9.92C12.45 10.9 12 12 12 14h-2v-.5c0-1.4.45-2.7 1.36-3.64l1.24-1.26A2 2 0 0012 6a2 2 0 00-2 2H8a4 4 0 118 0c0 1.1-.45 2.1-1.93 3.25z"/>
  </svg>
);

const RecenterMap = ({ coords, lugares }) => {
  const map = useMap();
  useEffect(() => {
    if (lugares.length === 0) {
      map.setView(coords, 13);
    } else {
      const bounds = L.latLngBounds(lugares.map(l => [l.lat, l.lon]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [coords, lugares, map]);
  return null;
};

const Mapa = () => {
  const [coords, setCoords] = useState([40.4168, -3.7038]);
  const [inputVal, setInputVal] = useState("");
  const [lugares, setLugares] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSupportClick = () => {
    alert("¡Gracias por contactar! Te redirigiremos a nuestro soporte.");
  };

  const handleSearch = async () => {
    if (!inputVal.trim()) return alert("Escribe una búsqueda válida.");
    setLoading(true);

    try {
      const response = await fetch(
        `http://localhost:3001/search?q=${encodeURIComponent(inputVal)}&coords=${coords[0]},${coords[1]}`
      );
      if (!response.ok) throw new Error("Error en el proxy server");
      const data = await response.json();

      if (data.length > 0) {
        const results = data
          .map(item => ({
            id: item.place_id,
            lat: parseFloat(item.lat),
            lon: parseFloat(item.lon),
            display_name: item.display_name
          }))
          .filter(e => e.lat && e.lon);
        setLugares(results);
      } else {
        alert(`No se encontraron resultados para '${inputVal}'.`);
        setLugares([]);
      }
    } catch (err) {
      console.error(err);
      alert(`Error al buscar: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: "relative", width: "100%", height: "100vh" }}>
      {/* Buscador */}
      <div
        style={{
          position: "absolute",
          zIndex: 1100,
          top: 80,
          left: "50%",
          transform: "translateX(-50%)",
          background: "white",
          padding: 12,
          borderRadius: 10,
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          width: "400px",
          display: "flex",
          gap: 10
        }}
      >
        <input
          type="text"
          value={inputVal}
          onChange={e => setInputVal(e.target.value)}
          placeholder="Buscar (ej. restaurante, parque, gasolinera)"
          style={{ padding: 8, width: "100%", borderRadius: 6, border: "1px solid #ccc" }}
        />
        <button
          onClick={handleSearch}
          style={{ padding: "8px 14px", borderRadius: 6, background: "#007bff", color: "white", border: "none" }}
          disabled={loading}
        >
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </div>

      {/* Mapa */}
      <MapContainer center={coords} zoom={13} zoomControl={false} style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <ZoomControl position="topright" />
        <RecenterMap coords={coords} lugares={lugares} />
        {lugares.map(lugar => (
          <Marker key={lugar.id} position={[lugar.lat, lugar.lon]}>
            <Popup><strong>{lugar.display_name}</strong></Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Botón de soporte */}
      <button
        onClick={handleSupportClick}
        title="Soporte y Ayuda"
        style={{
          position: "absolute",
          bottom: 30,
          right: 20,
          zIndex: 1000,
          width: 80,
          height: 80,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#007bff",
          borderRadius: "50%",
          border: "none",
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
        }}
      >
        <SupportIcon />
      </button>
    </div>
  );
};

export default Mapa;
