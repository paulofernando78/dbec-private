import type { LanguageFocusData } from "../../../lesson-step-types";
import { bold } from "@/helpers/content";

export const languageFocus = {
  type: "language-focus",
  slug: "language-focus",
  label: "Language focus",
  supportLanguage: "pt-BR",
  instruction:
    "Compare shopping preferences and experiences, discuss bargains and compulsive shopping, and give or request advice using shopping expressions and accurate placement of direct and indirect objects.",
  items: [
    [
      [
        "The retailer ",
        bold("offered me a refund"),
        ", but I asked them to ",
        bold("exchange the item"),
        " instead.",
      ],
      "Offer someone something and ask someone to do something both put the person first when the verb allows it. Exchange the item means return it and take another one in its place.",
      "Stress retailer and exchange, keep me weak, and link offered me as /ˈɒfəd mi/.",
      "offer/give/send/show + person + thing · offer something to someone · ask someone to + base verb",
      undefined,
      "A loja me ofereceu um reembolso, mas eu pedi que trocassem o item.",
      "Direct and indirect objects",
    ],
    [
      [
        "The assistant ",
        bold("explained the refund policy to me"),
        " and ",
        bold("recommended a cheaper alternative"),
        ".",
      ],
      "Explain, describe, recommend, and suggest cannot take the person immediately after the verb. The thing comes first, and the person follows with to.",
      "Stress policy and alternative, and run explained the together before the pause at to me.",
      "explain/describe/recommend/suggest + thing + to + person (not explain me the policy)",
      undefined,
      "A vendedora me explicou a política de reembolso e recomendou uma alternativa mais barata.",
      "Direct and indirect objects",
    ],
    [
      [
        "A ",
        bold("genuine bargain"),
        " saves you money only if it replaces something you actually intended to buy.",
      ],
      "A genuine bargain is a real reduction on an item you needed anyway, not a discount that persuades you to buy something extra.",
      "Stress genuine /ˈdʒenjuɪn/ and intended, and weaken only if before the condition.",
      "a genuine bargain · save someone money · only if + present · intend to + base verb",
      undefined,
      "Uma pechincha de verdade só economiza seu dinheiro se substituir algo que você realmente pretendia comprar.",
      "Bargains and value",
    ],
    [
      [
        bold("Compulsive shopping"),
        " often provides temporary relief while creating longer-term financial pressure.",
      ],
      "Compulsive shopping is buying repeatedly to manage a feeling rather than to meet a need. While + -ing sets the relief against the cost that follows.",
      "Stress compulsive and pressure, and pause briefly after relief.",
      "compulsive shopping / a compulsive buyer · provide relief · while + -ing for contrast",
      undefined,
      "As compras compulsivas muitas vezes oferecem alívio temporário enquanto criam pressão financeira de longo prazo.",
      "Shopping behaviour",
    ],
    [
      [
        "I ",
        bold("shop around"),
        " for weeks before I ",
        bold("splash out on"),
        " anything expensive.",
      ],
      "Shop around means compare prices and options before buying. Splash out on means spend a lot on something you treat yourself to.",
      "Stress around and out, and link splash out on as one phrase.",
      "shop around (for something) · splash out on + noun",
      undefined,
      "Eu pesquiso preços por semanas antes de gastar muito em qualquer coisa cara.",
      "Shopping habits",
    ],
    [
      [
        "An ",
        bold("impulse buy"),
        " can feel exciting in the moment and produce ",
        bold("buyer’s remorse"),
        " by the weekend.",
      ],
      "An impulse buy is a purchase made suddenly, without planning. Buyer’s remorse is the regret that follows it.",
      "Stress impulse and remorse, and do not pronounce the apostrophe in buyer’s.",
      "an impulse buy / to buy on impulse · feel + adjective · produce + noun",
      undefined,
      "Uma compra por impulso pode parecer empolgante no momento e gerar arrependimento no fim de semana.",
      "Shopping behaviour",
    ],
  ],
} satisfies LanguageFocusData;
