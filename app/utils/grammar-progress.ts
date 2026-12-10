const GRAMMAR_PROGRESS_EVENT = "dbec:grammar-progress";

function grammarCompletionKey(topicId: string) {
  return `dbec_grammar_${topicId}_completed`;
}

export function isGrammarTopicCompleted(topicId: string) {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(grammarCompletionKey(topicId)) === "1";
}

export function completeGrammarTopic(topicId: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(grammarCompletionKey(topicId), "1");
  window.dispatchEvent(new Event(GRAMMAR_PROGRESS_EVENT));
}

export function subscribeToGrammarProgress(onChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key?.startsWith("dbec_grammar_")) onChange();
  };
  window.addEventListener(GRAMMAR_PROGRESS_EVENT, onChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(GRAMMAR_PROGRESS_EVENT, onChange);
    window.removeEventListener("storage", handleStorage);
  };
}
