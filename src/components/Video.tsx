"use client"

import React, { useState } from 'react';
import Image from 'next/image';

interface YouTubeVideoProps {
  videoId: string;
  title?: string;
  className?: string;
  thumbnailUrl?: string;
}

const YouTubeVideo: React.FC<YouTubeVideoProps> = ({
  videoId,
  title = 'YouTube Video',
  className = '',
  thumbnailUrl,
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const thumbnail =
    thumbnailUrl ?? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <div
      className={`relative w-full aspect-video ${className} rounded-2xl overflow-hidden`}
    >
      {isLoaded ? (
        <iframe
          className="absolute inset-0 w-full h-full rounded-2xl"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          aria-label={`Play video: ${title}`}
          onClick={() => setIsLoaded(true)}
          className="absolute inset-0 flex items-center justify-center"
        >
          {/* Thumbnail – NOT LCP */}
          <Image
            src={thumbnail}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            loading="lazy"
          />

          {/* Play icon */}
          <span className="relative z-10 flex items-center justify-center bg-black/60 rounded-full p-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="white"
              viewBox="0 0 24 24"
              className="w-12 h-12"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
};

export default React.memo(YouTubeVideo);
