import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { SetupPage } from './pages/SetupPage';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <nav className="top-nav">
          <NavLink to="/" end>
            Setup
          </NavLink>
          <NavLink to="/how-it-works">How it works</NavLink>
        </nav>
        <main>
          <Routes>
            <Route path="/" element={<SetupPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
