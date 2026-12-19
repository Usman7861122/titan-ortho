import { useState } from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';

interface Props {
  videoId: string;
  title: string;
}

/** Click-to-load YouTube player: no third-party JS until the visitor presses play. */
export default function VideoEmbed({ videoId, title }: Props) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative">
      <div className="absolute -bottom-4 -right-4 h-full w-full rounded-[14px] border-2 border-gold/70" aria-hidden="true" />
      <div className="relative aspect-video overflow-hidden rounded-[14px] bg-navy shadow-2xl">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label={`Play video: ${title}`}
          >
            <img
              src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              onError={(e) => ((e.currentTarget as HTMLImageElement).src = '/images/real/team.jpg')}
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-ink/30" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <motion.span
                className="absolute inset-0 rounded-full bg-crimson/60"
                animate={{ scale: [1, 1.7], opacity: [0.6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
              <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-crimson text-white transition-transform group-hover:scale-110">
                <Play size={32} fill="currentColor" className="ml-1" aria-hidden="true" />
              </span>
            </span>
            <span className="absolute bottom-5 left-6 text-left font-serif text-lg text-white">{title}</span>
          </button>
        )}
      </div>
    </div>
  );
}
