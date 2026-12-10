import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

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
  <Modal
    title="Remove player?"
    subtitle={description ?? `${playerName} will leave the room.`}
    onClose={onCancel}
    className="max-w-sm"
  >
    <div className="grid grid-cols-2 gap-3">
      <Button fullWidth onClick={onCancel}>
        Cancel
      </Button>
      <Button
        fullWidth
        onClick={onConfirm}
        className="[--button-border:#b91c1c] [--button-inner-end:#ef4444] [--button-inner-start:#dc2626] [--button-outer-end:#b91c1c] [--button-outer-start:#ef4444] [--button-text:#fff]"
      >
        Remove
      </Button>
    </div>
  </Modal>
);
