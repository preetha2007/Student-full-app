import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Clubs from "./pages/Clubs";
import ClubForm from "./pages/ClubForm";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/clubs"
              element={
                <ProtectedRoute>
                  <Clubs />
                </ProtectedRoute>
              }
            />

            <Route
              path="/clubs/new"
              element={
                <ProtectedRoute>
                  <ClubForm />
                </ProtectedRoute>
              }
            />

            <Route
              path="/clubs/edit/:id"
              element={
                <ProtectedRoute>
                  <ClubForm />
                </ProtectedRoute>
              }
            />

            <Route
              path="*"
              element={<Navigate to="/clubs" replace />}
            />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;