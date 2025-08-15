import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";
import { useDialogManager } from "../../hooks/useDialogManager";

const EmployeeDialog = () => {
  const { dialogStack, closeDialog } = useDialogManager();
  const currentDialog = dialogStack.find(d => d.dialogId === "employee");

  return (
    <Dialog 
      open={!!currentDialog}
      onClose={() => closeDialog("employee")}

      sx={{
        '& .MuiDialog-paper': {
            position: 'absolute',
            bottom: `200px`,
            left: `200px`,
          }
      }}
    >
      <DialogTitle>Employee Dialog ({currentDialog?.dialogMode})</DialogTitle>
      <DialogContent>
        <p>Data: {currentDialog?.dialogData}</p>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => closeDialog("employee")}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}

export default EmployeeDialog;
