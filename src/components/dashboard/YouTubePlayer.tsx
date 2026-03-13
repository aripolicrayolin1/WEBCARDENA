
"use client";

import { useState, useEffect } from "react";
import { Loader2, VideoOff, Youtube, ExternalLink, Search } from "lucide-react";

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
          // Si hay error (como el 400), activamos el modo de búsqueda visual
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

  // Fallback visual que simula la pantalla de búsqueda de YouTube
  if (error || !videoId) {
    const fallbackUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`;
    
    return (
      <div className="w-full bg-slate-950 rounded-lg overflow-hidden border border-slate-800 shadow-2xl transition-all hover:border-red-600/50 group">
        <div className="p-3 bg-slate-900 flex items-center gap-2 border-b border-slate-800">
          <Youtube className="h-5 w-5 text-red-600" />
          <div className="flex-1 bg-slate-800 rounded-full px-3 py-1 flex items-center gap-2 text-[10px] text-slate-400 overflow-hidden">
            <Search className="h-3 w-3 shrink-0" />
            <span className="truncate">{searchQuery}</span>
          </div>
        </div>
        <div className="aspect-video w-full relative bg-slate-900 flex flex-col items-center justify-center p-6 text-center">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-0"></div>
          
          <VideoOff className="h-10 w-10 mb-4 text-slate-700 relative z-10" />
          <h4 className="text-white font-bold text-sm mb-2 relative z-10">Tutorial Práctico en YouTube</h4>
          <p className="text-[10px] text-slate-400 mb-6 max-w-[200px] relative z-10 leading-relaxed">
            Haz clic para ver los resultados de búsqueda y encontrar el mejor video para: 
            <span className="text-primary block mt-1 font-semibold">"{searchQuery}"</span>
          </p>
          
          <a 
            href={fallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 flex items-center gap-2 bg-red-600 text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-red-700 transition-all shadow-lg active:scale-95 group"
          >
            <Youtube className="h-4 w-4" /> Buscar en YouTube <ExternalLink className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>
    );
  }

  // Reproductor incrustado con estilo de YouTube
  return (
    <div className="w-full space-y-2">
      <div className="aspect-video w-full overflow-hidden rounded-lg shadow-2xl bg-black ring-1 ring-white/10 group relative">
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&autohide=1&showinfo=0&controls=1`}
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
            className="p-1.5 bg-black/80 rounded-full text-white hover:bg-red-600 flex items-center justify-center shadow-lg"
            title="Abrir en YouTube"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
          <Youtube className="h-3 w-3 text-red-600" /> Video Sugerido
        </div>
        <a 
          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] text-primary hover:underline font-bold flex items-center gap-1"
        >
          Más resultados <ExternalLink className="h-2 w-2" />
        </a>
      </div>
    </div>
  );
}
