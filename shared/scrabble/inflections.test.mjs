import assert from "node:assert/strict";
import { test } from "node:test";

import { inflectedFormDetails, inflectedForms } from "./inflections.mjs";

test("flexiona substantivos regulares e irregulares", () => {
  assert.deepEqual(inflectedForms("cat", "noun"), ["cats"]);
  assert.deepEqual(inflectedForms("box", "noun"), ["boxes"]);
  assert.deepEqual(inflectedForms("city", "noun"), ["cities"]);
  assert.deepEqual(inflectedForms("knife", "noun"), ["knives"]);
  assert.deepEqual(inflectedForms("child", "noun"), ["children"]);
  assert.deepEqual(
    inflectedForms("arm", "noun").concat(inflectedForms("arms", "noun")),
    ["arms"],
  );
});

test("flexiona verbos regulares e irregulares", () => {
  assert.deepEqual(inflectedForms("play", "verb"), ["plays", "playing", "played"]);
  assert.deepEqual(inflectedForms("study", "verb"), ["studies", "studying", "studied"]);
  assert.deepEqual(inflectedForms("stop", "verb"), ["stops", "stopping", "stopped"]);
  assert.deepEqual(inflectedForms("make", "verb"), ["makes", "making", "made"]);
  assert.deepEqual(inflectedForms("be", "verb"), [
    "am",
    "is",
    "are",
    "being",
    "was",
    "were",
    "been",
  ]);
  assert.equal(inflectedForms("go", "verb").includes("goed"), false);
});

test("flexiona adjetivos curtos", () => {
  assert.deepEqual(inflectedForms("big", "adjective"), ["bigger", "biggest"]);
  assert.deepEqual(inflectedForms("happy", "adjective"), ["happier", "happiest"]);
  assert.deepEqual(inflectedForms("simple", "adjective"), ["simpler", "simplest"]);
  assert.deepEqual(inflectedForms("good", "adjective"), ["better", "best"]);
  assert.deepEqual(inflectedForms("tired", "adjective"), []);
  assert.deepEqual(inflectedForms("beautiful", "adjective"), []);
});

test("não flexiona expressões, frases e abreviações", () => {
  assert.deepEqual(inflectedForms("at least", "phrase / expression"), []);
  assert.deepEqual(inflectedForms("give up", "phrasal verb"), []);
  assert.deepEqual(inflectedForms("fda", "abbreviation"), []);
  assert.deepEqual(inflectedForms("clothes", "noun"), []);
  assert.deepEqual(inflectedForms("news", "noun"), []);
  assert.deepEqual(inflectedForms("driving", "noun"), []);
  assert.deepEqual(
    inflectedForms("driving", "noun", undefined, { uncountable: true }),
    [],
  );
  assert.deepEqual(
    inflectedForms("cash", "noun, verb", undefined, { uncountable: true }),
    ["cashes", "cashing", "cashed"],
  );
});

test("verbo estativo ainda gera gerúndio/present participle", () => {
  assert.deepEqual(
    inflectedForms("fear", "verb"),
    ["fears", "fearing", "feared"],
  );
  assert.deepEqual(inflectedFormDetails("fear", "verb"), [
    { form: "fears", kinds: ["third-person singular"] },
    { form: "fearing", kinds: ["present participle"] },
    { form: "feared", kinds: ["past", "past participle"] },
  ]);
});

test("conhecer o singular evita plural em entrada já plural", () => {
  const knownWords = new Set(["arm", "clothes"]);
  assert.deepEqual(inflectedForms("arms", "noun", knownWords), []);
  assert.deepEqual(inflectedForms("bus", "noun", knownWords), ["buses"]);
});

test("descreve o tipo de cada forma gerada", () => {
  assert.deepEqual(inflectedFormDetails("tooth", "noun"), [
    { form: "teeth", kinds: ["plural"] },
  ]);
  assert.deepEqual(inflectedFormDetails("zip", "noun, verb"), [
    { form: "zips", kinds: ["plural", "third-person singular"] },
    { form: "zipping", kinds: ["present participle"] },
    { form: "zipped", kinds: ["past", "past participle"] },
  ]);
  assert.deepEqual(inflectedFormDetails("take", "verb"), [
    { form: "takes", kinds: ["third-person singular"] },
    { form: "taking", kinds: ["present participle"] },
    { form: "took", kinds: ["past"] },
    { form: "taken", kinds: ["past participle"] },
  ]);
  assert.deepEqual(inflectedFormDetails("good", "adjective"), [
    { form: "better", kinds: ["comparative"] },
    { form: "best", kinds: ["superlative"] },
  ]);
  assert.deepEqual(inflectedFormDetails("better", "adjective"), []);
});

test("não flexiona de novo uma entrada que já é flexão", () => {
  assert.deepEqual(inflectedFormDetails("teeth", "plural of tooth"), []);
  assert.deepEqual(inflectedFormDetails("asked", "past and past participle"), []);
});
