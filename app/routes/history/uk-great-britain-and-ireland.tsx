import { useState } from "react";
import { PageHeader } from "@/components/content/PageHeader";
import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import { HistoryHeading } from "@/components/content/HistoryArticleParts";
import { LanguageVariantControls } from "@/components/ui/LanguageVariantControls";
import { useNavigate } from "react-router";
import { ukGreatBritainAndIreland } from "@/data/content/culture/history/uk-great-britain-and-ireland";

const terms = [
  {
    term: "England",
    en: "England is one of the four countries that make up the United Kingdom.",
    pt: "A Inglaterra é um dos quatro países que compõem o Reino Unido.",
  },
  {
    term: "Great Britain",
    en: "Great Britain is the largest island in the archipelago and includes England, Scotland and Wales.",
    pt: "A Grã-Bretanha é a maior ilha do arquipélago e reúne Inglaterra, Escócia e País de Gales.",
  },
  {
    term: "The United Kingdom (the UK)",
    en: "The United Kingdom is made up of England, Scotland, Wales and Northern Ireland.",
    pt: "O Reino Unido é formado por Inglaterra, Escócia, País de Gales e Irlanda do Norte.",
  },
  {
    term: "Ireland",
    en: "Ireland is the name of an island and of a country. The island contains the country called Ireland and Northern Ireland, which is part of the United Kingdom.",
    pt: "Irlanda é o nome de uma ilha e de um país. A ilha abriga o país chamado Irlanda e a Irlanda do Norte, que faz parte do Reino Unido.",
  },
];

export default function UKGreatBritainAndIreland() {
  const navigate = useNavigate();
  const [showPortuguese, setShowPortuguese] = useState(true);

  return (
    <article className="space-y-6" lang="en">
      <PageHeader
        eyebrow="Culture • History"
        title={ukGreatBritainAndIreland.title}
      />

      <LanguageVariantControls
        showPortuguese={showPortuguese}
        onPortugueseChange={setShowPortuguese}
      />

      <section lang="en" className="space-y-3">
        <HistoryHeading
          en="England, Great Britain, the United Kingdom and Ireland"
          pt="Inglaterra, Grã-Bretanha, Reino Unido e Irlanda"
          showPortuguese={showPortuguese}
        />
        <figure className="space-y-2">
          <img
            {...ukGreatBritainAndIreland.map}
            alt={
              showPortuguese
                ? ukGreatBritainAndIreland.map.alt.pt
                : ukGreatBritainAndIreland.map.alt.en
            }
            className="mx-auto h-auto max-w-full rounded-lg"
          />
          <figcaption className="text-sm">
            Adapted from a{" "}
            <a
              className="underline"
              href="https://commons.wikimedia.org/wiki/File:British_Isles_map.svg"
            >
              map by G. Allen
            </a>{" "}
            with new colours and labels, under the{" "}
            <a
              className="underline"
              href="https://creativecommons.org/licenses/by-sa/4.0/"
            >
              CC BY-SA 4.0
            </a>{" "}
            licence.
            {showPortuguese && (
              <span lang="pt-BR" className="mt-1 block text-slate-600">
                Adaptado de um{" "}
                <a
                  className="underline"
                  href="https://commons.wikimedia.org/wiki/File:British_Isles_map.svg"
                >
                  mapa de G. Allen
                </a>{" "}
                com novas cores e legendas, sob a licença{" "}
                <a
                  className="underline"
                  href="https://creativecommons.org/licenses/by-sa/4.0/"
                >
                  CC BY-SA 4.0
                </a>
                .
              </span>
            )}
          </figcaption>
        </figure>
        <dl className="grid gap-3">
          {terms.map((item) => (
            <div key={item.term}>
              <dt className="font-semibold">{item.term}</dt>
              <dd>{item.en}</dd>
              {showPortuguese && (
                <dd lang="pt-BR" className="text-slate-600">
                  {item.pt}
                </dd>
              )}
            </div>
          ))}
        </dl>
        <div className="space-y-2">
          <p>
            <strong>British Isles</strong> is a geographical term covering Great
            Britain, Ireland and nearby islands. Its use is controversial in
            Ireland. The European Commission’s English style guide uses{" "}
            <em>Britain and Ireland</em> for this geographical sense.{" "}
            <a
              className="underline"
              href="https://commission.europa.eu/system/files/2023-11/styleguide_english_dgt_country_compendium_en.pdf"
            >
              European Commission style guide
            </a>
          </p>
          {showPortuguese && (
            <p lang="pt-BR" className="text-slate-600">
              <strong>British Isles</strong> (Ilhas Britânicas) é um termo
              geográfico que abrange a Grã-Bretanha, a Irlanda e ilhas próximas.
              Seu uso gera controvérsia na Irlanda. O guia de estilo em inglês da
              Comissão Europeia usa <em>Britain and Ireland</em> nesse sentido
              geográfico.{" "}
              <a
                className="underline"
                href="https://commission.europa.eu/system/files/2023-11/styleguide_english_dgt_country_compendium_en.pdf"
              >
                Guia de estilo da Comissão Europeia
              </a>
            </p>
          )}
        </div>
      </section>

      <section lang="en" className="space-y-3">
        <HistoryHeading
          en="How the Union Jack came about"
          pt="Como surgiu a Union Jack"
          showPortuguese={showPortuguese}
        />
        <img
          {...ukGreatBritainAndIreland.timeline}
          alt={
            showPortuguese
              ? ukGreatBritainAndIreland.timeline.alt.pt
              : ukGreatBritainAndIreland.timeline.alt.en
          }
          loading="lazy"
          className="mx-auto h-auto max-w-full rounded-lg"
        />
        <ol className="grid list-decimal gap-2 pl-6">
          <li>
            <strong>1606.</strong> The first Union Flag combined the red cross of
            St George of England with the white cross of St Andrew of Scotland.
            {showPortuguese && (
              <span lang="pt-BR" className="mt-1 block text-slate-600">
                A primeira Union Flag combinou a cruz vermelha de São Jorge, da
                Inglaterra, com a cruz branca de Santo André, da Escócia.
              </span>
            )}
          </li>
          <li>
            <strong>1801.</strong> After the union with Great Britain, St
            Patrick’s red diagonal cross was added to represent Ireland.
            {showPortuguese && (
              <span lang="pt-BR" className="mt-1 block text-slate-600">
                Após a união com a Grã-Bretanha, a cruz vermelha diagonal de São
                Patrício foi acrescentada para representar a Irlanda.
              </span>
            )}
          </li>
        </ol>
        <div className="space-y-2">
          <p>
            Wales was already united with England when the first Union Flag was
            created, so the flag has no specific Welsh emblem.{" "}
            <a
              className="underline"
              href="https://www.royal.uk/union-jack"
            >
              History of the Union Jack
            </a>
          </p>
          {showPortuguese && (
            <p lang="pt-BR" className="text-slate-600">
              O País de Gales já estava unido à Inglaterra quando a primeira
              Union Flag foi criada. Por isso, a bandeira não tem um emblema
              específico do País de Gales.{" "}
              <a
                className="underline"
                href="https://www.royal.uk/union-jack"
              >
                História da Union Jack
              </a>
            </p>
          )}
        </div>
      </section>

      <SequenceNavigation
        previousLabel="History"
        onPrevious={() => navigate("/culture/history")}
        ariaLabel="History"
      />
    </article>
  );
}
