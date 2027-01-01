// The one place to manage website videos. Every page reads from this file.
//
// Add a video:     upload it to ImageKit, then add an entry to VIDEOS.
// Replace a video: change its `file` to the new file name in ImageKit.
// Move a video:    change its `pages` list ('home', 'gallery', 'about', 'achievements').
// Remove a video:  delete its entry.

const BASE_URL = 'https://ik.imagekit.io/gamelackerbu';

// Serve a 720px-wide MP4 instead of the 4K original, to save bandwidth and mobile data.
const VIDEO_TRANSFORM = 'w-720,f-mp4';

export const VIDEOS = [
  {
    id: 'aditi-testimonial',
    file: 'IMG_1468 (1).mp4',
    title: "Aditi's Experience",
    description: 'A Modulus student talks about the academy',
    posterAt: 5, // second of the video used as the cover image
    pages: ['home', 'gallery', 'achievements'],
  },
  {
    id: 'siddhi-testimonial',
    file: 'IMG_1475 (1).mp4',
    title: "Siddhi Mirgane's Experience",
    description: 'A Modulus student talks about the academy',
    posterAt: 5,
    pages: ['home', 'gallery', 'achievements'],
  },
  {
    id: 'celebration',
    file: 'lv_0_20261106170824 (1).mp4',
    title: 'Celebrations at Modulus',
    description: 'Music, dance and performances by students and teachers',
    posterAt: 2,
    pages: ['home', 'gallery', 'about'],
  },
];

export const getVideos = (page) => VIDEOS.filter((video) => video.pages.includes(page));

const fileUrl = (video) => `${BASE_URL}/${encodeURIComponent(video.file)}`;

export const getVideoUrl = (video) => `${fileUrl(video)}?tr=${VIDEO_TRANSFORM}`;

export const getPosterUrl = (video) => `${fileUrl(video)}/ik-thumbnail.jpg?tr=so-${video.posterAt},w-480`;
