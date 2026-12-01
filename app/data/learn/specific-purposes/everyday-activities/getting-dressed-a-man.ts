const mediaPath =
  "/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-4-getting-dressed-a-man";

const step = (
  id: string,
  sentence: string,
  translation: string,
  alt: string,
  imageVersion = 1,
) => ({
  id,
  sentence,
  translation,
  image: `/media/images${mediaPath}/${id}.avif?v=${imageVersion}`,
  audio: `/media/audio${mediaPath}/${id}.mp3`,
  alt,
});

export const gettingDressedSteps = [
  step("put-on-underwear", "Eric puts on his underwear.", "Eric veste a cueca.", "Eric pulls on his underwear in his bedroom."),
  step("put-on-tshirt", "He puts on a T-shirt.", "Ele veste uma camiseta.", "Eric pulls a white T-shirt over his head."),
  step("put-on-socks", "He puts on a pair of socks.", "Ele calça um par de meias.", "Eric sits on the bed and puts on socks."),
  step("step-into-pants", "He steps into his pants.", "Ele coloca as pernas na calça.", "Eric steps into his charcoal trousers."),
  step("pull-up-pants", "He pulls them up.", "Ele puxa a calça para cima.", "Eric pulls his trousers up to his waist."),
  step("zip-pants", "He zips up his pants.", "Ele fecha o zíper da calça.", "Eric zips up his trousers."),
  step("thread-belt", "He slips a belt through the belt loops.", "Ele passa o cinto pelos passadores da calça.", "Eric threads a belt through his trouser loops.", 2),
  step("buckle-belt", "He buckles the belt.", "Ele afivela o cinto.", "Eric fastens the buckle of his belt.", 2),
  step("put-on-shirt", "He puts on a shirt.", "Ele veste uma camisa.", "Eric puts his arm into the sleeve of a navy shirt."),
  step("button-shirt", "He buttons his shirt.", "Ele abotoa a camisa.", "Eric buttons the front of his navy shirt."),
  step("straighten-collar", "He straightens his collar.", "Ele ajeita a gola.", "Eric straightens the collar of his shirt in a mirror."),
  step("tuck-in-shirt", "He tucks his shirt into his pants.", "Ele coloca a camisa por dentro da calça.", "Eric tucks his shirt into his trousers."),
];
