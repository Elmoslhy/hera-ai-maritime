import { test } from "node:test";
import { strict as assert } from "node:assert";
import { getBrandFilm } from "./brand-film";

test("Arabic uses the supplied Arabic film and its matching poster", () => {
  assert.equal(getBrandFilm("ar").src, "/film/seker-film-ar.mp4");
  assert.equal(getBrandFilm("ar").poster, "/film/seker-film-ar-poster.jpg");
  assert.equal(getBrandFilm("ar").duration, "2:22");
});

test("English, French and German keep the existing company film", () => {
  for (const locale of ["en", "fr", "de", "lb"] as const) {
    assert.equal(getBrandFilm(locale).src, "/film/seker-film.mp4");
    assert.equal(getBrandFilm(locale).poster, "/film/seker-film-poster.jpg");
    assert.equal(getBrandFilm(locale).duration, "3:00");
  }
});