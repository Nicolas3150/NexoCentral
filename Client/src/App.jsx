import ListButtons from "./pages/ListButtons/ListButtons";
import Home from "./pages/Home/Home";
import { Route, Routes } from "react-router-dom";
import TableTelofono from "./pages/Internos/TableTelefono";
import Login from "./pages/Login/Login";
import AdminPanel from "./pages/AdminPanel/AdminPanel";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import IsLogged from "./components/IsLogged/IsLogged";
import NotFound from "./pages/PageNotFound/PageNotFound";
import TicketInformatica from "./pages/TicketInformatica/TicketInformatica";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/telefonos-internos" element={<TableTelofono />}></Route>
        <Route path="/ticket-informatica" element={<TicketInformatica />} />
        <Route path="/:section" element={<ListButtons />}></Route>
        <Route
          path="/area-informatica/login"
          element={
            <IsLogged>
              <Login />
            </IsLogged>
          }
        />
        <Route
          path="/area-informatica/admin"
          element={
            <ProtectedRoute>
              <AdminPanel />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
