import {
  type RouteConfig,
  index,
  route,
  layout,
} from "@react-router/dev/routes";

export default [
  // Home
  index("routes/home.tsx"),

  // About
  route("/about", "routes/about.tsx"),
  route("/placement-test", "routes/placement-test.tsx"),
  route("/games/:developer/:slug", "routes/games/builder.tsx"),

  //! Layout
  layout("routes/layout/layout.tsx", [
    //! ─────────────────────────────────────────────
    //! General
    //! ─────────────────────────────────────────────

    route("/lab", "routes/lab.tsx"),

    route("/welcome", "routes/welcome.tsx"),
    route("dashboard/:studentId?", "routes/students/dashboard.tsx"),
    route("/guide", "routes/guide.tsx"),
    route("/teacher/dashboard/:studentId?", "routes/teacher/dashboard.tsx"),
    route("/course", "routes/course/redirect.tsx"),
    route("/course/:level", "routes/course/builder.tsx"),
    route(
      "/course/:level/unit/:unit/extra-listening",
      "routes/course/extra-listening.tsx",
    ),
    route(
      "/course/:level/unit/:unit/lesson/:lesson/:step?",
      "routes/course/lesson.tsx",
    ),
    route("/levels/*", "routes/legacy-course.tsx"),
    route("/travel", "routes/travel.tsx"),
    route("/job-interviews", "routes/job-interviews.tsx"),
    route("/phrasal-verbs", "routes/phrasal-verbs.tsx"),
    route("/everyday-activities", "routes/everyday-activities.tsx"),
    route(
      "/everyday-activities/making-the-bed",
      "routes/everyday-activities/making-the-bed.tsx",
    ),
    route(
      "/everyday-activities/waking-up",
      "routes/everyday-activities/waking-up.tsx",
    ),
    route(
      "/everyday-activities/taking-a-shower",
      "routes/everyday-activities/taking-a-shower.tsx",
    ),
    route(
      "/everyday-activities/brushing-your-teeth-flossing",
      "routes/everyday-activities/brushing-your-teeth-flossing.tsx",
    ),
    route(
      "/everyday-activities/getting-dressed",
      "routes/everyday-activities/getting-dressed.tsx",
    ),
    route(
      "/everyday-activities/dressing-for-weather",
      "routes/everyday-activities/dressing-for-weather.tsx",
    ),
    route(
      "/everyday-activities/locations",
      "routes/everyday-activities/locations.tsx",
    ),
    route(
      "/travel/unit/:unit/lesson/:lesson/:step?",
      "routes/travel/lesson.tsx",
    ),

    route("/cefr", "routes/whats-cefr.tsx"),

    //! ─────────────────────────────────────────────
    //! Authentic Content
    //! ─────────────────────────────────────────────

    route("/authentic-content", "routes/authentic-content.tsx"),

    route(
      "/authentic-content/:category/:slug?/:step?",
      "routes/authentic-content/builder.tsx",
    ),

    route("/vocabulary", "routes/vocabulary-index.tsx"),
    route("/vocabulary/qual-usar", "routes/vocabulary-qual-usar.tsx"),
    route("/vocabulary/como-se-diz/:entry?", "routes/como-se-diz.tsx"),
    route("/vocabulary/:topic", "routes/vocabulary-topic.tsx"),
    route("/vocabulary/reference/:topic", "routes/vocabulary-reference.tsx"),
    route("/expressions/business/:lesson", "routes/business-expression.tsx"),
    route("/expressions/business-2", "routes/business-two.tsx"),
    route("/expressions/business-2/:lesson", "routes/business-two-lesson.tsx"),
    route("/expressions/everyday-3", "routes/everyday-three.tsx"),
    route("/expressions/everyday-1", "routes/everyday-one.tsx"),
    route("/expressions/everyday-1/:entry", "routes/everyday-one-entry.tsx"),
    route("/expressions/everyday-2", "routes/everyday-two.tsx"),
    route("/expressions/everyday-2/:entry", "routes/everyday-two-entry.tsx"),
    route("/expressions", "routes/expressions-index.tsx"),
    route("/expressions/:category?", "routes/expressions.tsx"),
    route("/grammar/collections/:section", "routes/grammar-collection.tsx"),
    route("/grammar/:topic/:section", "routes/grammar-section.tsx"),
    route("/grammar/:topic?", "routes/grammar.tsx"),
    route("/pronunciation", "routes/pronunciation-index.tsx"),
    route("/pronunciation/:topic?", "routes/pronunciation.tsx"),
    route("/audiobooks", "routes/audiobooks.tsx"),
    route("/audiobooks/:book/:section?", "routes/listening-book.tsx"),
    route("/culture/history", "routes/history.tsx"),
    route("/culture/history/bluetooth", "routes/history/bluetooth.tsx"),
    route(
      "/culture/history/uk-great-britain-and-ireland",
      "routes/history/uk-great-britain-and-ireland.tsx",
    ),
    route("/songs", "routes/songs.tsx"),
    route("/songs/:band", "routes/songs/band.tsx"),
    route("/songs/:band/albums/:album", "routes/songs/album.tsx"),
    route("/songs/:band/:song", "routes/songs/song.tsx"),

    //! ─────────────────────────────────────────────
    //! Games
    //! ─────────────────────────────────────────────

    route("/games", "routes/game.tsx"),

    route("/games/uno", "routes/uno.tsx"),
    route("/games/draw", "routes/draw.tsx"),
    route("/games/scrabble", "routes/scrabble.tsx"),
  ]),
] satisfies RouteConfig;
