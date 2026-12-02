// Aviso de que o calendário mudou, para o DateTimeCard no topo atualizar na
// hora, sem recarregar a página.
//
// O evento na janela cobre quem salvou o status (o cartão vive no layout raiz,
// na mesma página do calendário). O BroadcastChannel cobre as outras abas do
// mesmo navegador, porque o evento de janela não atravessa abas.

export const CALENDAR_CHANGED_EVENT = "dbec:calendar-changed";

const CALENDAR_CHANNEL = "dbec-calendar-changed";

export function notifyCalendarChanged() {
  if (typeof window === "undefined") return;

  window.dispatchEvent(new Event(CALENDAR_CHANGED_EVENT));

  if (typeof BroadcastChannel === "undefined") return;

  try {
    const channel = new BroadcastChannel(CALENDAR_CHANNEL);
    channel.postMessage("changed");
    channel.close();
  } catch {
    // BroadcastChannel pode estar bloqueado; o evento local já resolveu.
  }
}

export function subscribeCalendarChanged(listener: () => void) {
  if (typeof window === "undefined") return () => {};

  window.addEventListener(CALENDAR_CHANGED_EVENT, listener);

  let channel: BroadcastChannel | undefined;

  if (typeof BroadcastChannel !== "undefined") {
    try {
      channel = new BroadcastChannel(CALENDAR_CHANNEL);
      channel.onmessage = () => listener();
    } catch {
      channel = undefined;
    }
  }

  return () => {
    window.removeEventListener(CALENDAR_CHANGED_EVENT, listener);
    channel?.close();
  };
}
