const mediaPath =
  "/learn/specific-purposes/everyday-activities/section-1-starting-the-day/unit-1-first-thing-in-the-morning";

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

export const morningSteps = [
  step("alarm-rings", "His alarm clock rings.", "O despertador dele toca.", "An alarm clock rings beside the bed."),
  step("wake-up", "He wakes up.", "Ele acorda.", "A man wakes up in bed."),
  step("get-out-of-bed", "He gets out of bed.", "Ele sai da cama.", "The man gets out of bed."),
  step("go-into-bathroom", "He goes into the bathroom.", "Ele entra no banheiro.", "The man enters the bathroom."),
  step("flush-toilet", "He flushes the toilet.", "Ele dá descarga.", "The man flushes the toilet."),
  step("wash-hands", "He washes his hands.", "Ele lava as mãos.", "The man washes his hands at the sink."),
  step("brush-teeth", "He brushes his teeth.", "Ele escova os dentes.", "The man brushes his teeth in front of a mirror."),
  step("shave", "He shaves.", "Ele faz a barba.", "The man shaves in front of a mirror."),
  step("turn-on-water", "He turns on the water.", "Ele liga o chuveiro.", "The man turns on the shower water."),
  step("take-shower", "He takes a shower.", "Ele toma banho.", "The man takes a shower."),
  step("wash-hair", "He washes his hair with shampoo.", "Ele lava o cabelo com xampu.", "The man washes his hair with shampoo in the shower."),
  step("wash-body", "He washes his body with soap.", "Ele lava o corpo com sabonete.", "The man washes his body with soap in the shower."),
  step("rinse-off", "He rinses off.", "Ele enxágua o corpo.", "The man rinses off under the shower water."),
  step("turn-off-water", "He turns off the water.", "Ele desliga o chuveiro.", "The man turns off the shower water."),
  step("step-out-of-shower", "He steps out of the shower.", "Ele sai do box.", "The man steps out of the shower onto a bath mat."),
  step("dry-with-towel", "He dries himself with a towel.", "Ele se seca com uma toalha.", "The man dries himself with a towel."),
  step("dry-hair", "He dries his hair with a hair dryer.", "Ele seca o cabelo com um secador.", "The man dries his hair with a hair dryer."),
  step("brush-hair", "He brushes his hair.", "Ele escova o cabelo.", "The man brushes his hair in front of a mirror."),
  step("put-on-deodorant", "He puts on deodorant.", "Ele passa desodorante.", "The man applies deodorant under his arm."),
  step("get-dressed", "He gets dressed.", "Ele se veste.", "The man puts on his clothes."),
  step("make-breakfast", "He makes breakfast.", "Ele prepara o café da manhã.", "The man prepares breakfast in the kitchen."),
  step("eat-breakfast", "He eats breakfast.", "Ele toma o café da manhã.", "The man eats breakfast at the table."),
  step("leave-home", "He leaves home.", "Ele sai de casa.", "The man leaves home to begin his day."),
];
