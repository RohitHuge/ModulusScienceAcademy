import React, { useEffect, useState } from 'react';
import { getVideos, getVideoUrl, getPosterUrl } from '../data/videos';

function VideoModal({ video, onClose }) {
  useEffect(() => {
    const handleKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={video.title}>
      <div className="relative" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute -top-3 -right-3 z-10 w-10 h-10 rounded-full bg-white text-gray-800 shadow-lg text-xl" aria-label="Close video">×</button>
        <video
          src={getVideoUrl(video)}
          poster={getPosterUrl(video)}
          className="h-[85vh] max-w-[92vw] aspect-[9/16] bg-black rounded-xl"
          controls
          autoPlay
          playsInline
        />
      </div>
    </div>
  );
}

// Shows every video assigned to `page` in src/data/videos.js.
export default function VideoSection({ page, title, subtitle, highlighted = false }) {
  const [activeVideo, setActiveVideo] = useState(null);
  const videos = getVideos(page);

  if (videos.length === 0) return null;

  return (
    <section id="videos" className={`py-14 ${highlighted ? 'bg-gradient-to-br from-[#001f5c] to-[#004AAD]' : ''}`}>
      <div className="max-w-5xl mx-auto px-4">
        <h2 className={`text-3xl md:text-4xl font-bold mb-3 text-center ${highlighted ? 'text-white' : 'text-primary'}`}>{title}</h2>
        {subtitle && <p className={`text-center mb-10 ${highlighted ? 'text-white/70' : 'text-gray-600'}`}>{subtitle}</p>}
        <div className="flex flex-wrap justify-center gap-6">
          {videos.map((video) => (
            <button key={video.id} onClick={() => setActiveVideo(video)} className="group w-full max-w-[280px] text-left bg-white rounded-2xl shadow-lg overflow-hidden transition-transform hover:scale-[1.03]">
              <div className="relative aspect-[9/16] bg-gray-900">
                <img src={getPosterUrl(video)} alt={video.title} loading="lazy" className="w-full h-full object-cover" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-yellow-400 text-[#003f8a] text-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">▶</span>
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-primary">{video.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{video.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
      {activeVideo && <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />}
    </section>
  );
}
