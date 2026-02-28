import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Layout from "./components/Layout";
import Welcome from "./pages/Welcome";
import ProtectedRoute from "./routes/ProtectedRoute";
import Profile from "./pages/Profile";

// 👇 add these
import ClientSearch from "./pages/Clients/ClientSearch";
import ClientForm from "./pages/Clients/ClientForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<Login />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/app" element={<Layout />}>
            <Route path="welcome" element={<Welcome />} />
            <Route path="profile" element={<Profile />} />

            {/* ✅ ADD CLIENT ROUTES HERE */}
            <Route path="clients" element={<ClientSearch />} />
            <Route path="clients/new" element={<ClientForm />} />
            <Route path="clients/edit/:id" element={<ClientForm />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
