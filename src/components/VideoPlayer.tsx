import { VIDEO } from "../settings";

export default function VideoPlayer({ video = VIDEO }: { video?: typeof VIDEO }) {
  const url = video.url.trim();

  const style = {
    width: "100%",
    aspectRatio: "16 / 9",
    border: "none",
    borderRadius: "16px",
    background: "#000",
  };

  let parsed: URL;

  try {
    parsed = new URL(url, window.location.origin);
  } catch {
    return <p>Некорректная ссылка на видео.</p>;
  }

  if (!url || !["http:", "https:"].includes(parsed.protocol)) {
    return <p>Некорректная ссылка на видео.</p>;
  }

  const host = parsed.hostname;
  let embedUrl = "";

  // YouTube
  if (
    host === "youtube.com" ||
    host.endsWith(".youtube.com") ||
    host === "youtu.be"
  ) {
    const id =
      host === "youtu.be"
        ? parsed.pathname.split("/")[1]
        : parsed.searchParams.get("v") ||
          parsed.pathname.match(
            /\/(?:embed|shorts|live)\/([^/]+)/
          )?.[1];

    if (id) {
      embedUrl = `https://www.youtube-nocookie.com/embed/${id}`;
    }
  }

  // Google Диск
  else if (host === "drive.google.com") {
    const id =
      parsed.pathname.match(/\/file\/d\/([^/]+)/)?.[1] ||
      parsed.searchParams.get("id");

    if (id) {
      embedUrl = `https://drive.google.com/file/d/${id}/preview`;
    }
  }

  // Встроенный плеер
  if (embedUrl) {
    return (
      <iframe
        src={embedUrl}
        title={video.title}
        style={style}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    );
  }

  // Прямые ссылки на видео
  if (/\.(mp4|webm|ogg|ogv)$/i.test(parsed.pathname)) {
    return (
      <video
        src={url.startsWith("/") && !url.startsWith("//") ? `${import.meta.env.BASE_URL}${url.slice(1)}` : url}
        aria-label={video.title}
        controls
        playsInline
        preload="metadata"
        style={style}
      />
    );
  }

  // Яндекс Диск и другие внешние сервисы
  return (
    <div
      style={{
        ...style,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <span style={{ fontSize: "48px" }}>🎬</span>

      <h3>{video.title}</h3>

      <a
        href={["http:", "https:"].includes(parsed.protocol) ? url : "#"}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn--sand btn--big"
      >
        ▶ Смотреть видео
      </a>
    </div>
  );
}
