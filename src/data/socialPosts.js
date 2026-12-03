/*
  "From Our Updates" videos (from PavePro's TikTok, @pavepromaterials).

  Save each video file in /public/videos/ and list it here. They play muted,
  one after another, in a stacked card player. Add or remove entries freely;
  nothing else needs to change.

    src     Path to the MP4 file in /public/videos/ (H.264 plays in every browser)
    poster  Optional still image shown while the video loads
    url  Link to the original TikTok post (used if the file is missing)
*/

export const updateVideos = [
  {
    id: "update-1",
    src: "/videos/update-1.mp4",
    poster: "/videos/update-1.jpg",
    url: "https://www.tiktok.com/@pavepromaterials/video/7640142193235184903",
  },
  {
    id: "update-2",
    src: "/videos/update-2.mp4",
    poster: "/videos/update-2.jpg",
    url: "https://www.tiktok.com/@pavepromaterials/video/7674292216830954773",
  },
];
