// types/index.ts

export type Video = {
  title: string;
  url: string;        // YouTube embed URL (e.g. https://www.youtube.com/embed/VIDEO_ID)
  duration?: string;   // e.g. "12:34"
  channel?: string;    // e.g. "ByteByteGo"
};

export type Article = {
  title: string;
  url: string;         // external link (e.g. https://www.digitalocean.com/...)
  source: string;      // e.g. "DigitalOcean"
};

export type RoadmapNode = {
  id: string;
  label: string;
  depth: number;       // 0=section header, 1=main topic, 2=subtopic, 3=leaf
  parentId?: string;
  videos: Video[];
  articles: Article[];
};

export type ProgressStatus = "not_started" | "in_progress" | "done";

export type ProgressState = Record<string, ProgressStatus>;
