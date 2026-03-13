
"use client";

import { useState, useEffect } from "react";
import { Loader2, VideoOff, Youtube, ExternalLink } from "lucide-react";

interface YouTubePlayerProps {
  searchQuery: string;
}

export function YouTubePlayer({ searchQuery }: YouTubePlayerProps) {
  const [videoId, setVideoId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // API KEY DE YOUTUBE PROPORCIONADA POR EL USUARIO
  const API_KEY = "AIzaSyADOoCmVQbCxyKL0bRp_sctAgoeSito8JY";

  useEffect(() => {
    async function fetchVideo() {
      if (!searchQuery) {
        setLoading(false);
        return;
      }
      
      setLoading(true);
      setError(false);
      
      try {
        const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=1&q=${encodeURIComponent(searchQuery)}&type=video&key=${API_KEY}`;
        const response = await fetch(url);
        
        if (!response.ok) {
          // No lanzamos error para evitar la pantalla roja de Next.js
          // Simplemente activamos el estado de error para mostrar el fallback amigable
          setError(true);
          setLoading(false);
          return;
        }

        const data = await response.json();
        
        if (data.items && data.items.length > 0) {
          setVideoId(data.items[0].id.videoId);
        } else {
          setError(true);
        }
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchVideo();
  }, [searchQuery, API_KEY]);

  if (loading) {
    return (
      <div className="aspect-video w-full bg-muted/30 rounded-lg flex items-center justify-center border">
        <Loader2 className="h-6 w-6 animate-spin text-primary/40" />
      </div>
    );
  }

  if (error || !videoId) {
    const fallbackUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`;
    
    return (
      <div className="aspect-video w-full bg-muted/20 rounded-lg flex flex-col items-center justify-center text-muted-foreground p-6 text-center border-2 border-dashed border-primary/20">
        <VideoOff className="h-8 w-8 mb-3 opacity-30 text-primary" />
        <p className="text-sm font-bold text-primary mb-1">Tutorial Externo Disponible</p>
        <p className="text-[10px] opacity-70 mb-4 px-4">
          La recomendación "{searchQuery}" tiene contenido práctico esperándote:
        </p>
        <a 
          href={fallbackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-xs bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 transition-all shadow-md hover:scale-105"
        >
          <Youtube className="h-3 w-3" /> Buscar en YouTube <ExternalLink className="h-2 w-2" />
        </a>
      </div>
    );
  }

  return (
    <div className="aspect-video w-full overflow-hidden rounded-lg shadow-xl bg-black ring-1 ring-primary/20 group relative">
      <iframe
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="w-full h-full"
      ></iframe>
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <a 
          href={`https://www.youtube.com/watch?v=${videoId}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="p-1 bg-black/60 rounded text-white hover:bg-red-600"
          title="Ver en YouTube"
        >
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
