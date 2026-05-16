import { BrowserRouter, Routes, Route, Outlet, Link } from "react-router-dom";
import { BossStorageProvider } from "./context/BossStorageContext";
import Home from "./Pages/Home";
import BossDetail from "./Pages/BossDetail";
import "./App.css";

function Layout() {
  return (
    <div className="app">
      <header className="site-header">
        <Link to="/" className="site-logo">
          Tarnished Archive
        </Link>
        <span className="site-tagline">Elden Ring boss guide</span>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <BossStorageProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/boss/:id" element={<BossDetail />} />
          </Route>
        </Routes>
      </BossStorageProvider>
    </BrowserRouter>
  );
}

export default App;
