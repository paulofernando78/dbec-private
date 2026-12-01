const mediaPath =
  "/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-2-brushing-your-teeth-flossing";

const step = (
  id: string,
  sentence: string,
  translation: string,
  alt: string,
) => ({
  id,
  sentence,
  translation,
  image: `/media/images${mediaPath}/${id}.avif?v=1`,
  audio: `/media/audio${mediaPath}/${id}.mp3`,
  alt,
});

export const brushingSteps = [
  step("wet-toothbrush", "Eric wets his toothbrush.", "Eric molha a escova de dentes.", "Eric holds his toothbrush under the running faucet."),
  step("add-toothpaste", "He puts toothpaste on the toothbrush.", "Ele coloca creme dental na escova.", "Eric squeezes toothpaste onto his toothbrush."),
  step("brush-up-down", "He brushes his teeth up and down.", "Ele escova os dentes para cima e para baixo.", "Eric brushes his teeth with an up-and-down motion."),
  step("brush-back-forth", "He brushes them back and forth.", "Ele os escova para a frente e para trás.", "Eric brushes his teeth with a side-to-side motion."),
  step("take-water", "He takes some water to rinse his mouth.", "Ele toma um pouco de água para enxaguar a boca.", "Eric takes a sip of water from a glass."),
  step("swish-water", "He swishes the water around in his mouth.", "Ele bochecha a água.", "Eric swishes water around in his mouth."),
  step("spit-into-sink", "He spits it into the sink.", "Ele cospe a água na pia.", "Eric spits the rinse water into the sink."),
  step("rinse-toothbrush", "He rinses his toothbrush.", "Ele enxágua a escova de dentes.", "Eric rinses his toothbrush under the faucet."),
  step("put-away-toothbrush", "He puts his toothbrush away.", "Ele guarda a escova de dentes.", "Eric puts his toothbrush in its holder."),
  step("pull-out-floss", "He pulls out a piece of dental floss.", "Ele puxa um pedaço de fio dental.", "Eric pulls dental floss from a dispenser."),
  step("floss-between-teeth", "He slides the floss between his teeth.", "Ele passa o fio dental entre os dentes.", "Eric slides dental floss between his teeth."),
  step("floss-up-down", "He moves the floss gently up and down.", "Ele move o fio dental suavemente para cima e para baixo.", "Eric moves dental floss up and down between his teeth."),
];
