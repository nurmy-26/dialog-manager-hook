import { Button } from "@mui/material";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDialogManager } from "../hooks/useDialogManager";
import CollectorDialog from "./dialogs/CollectorDialog";
import UserDialog from "./dialogs/UserDialog";
import StationDialog from "./dialogs/StationDialog";
import EmployeeDialog from "./dialogs/EmployeeDialog";

const CollectorsTable = () => {
  const { openDialog } = useDialogManager();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  return (
    <div>
      <h1>Collectors Table</h1>
      <Button
        onClick={() =>
          openDialog({
            dialogId: "collector",
            dialogMode: "view",
            dialogData: "1",
          })
        }
      >
        Open Collector Dialog
      </Button>

      <CollectorDialog />
      <UserDialog />
      <StationDialog />
      <EmployeeDialog />

      <Button
        variant={"contained"}
        sx={{ zIndex: 9999, position: "absolute", bottom: "50px", left: "50%" }}
        onClick={() => {
          console.log("backLog", searchParams.get("dialogs"));
          navigate(-1);
        }}
      >
        Назад
      </Button>
    </div>
  );
};

export default CollectorsTable;
