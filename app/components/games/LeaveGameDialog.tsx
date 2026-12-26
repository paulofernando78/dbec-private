import { ConfirmDialog } from "@/components/ui/ConfirmDialog";

type LeaveGameDialogProps = {
  isHost: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

/**
 * Confirmação única para sair de uma sala de jogo online, com o mesmo texto e
 * os mesmos botões em todos os jogos.
 */
export const LeaveGameDialog = ({
  isHost,
  onCancel,
  onConfirm,
}: LeaveGameDialogProps) => (
  <ConfirmDialog
    title="Leave the room?"
    description={
      isHost
        ? "Leaving will close the room for every player."
        : "You will leave the game room. You can come back later with the room code."
    }
    cancelLabel="Stay"
    confirmLabel={isHost ? "Close room" : "Leave game"}
    onCancel={onCancel}
    onConfirm={onConfirm}
  />
);
