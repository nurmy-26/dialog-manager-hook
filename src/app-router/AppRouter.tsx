import { Route, Routes } from "react-router-dom";
import CollectorsTable from "../components/CollectorsTable";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<CollectorsTable />} />
    </Routes>
  );
}

export default AppRouter;
