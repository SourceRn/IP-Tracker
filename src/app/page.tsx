'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic'

// Modelo ed datos de Ipify
interface IpData {
  ip: string;
  location: {
    city: string;
    region: string;
    postalCode: string;
    timezone: string;
    lat: number;
    lng: number;
  }
  isp: string;
}

export default function Home() {

  // Estado para API
  const [data, setData] = useState<IpData | null>(null);
  // Estado para llamar API
  const [inputValue, setInputValue] = useState('');

  //Importacion dinamica del mapa, desactivando SSR
  const Map = dynamic(() => import('@/components/Map'), {
    ssr: false,
    loading: () => <p>Cargando mapa...</p> // Loading mientras carga script
  })


  // Funcion para llamar API
  const fetchIpData = async(ipAddress = '') => {
    try {
      const apiKey = process.env.NEXT_PUBLIC_IPIFY_KEY;
      // Si ipAddress esta vacio, la API devuelve la IP del usuario automaticamente
      const res = await fetch(
        `https://geo.ipify.org/api/v2/country,city?apiKey=${apiKey}&ipAddress=${ipAddress}`
      );

      if (!res.ok) throw new Error('Error al obtener datos');

      const jsonData = await res.json();
      setData(jsonData);

    } catch (error) {
      alert('Ocurrio un error o la IP no es valida');
    }
  };

  // useEffect ejecutado una vez, solo al cargar la pagina (montaje)
  useEffect(() => {
    fetchIpData(); // Llama a la API sin argumentos para obtener la IP del usuario
  }, []);

  // Manejar el submit del formulario
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    fetchIpData(inputValue);
  }

  return (
    <div className="flex flex-col h-screen relative">

      {/* -- SECCION SUPERIOR (HEADER + INPUT) -- */}
      <section className="w-full h-[35vh] bg-blue-600 p-6 flex flex-col items-center gap-6 z-10 relative">
        
        {/* Titulo */}
        <h1 className="text-white text-2xl md:text-3xl font-bold mt-4">
          IP Address Tracker
        </h1>

        {/* Input y Boton */}
        <form onSubmit={handleSubmit} className="w-full max-w-lg flex shadow-lg rounded-xl overflow-hidden">
          <input 
            type="text" 
            placeholder="Search for any IP address or domain"
            className="w-full p-4 text-sm md:text-lg outline-none cursor-pointer text-gray-800"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button className="bg-black hover:bg-gray-800 text-white px-6 font-bold transition-colors">
            {/* Por reemplazar por icono de flecha SVG */}
            &gt;
          </button>
        </form>
      </section>

      {/* -- CARD DE INFORMACION FLOTANTE -- */}
      <div className="w-[90%] max-w-5xl bg-white rounded-xl shadow-xl p-6 md:p-8
                      absolute top-[25vh] left-1/2 transform -translate-x-1/2 z-20
                      grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 text-center md:text-left">
        
        {/* Info Item 1 */}
        <div className="md:border-r md:border-gray-200">
          <p className="text-xs text-gray-500 font-bold tracking-wider uppercase mb-1">IP Address</p>
          <p className="text-xl md:text-2xl font-bold text-gray-800">
            {data ? data.ip : 'Loading...'}
          </p>
        </div>

        {/* Info Item 2 */}
        <div className="md:border-r md:border-gray-200">
          <p className="text-xs text-gray-500 font-bold tracking-wider uppercase mb-1">Location</p>
          <p className="text-xl md:text-2xl font-bold text-gray-800">
            {data ? `${data.location.city}, ${data.location.region}` : '...'}
          </p>
        </div>

        {/* Info Item 3 */}
        <div className="md:border-r md:border-gray-200">
          <p className="text-xs text-gray-500 font-bold tracking-wider uppercase mb-1">Timezone</p>
          <p className="text-xl md:text-2xl font-bold text-gray-800">
            {data ? `UTC ${data.location.timezone}` : '...'}
          </p>
        </div>

        {/* Info Item 4 */}
        <div className="md:border-r md:border-gray-200">
          <p className="text-xs text-gray-500 font-bold tracking-wider uppercase mb-1">ISP</p>
          <p className="text-xl md:text-2xl font-bold text-gray-800">
            {data ? data.isp : '...'} 
          </p>
        </div>
      </div>

      {/* -- ESPACIO PARA EL MAPA -- */}
      <section className="flex-1 bg-gray-200 z-0 relative">
        {data ? (
          <Map position={[data.location.lat, data.location.lng]} />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            Cargando Ubicacion...
          </div>
        )}
      </section>
    </div>
  );
}
