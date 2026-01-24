export interface App {
  id: string;
  title: string;
  category: string;
  description: string;
  version: string;
  size: string;
  iconUrl: string;
  screenshots: string[];
  apkUrl: string;
  rating: number;
  downloads: number;
  releaseDate: number;
  updateDate: number;
  developer: string;
}

export type Category =
  | "All"
  | "Games"
  | "Tools"
  | "Productivity"
  | "Social"
  | "Entertainment"
  | "Education";

export interface Review {
  id: string;
  appId: string;
  userId: string;
  userName: string;
  rating: number;
  content: string;
  createdAt: number;
}
