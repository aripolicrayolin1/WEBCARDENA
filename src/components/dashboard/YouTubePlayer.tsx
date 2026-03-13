
"use client";

import { useState, useEffect } from "react";
import { Loader2, Youtube, AlertCircle } from "lucide-react";

interface YouTubePlayerProps {
  searchQuery: string;
}

export function YouTubePlayer({ searchQuery }: YouTubePlayerProps) {
  const [videoId, setVideoId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // TU API KEY DE YOUTUBE
  const API_KEY = "AIzaSyADOoCmVQbCxyKL0bRp_sctAgoeSito8JY";

  useEffect(() => {
    if (!searchQuery) {
      setLoading(false);
      return;
    }

    async function fetchVideo() {
      setLoading(true);
      setError(null);
      
      try {
        const encodedQuery = encodeURIComponent(searchQuery);
        const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=1&q=${encodedQuery}&type=video&key=${API_KEY}`;
        
        const response = await fetch(url);
        const data = await response.json();

        if (response.ok && data.items && data.items.length > 0) {
          setVideoId(data.items[0].id.videoId);
        } else if (!response.ok) {
          // Manejo detallado de errores de la API (Cuota, Key inválida, etc)
          setError(data.error?.message || "Error en la API de YouTube");
        } else {
          setError("No se encontró un tutorial exacto.");
        }
      } catch (err) {
        setError("Error de conexión al buscar el video.");
      } finally {
        setLoading(false);
      }
    }

    fetchVideo();
  }, [searchQuery, API_KEY]);

  if (loading) {
    return (
      <div className="aspect-video w-full bg-slate-900 rounded-xl flex flex-col items-center justify-center border border-slate-800 shadow-inner">
        <Loader2 className="h-10 w-10 animate-spin text-red-600 mb-3" />
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Cargando Video Tutorial...</p>
      </div>
    );
  }

  if (error || !videoId) {
    return (
      <div className="aspect-video w-full bg-slate-950 rounded-xl border border-red-900/30 flex flex-col items-center justify-center p-6 text-center shadow-2xl">
        <AlertCircle className="h-12 w-12 text-red-600/50 mb-3" />
        <h4 className="text-white font-bold text-sm mb-1">Video no disponible</h4>
        <p className="text-[10px] text-slate-500 max-w-[250px] leading-relaxed">
          {error || "No se pudo incrustar el video directamente."}
        </p>
        <div className="mt-4 flex items-center gap-2 text-[10px] text-red-500 font-bold uppercase">
          <Youtube className="h-3 w-3" /> Revisa tu cuota o API Key
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-3 animate-in fade-in duration-700">
      <div className="aspect-video w-full overflow-hidden rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-black ring-1 ring-white/10 relative group">
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=0&rel=0&modestbranding=1&autohide=1`}
          title="YouTube Video Tutorial"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full"
        ></iframe>
      </div>
      
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 bg-red-600 rounded-full animate-pulse" />
          <span className="text-[10px] font-black text-slate-600 uppercase tracking-tighter">
            Tutorial en Vivo: {searchQuery}
          </span>
        </div>
        <Youtube className="h-4 w-4 text-red-600 opacity-50" />
      </div>
    </div>
  );
}
