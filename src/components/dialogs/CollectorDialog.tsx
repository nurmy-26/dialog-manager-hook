import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";
import { useDialogManager } from "../../hooks/useDialogManager";

const CollectorDialog = () => {
    const {
        dialogStack, 
        openDialog, 
        closeDialog, 
        // updateDialog 
       } = useDialogManager();
  const currentDialog = dialogStack.find(d => d.dialogId === "collector");

  const handleOpenUserDialog = () => {
    // updateDialog("collector", { dialogMode: "view" }); // обновляем текущий если меняем mode
    // открываем новый диалог поверх
    openDialog({ dialogId: "user", dialogMode: "edit", dialogData: "123" });
  };

  return (
    <Dialog 
      open={!!currentDialog}
      onClose={() => closeDialog("collector")}

      sx={{
        '& .MuiDialog-paper': {
            position: 'absolute',
            top: `200px`,
            left: `200px`,
          }
      }}
    >
      <DialogTitle>Collector Dialog ({currentDialog?.dialogMode})</DialogTitle>
      <DialogContent>
        <p>Data: {currentDialog?.dialogData}</p>
        <Button onClick={handleOpenUserDialog}>
          Open User Dialog
        </Button>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => closeDialog("collector")}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}

export default CollectorDialog;
