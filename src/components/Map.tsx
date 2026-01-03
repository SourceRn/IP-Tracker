'use client';

import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect } from 'react';

// -- Fix para los iconos de leafleten Next.js --
// Sin esto, el marcador se ve roto
const icon = L.icon({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

// Componente auxiliar para mover la camara cuando cambian las coordenadas
function RecenterMap({ lat, lng }: { lat: number, lng: number }) {
    const map = useMap();
    useEffect(() => {
        map.flyTo([lat, lng], 13, { animate: true });
    }, [lat, lng, map]);
    return null;
}

interface MapProps {
    position: [number, number]; // Tupla de latitud y longitud
}

export default function Map({ position }: MapProps) {
    return(
        <MapContainer
            center={position}
            zoom={13}
            scrollWheelZoom={true}
            className='h-full w-full z-0'
        >
            <TileLayer 
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={position} icon={icon}>
                <Popup>
                    Aqui esta la IP
                </Popup>
            </Marker>

            {/* Esto actualiza la vista cuando cambia la IP */}
            <RecenterMap lat={position[0]} lng={position[1]}/>
        </MapContainer>
    );
}