import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  // 1. Obtenemos la IP que el frontend nos manda (si es que manda alguna)
  const { searchParams } = new URL(request.url);
  const ipAddress = searchParams.get('ip');

  // 2. Recuperamos la llave secreta (Solo visible en el servidor)
  const apiKey = process.env.IPIFY_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'API Key no configurada' }, { status: 500 });
  }

  try {
    // 3. Nuestro servidor llama a Ipify
    const url = `https://geo.ipify.org/api/v2/country,city?apiKey=${apiKey}&ipAddress=${ipAddress || ''}`;
    
    const res = await fetch(url);
    const data = await res.json();

    // 4. Devolvemos los datos limpios al frontend
    return NextResponse.json(data);

  } catch (error) {
    return NextResponse.json({ error: 'Error al obtener datos' }, { status: 500 });
  }
}