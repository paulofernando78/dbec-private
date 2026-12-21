// Abre a busca global do dicionário com um termo. Usado pelos termos
// clicáveis do “see also” do DictionaryWordCard.
export const DICTIONARY_SEARCH_EVENT = "dbec:dictionary-search";

export const requestDictionarySearch = (term: string) => {
  const trimmed = term.trim();
  if (!trimmed) return;

  window.dispatchEvent(
    new CustomEvent<string>(DICTIONARY_SEARCH_EVENT, { detail: trimmed }),
  );
};
