import { ConfirmDialog } from "@/components/ui/ConfirmDialog";

type RemovePlayerDialogProps = {
  playerName: string;
  /** Frase sob o título; o padrão é só avisar que o jogador vai sair. */
  description?: string;
  onCancel: () => void;
  onConfirm: () => void;
};

/**
 * Confirmação única para o host remover um jogador em qualquer jogo online.
 * A aparência e os textos ficam num só lugar; cada jogo só decide o que
 * acontece ao confirmar.
 */
export const RemovePlayerDialog = ({
  playerName,
  description,
  onCancel,
  onConfirm,
}: RemovePlayerDialogProps) => (
  <ConfirmDialog
    title="Remove player?"
    description={description ?? `${playerName} will leave the room.`}
    confirmLabel="Remove"
    onCancel={onCancel}
    onConfirm={onConfirm}
  />
);
