import { useEffect, useRef, useState } from 'react';
import { ImageIcon, Play, X } from 'lucide-react';
import { emitVideo, track } from '../lib/analytics';
import { media } from '../lib/media';

type Player = { destroy(): void };
type YouTubeApi = { Player: new (element: HTMLIFrameElement, options: {
  events: { onStateChange(event: { data: number }): void; onError(): void };
}) => Player };
type VideoWindow = Window & { YT?: YouTubeApi; onYouTubeIframeAPIReady?: () => void };
let apiRequest: Promise<YouTubeApi> | undefined;

function loadYouTube(): Promise<YouTubeApi> {
  const videoWindow = window as VideoWindow;
  if (videoWindow.YT?.Player) return Promise.resolve(videoWindow.YT);
  apiRequest ??= new Promise<YouTubeApi>((resolve, reject) => {
    const script = document.createElement('script');
    const previous = videoWindow.onYouTubeIframeAPIReady;
    const fail = () => {
      clearTimeout(timeout);
      script.remove();
      videoWindow.onYouTubeIframeAPIReady = previous;
      apiRequest = undefined;
      reject(new Error('YouTube no está disponible.'));
    };
    const timeout = window.setTimeout(fail, 8000);
    videoWindow.onYouTubeIframeAPIReady = () => {
      if (!videoWindow.YT?.Player) { fail(); return; }
      clearTimeout(timeout);
      videoWindow.onYouTubeIframeAPIReady = previous;
      previous?.();
      resolve(videoWindow.YT);
    };
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = fail;
    document.head.appendChild(script);
  });
  return apiRequest;
}

/** Galería de respaldo mientras el producto no tiene video. */
export function FallbackGallery({ images, name }: { images: string[]; name: string }) {
  return <div className="cn-gallery" aria-label={`Imágenes de ${name}`}>{images.map(image => <img key={image} src={media(image)} alt={`Imagen conceptual: ${name}`} loading="lazy" width={1536} height={1024}/>)}</div>;
}

type Props = { productId: string; name: string; videos: string[]; labels?: string[]; gallery?: string[]; compact?: boolean; onEnded?: () => void };

export default function ProjectVideo({ productId, name, videos, labels, gallery = [], compact, onEnded }: Props) {
  const [current, setCurrent] = useState(0);
  const [opened, setOpened] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const ended = useRef(onEnded);
  useEffect(() => { ended.current = onEnded; }, [onEnded]);
  const video = videos[current];
  useEffect(() => {
    if (!opened || !video) return;
    let disposed = false;
    let player: Player | undefined;
    loadYouTube().then(api => {
      if (disposed || !frame.current) return;
      player = new api.Player(frame.current, { events: {
        onStateChange: ({ data }) => {
          if (data === 1) { window.speechSynthesis?.cancel(); emitVideo({ state: 'play', productId, name }); }
          if (data === 0) {
            track('video_end', { product: name, video });
            emitVideo({ state: 'ended', productId, name });
            ended.current?.();
          }
        },
        onError: () => setUnavailable(true),
      } });
    }).catch(() => { if (!disposed) setUnavailable(true); });
    return () => { disposed = true; player?.destroy(); };
  }, [opened, video, productId, name]);

  if (!videos.length) return <div className="project-video is-empty">
    <p><ImageIcon size={16}/> Este producto todavía no tiene video. Te lo mostramos en imágenes.</p>
    {gallery.length > 0 && <FallbackGallery images={gallery} name={name}/>}
  </div>;

  return <div className={`project-video${compact ? ' is-compact' : ''}`} data-cardnet-video={opened ? 'open' : undefined}>
    {videos.length > 1 && <div className="project-video-tabs" role="tablist" aria-label={`Videos de ${name}`}>{videos.map((id, index) => <button key={id} role="tab" aria-selected={index === current} onClick={() => { setCurrent(index); setUnavailable(false); }}>{labels?.[index] || `Video ${index + 1}`}</button>)}</div>}
    {opened ? <>
      <div className="project-video-frame"><iframe key={video} ref={frame} title={`Video de ${name}`}
        src={`https://www.youtube-nocookie.com/embed/${video}?enablejsapi=1&playsinline=1&rel=0&autoplay=1&cc_load_policy=1&origin=${encodeURIComponent(window.location.origin)}`}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div>
      <div className="project-video-actions">
        <button onClick={() => setOpened(false)}><X size={15}/> Cerrar video</button>
        {unavailable && <a href={`https://www.youtube.com/watch?v=${video}`} target="_blank" rel="noopener noreferrer">Ver en YouTube</a>}
      </div>
    </> : <button className="project-video-poster" onClick={() => { window.speechSynthesis?.cancel(); setUnavailable(false); setOpened(true); }} aria-label={`Reproducir video de ${name}`}>
      <img src={`https://i.ytimg.com/vi/${video}/hqdefault.jpg`} alt="" loading="lazy" width={480} height={360}/>
      <span><Play size={22} fill="currentColor"/> Ver video</span>
    </button>}
  </div>;
}
