import type { Locale } from "@/i18n/config";

const originalFilm = {
  src: "/film/seker-film.mp4",
  poster: "/film/seker-film-poster.jpg",
  duration: "3:00",
  ariaLabel: "Play the SEKER film: three minutes on how HERA AI finds ships that do not want to be seen.",
};

const arabicFilm = {
  src: "/film/seker-film-ar.mp4",
  poster: "/film/seker-film-ar-poster.jpg",
  duration: "2:22",
  ariaLabel: "شاهد فيلم SEKER عن حماية الشواطئ الليبية باستخدام HERA AI.",
};

export function getBrandFilm(locale: Locale) {
  return locale === "ar" ? arabicFilm : originalFilm;
}