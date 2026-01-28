import { App, Category } from "../types";

export const categories: Category[] = [
  "All",
  "Games",
  "Tools",
  "Productivity",
  "Social",
  "Entertainment",
  "Education",
];

export const mockApps: App[] = [
  {
    id: "1",
    title: "Super Runner",
    category: "Games",
    description:
      "An exciting endless runner game with stunning graphics and challenging obstacles. Run, jump, and slide your way through amazing worlds!",
    version: "2.1.0",
    size: "85 MB",
    iconUrl: "https://picsum.photos/seed/app1/200",
    screenshots: [
      "https://picsum.photos/seed/app1s1/400/800",
      "https://picsum.photos/seed/app1s2/400/800",
      "https://picsum.photos/seed/app1s3/400/800",
    ],
    apkUrl: "https://example.com/apps/super-runner.apk",
    rating: 4.5,
    downloads: 1500000,
    releaseDate: Date.now() - 86400000 * 30,
    updateDate: Date.now() - 86400000 * 30 + 86400000,
    developer: "GameStudio Inc.",
  },
  {
    id: "2",
    title: "TaskMaster Pro",
    category: "Productivity",
    description:
      "The ultimate task management app. Organize your life, set reminders, and boost your productivity with our intuitive interface.",
    version: "3.0.2",
    size: "25 MB",
    iconUrl: "https://picsum.photos/seed/app2/200",
    screenshots: [
      "https://picsum.photos/seed/app2s1/400/800",
      "https://picsum.photos/seed/app2s2/400/800",
    ],
    apkUrl: "https://example.com/apps/taskmaster.apk",
    rating: 4.8,
    downloads: 500000,
    releaseDate: Date.now() - 86400000 * 7,
    updateDate: Date.now() - 86400000 * 7 + 86400000,
    developer: "ProductivityApps LLC",
  },
  {
    id: "3",
    title: "File Manager Plus",
    category: "Tools",
    description:
      "A powerful file manager with cloud integration, file compression, and advanced search capabilities.",
    version: "1.5.3",
    size: "15 MB",
    iconUrl: "https://picsum.photos/seed/app3/200",
    screenshots: [
      "https://picsum.photos/seed/app3s1/400/800",
      "https://picsum.photos/seed/app3s2/400/800",
    ],
    apkUrl: "https://example.com/apps/filemanager.apk",
    rating: 4.3,
    downloads: 2000000,
    releaseDate: Date.now() - 86400000 * 14,
    updateDate: Date.now() - 86400000 * 14 + 86400000,
    developer: "ToolMakers",
  },
  {
    id: "4",
    title: "ChatConnect",
    category: "Social",
    description:
      "Connect with friends and family through instant messaging, voice calls, and video chats. Share moments that matter.",
    version: "5.2.1",
    size: "45 MB",
    iconUrl: "https://picsum.photos/seed/app4/200",
    screenshots: [
      "https://picsum.photos/seed/app4s1/400/800",
      "https://picsum.photos/seed/app4s2/400/800",
      "https://picsum.photos/seed/app4s3/400/800",
    ],
    apkUrl: "https://example.com/apps/chatconnect.apk",
    rating: 4.6,
    downloads: 10000000,
    releaseDate: Date.now() - 86400000 * 3,
    updateDate: Date.now() - 86400000 * 3 + 86400000,
    developer: "SocialTech Corp",
  },
  {
    id: "5",
    title: "StreamBox",
    category: "Entertainment",
    description:
      "Watch your favorite movies, TV shows, and live streams. Unlimited entertainment at your fingertips.",
    version: "2.8.0",
    size: "35 MB",
    iconUrl: "https://picsum.photos/seed/app5/200",
    screenshots: [
      "https://picsum.photos/seed/app5s1/400/800",
      "https://picsum.photos/seed/app5s2/400/800",
    ],
    apkUrl: "https://example.com/apps/streambox.apk",
    rating: 4.4,
    downloads: 5000000,
    releaseDate: Date.now() - 86400000 * 21,
    updateDate: Date.now() - 86400000 * 21 + 86400000,
    developer: "Entertainment Plus",
  },
  {
    id: "6",
    title: "LearnCode",
    category: "Education",
    description:
      "Learn programming languages interactively. From Python to JavaScript, master coding with hands-on exercises.",
    version: "1.2.0",
    size: "50 MB",
    iconUrl: "https://picsum.photos/seed/app6/200",
    screenshots: [
      "https://picsum.photos/seed/app6s1/400/800",
      "https://picsum.photos/seed/app6s2/400/800",
    ],
    apkUrl: "https://example.com/apps/learncode.apk",
    rating: 4.9,
    downloads: 750000,
    releaseDate: Date.now() - 86400000 * 5,
    updateDate: Date.now() - 86400000 * 5 + 86400000,
    developer: "EduTech Solutions",
  },
  {
    id: "7",
    title: "Puzzle Quest",
    category: "Games",
    description:
      "Challenge your mind with thousands of puzzles. From easy to expert, there is something for everyone.",
    version: "1.8.5",
    size: "60 MB",
    iconUrl: "https://picsum.photos/seed/app7/200",
    screenshots: [
      "https://picsum.photos/seed/app7s1/400/800",
      "https://picsum.photos/seed/app7s2/400/800",
    ],
    apkUrl: "https://example.com/apps/puzzlequest.apk",
    rating: 4.7,
    downloads: 3000000,
    releaseDate: Date.now() - 86400000 * 10,
    updateDate: Date.now() - 86400000 * 10 + 86400000,
    developer: "PuzzleGames Studio",
  },
  {
    id: "8",
    title: "Battery Optimizer",
    category: "Tools",
    description:
      "Extend your battery life with intelligent power management. Monitor usage and optimize performance.",
    version: "2.0.1",
    size: "10 MB",
    iconUrl: "https://picsum.photos/seed/app8/200",
    screenshots: [
      "https://picsum.photos/seed/app8s1/400/800",
      "https://picsum.photos/seed/app8s2/400/800",
    ],
    apkUrl: "https://example.com/apps/batteryopt.apk",
    rating: 4.2,
    downloads: 8000000,
    releaseDate: Date.now() - 86400000 * 45,
    updateDate: Date.now() - 86400000 * 45 + 86400000,
    developer: "ToolMakers",
  },
  {
    id: "9",
    title: "NotePad Elite",
    category: "Productivity",
    description:
      "A feature-rich note-taking app with cloud sync, markdown support, and powerful organization tools.",
    version: "4.1.0",
    size: "20 MB",
    iconUrl: "https://picsum.photos/seed/app9/200",
    screenshots: [
      "https://picsum.photos/seed/app9s1/400/800",
      "https://picsum.photos/seed/app9s2/400/800",
    ],
    apkUrl: "https://example.com/apps/notepad.apk",
    rating: 4.6,
    downloads: 1200000,
    releaseDate: Date.now() - 86400000 * 2,
    updateDate: Date.now() - 86400000 * 2 + 86400000,
    developer: "ProductivityApps LLC",
  },
  {
    id: "10",
    title: "PhotoEdit Pro",
    category: "Tools",
    description:
      "Professional photo editing tools in your pocket. Filters, effects, and advanced editing capabilities.",
    version: "3.5.2",
    size: "75 MB",
    iconUrl: "https://picsum.photos/seed/app10/200",
    screenshots: [
      "https://picsum.photos/seed/app10s1/400/800",
      "https://picsum.photos/seed/app10s2/400/800",
    ],
    apkUrl: "https://example.com/apps/photoedit.apk",
    rating: 4.5,
    downloads: 4500000,
    releaseDate: Date.now() - 86400000 * 8,
    updateDate: Date.now() - 86400000 * 8 + 86400000,
    developer: "CreativeTools Inc.",
  },
  {
    id: "11",
    title: "FitTracker",
    category: "Education",
    description:
      "Track your fitness journey with workout plans, calorie counting, and health tips from experts.",
    version: "2.3.0",
    size: "40 MB",
    iconUrl: "https://picsum.photos/seed/app11/200",
    screenshots: [
      "https://picsum.photos/seed/app11s1/400/800",
      "https://picsum.photos/seed/app11s2/400/800",
    ],
    apkUrl: "https://example.com/apps/fittracker.apk",
    rating: 4.4,
    downloads: 2500000,
    releaseDate: Date.now() - 86400000 * 12,
    updateDate: Date.now() - 86400000 * 12 + 86400000,
    developer: "HealthTech Labs",
  },
  {
    id: "12",
    title: "MusicStream",
    category: "Entertainment",
    description:
      "Stream millions of songs, create playlists, and discover new artists. Your music, your way.",
    version: "6.0.0",
    size: "30 MB",
    iconUrl: "https://picsum.photos/seed/app12/200",
    screenshots: [
      "https://picsum.photos/seed/app12s1/400/800",
      "https://picsum.photos/seed/app12s2/400/800",
    ],
    apkUrl: "https://example.com/apps/musicstream.apk",
    rating: 4.7,
    downloads: 15000000,
    releaseDate: Date.now() - 86400000 * 1,
    updateDate: Date.now() - 86400000 * 1 + 86400000,
    developer: "MusicTech Global",
  },
];

export const getFeaturedApps = (): App[] => {
  return mockApps.filter((app) => app.rating >= 4.5).slice(0, 5);
};

export const getNewApps = (): App[] => {
  return [...mockApps]
    .sort((a, b) => b.releaseDate - a.releaseDate)
    .slice(0, 10);
};

export const getAppsByCategory = (category: Category): App[] => {
  if (category === "All") return mockApps;
  return mockApps.filter((app) => app.category === category);
};

export const searchApps = (query: string): App[] => {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return [];
  return mockApps.filter(
    (app) =>
      app.title.toLowerCase().includes(lowerQuery) ||
      app.developer.toLowerCase().includes(lowerQuery) ||
      app.category.toLowerCase().includes(lowerQuery)
  );
};
