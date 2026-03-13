
"use client";

import { useState, useEffect } from "react";
import { Loader2, VideoOff } from "lucide-react";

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
      if (!searchQuery) return;
      
      setLoading(true);
      setError(false);
      
      try {
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=1&q=${encodeURIComponent(searchQuery)}&type=video&key=${API_KEY}`
        );
        
        const data = await response.json();
        
        if (data.items && data.items.length > 0) {
          setVideoId(data.items[0].id.videoId);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Error fetching YouTube video:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchVideo();
  }, [searchQuery, API_KEY]);

  if (loading) {
    return (
      <div className="aspect-video w-full bg-muted rounded-lg flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary/40" />
      </div>
    );
  }

  if (error || !videoId) {
    return (
      <div className="aspect-video w-full bg-muted rounded-lg flex flex-col items-center justify-center text-muted-foreground p-4 text-center">
        <VideoOff className="h-8 w-8 mb-2 opacity-20" />
        <p className="text-[10px]">No se encontró un video tutorial para esta solución.</p>
      </div>
    );
  }

  return (
    <div className="aspect-video w-full overflow-hidden rounded-lg shadow-inner bg-black">
      <iframe
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>
    </div>
  );
}
