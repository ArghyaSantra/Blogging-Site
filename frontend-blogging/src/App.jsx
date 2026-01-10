import { Route, Routes, useLocation } from "react-router-dom";
import LandingPage from "./pages/landingPage/LandingPage";
import ArticleReadingSpace from "./pages/articleReadingSpace/ArticleReadingSpace";
import MediumEditor from "./pages/articleWritingSpace/components/MediumEditor";
import Header from "./components/header/Header";
import LoginPage from "./pages/loginPage/components/MainLayout";
import { useContext } from "react";
import LoginContext from "./context/LoginContext";
import { AnimatePresence } from "framer-motion";
import ProtectedRoute from "./components/organisms/ProtectedRoute";

function App() {
  const location = useLocation();
  const { isLoggedIn } = useContext(LoginContext);
  const hideHeaderRoutes = ["/write"];

  return (
    <>
      <AnimatePresence mode="wait">
        {!hideHeaderRoutes.includes(location.pathname) && isLoggedIn && (
          <Header />
        )}
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={isLoggedIn ? <LandingPage /> : <LoginPage />}
          />
          <Route
            path="/:userId"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <LandingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/read/:id"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <ArticleReadingSpace />
              </ProtectedRoute>
            }
          />
          <Route
            path="/write"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <MediumEditor />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
