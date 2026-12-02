import { VIDEO } from "../content";
import { VIDEO_URL } from "../settings";

function youtubeId(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "youtu.be") return parsed.pathname.slice(1);
    if (parsed.hostname.endsWith("youtube.com")) return parsed.searchParams.get("v") ?? parsed.pathname.split("/").at(-1);
  } catch {
    return null;
  }
  return null;
}

export default function VideoPlayer() {
  const id = youtubeId(VIDEO_URL.trim());

  if (!id) {
    return (
      <div className="video-placeholder card" role="status">
        <p aria-hidden="true">🎬</p>
        <h3>Видео ещё не добавлено</h3>
        <p>Вставь ссылку на YouTube в <code>src/settings.ts</code> — здесь сразу появится обычный плеер.</p>
      </div>
    );
  }

  return (
    <div className="player player--embed">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0`}
        title={VIDEO.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
