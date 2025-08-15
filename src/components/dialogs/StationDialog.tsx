import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";
import { useDialogManager } from "../../hooks/useDialogManager";

const StationDialog = () => {
  const {
     dialogStack, 
     openDialog, 
     closeDialog, 
    //  updateDialog 
    } = useDialogManager();
  const currentDialog = dialogStack.find(d => d.dialogId === "station");

  const handleOpenEmployeeDialog = () => {
    // updateDialog("station", { dialogMode: "view" });
    openDialog({ dialogId: "employee", dialogMode: "edit", dialogData: "123" });
  };

  return (
    <Dialog 
      open={!!currentDialog}
      onClose={() => closeDialog("station")}

    //   sx={{
    //     '& .MuiDialog-paper': {
    //         position: 'absolute',
    //         bottom: `200px`,
    //         right: `200px`,
    //       }
    //   }}
    >
      <DialogTitle>Station Dialog</DialogTitle>
      <DialogContent>
        <p>Data: {currentDialog?.dialogData}</p>
        <Button onClick={handleOpenEmployeeDialog}>
          Open Employee Dialog
        </Button>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => closeDialog("station")}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}

export default StationDialog;
