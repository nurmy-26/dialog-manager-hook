import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";
import { useDialogManager } from "../../hooks/useDialogManager";

const UserDialog = () => {
    const {
        dialogStack, 
        openDialog, 
        closeDialog, 
        // updateDialog 
       } = useDialogManager();
  const currentDialog = dialogStack.find(d => d.dialogId === "user");

  const handleOpenStationDialog = () => {
    // updateDialog("user", { dialogMode: "edit" });
    openDialog({ dialogId: "station", dialogMode: "", dialogData: "789" });
  };

  return (
    <Dialog 
      open={!!currentDialog}
      onClose={() => closeDialog("user")}

      sx={{
        '& .MuiDialog-paper': {
            position: 'absolute',
            top: `200px`,
            right: `200px`,
          }
      }}
    >
      <DialogTitle>User Dialog ({currentDialog?.dialogMode})</DialogTitle>
      <DialogContent>
        <p>Data: {currentDialog?.dialogData}</p>
        <Button onClick={handleOpenStationDialog}>
          Open Station Dialog
        </Button>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => closeDialog("user")}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}

export default UserDialog;
