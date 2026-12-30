import { acceptVsExcept } from "./accept-except";
import { assureVsEnsureVsInsure } from "./assure-vs-ensure-vs-insure";
import { deceasedVsDiseased } from "./deceased-vs-diseased";
import { frozenVsFrostbite } from "./frozen-vs-frostbite";
import { hearVsListen } from "./hear-vs-listen";
import { poisonousVsVenomous } from "./poisonous-vs-venomous";
import { quickVsFast } from "./quick-vs-fast";
import { raiseVsRise } from "./raise-vs-rise";
import { speakVsSayVsTell } from "./speak-vs-say-vs-tell";
import { lieVsLay } from "./lie-vs-lay";
import { mostVsMostOf } from "./most-vs-most-of";
import { lendVsBorrow } from "./lend-vs-borrow";
import { pretendVsIntend } from "./pretend-vs-intend";
import { stationaryVsStationery } from "./stationary-vs-stationery";
import { robVsSteal } from "./rob-steal";
import { scaredVsAfraidOf } from "./scared-vs-afraid-of";
import { sinkVsDrown } from "./sink-vs-drown";
import { seeVsWatch } from "./see-vs-watch";
import { storyVsHistory } from "./story-vs-history";
import { whoVsWhom } from "./who-vs-whom";
import { kingdomVsReign } from "./kingdom-vs-reign";
import { madeOfVsMadeOutOfVsMadeFromVsMadeWithVsMadeBy } from "./made-of-vs-made-out-of-vs-made-from-vs-made-with-vs-made-by";
import { noneVsNeitherVsEither } from "./none-vs-neither-vs-either";

export const vocabularyTopics = [
  hearVsListen,
  speakVsSayVsTell,
  quickVsFast,
  frozenVsFrostbite,
  poisonousVsVenomous,
  deceasedVsDiseased,
  lieVsLay,
  stationaryVsStationery,
  acceptVsExcept,
  assureVsEnsureVsInsure,
  robVsSteal,
  scaredVsAfraidOf,
  pretendVsIntend,
  lendVsBorrow,
  sinkVsDrown,
  raiseVsRise,
  seeVsWatch,
  mostVsMostOf,
  storyVsHistory,
  whoVsWhom,
  kingdomVsReign,
  madeOfVsMadeOutOfVsMadeFromVsMadeWithVsMadeBy,
  noneVsNeitherVsEither,
] as const;

export type VocabularyTopicId = (typeof vocabularyTopics)[number]["id"];

export const vocabularyTopicsById = Object.fromEntries(
  vocabularyTopics.map((topic) => [topic.id, topic]),
) as Record<VocabularyTopicId, (typeof vocabularyTopics)[number]>;
