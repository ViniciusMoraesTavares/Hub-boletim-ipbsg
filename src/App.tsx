import React, { useState } from 'react';
import { RouterProvider, useRouter } from './router/Router';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BoletimPage from './pages/BoletimPage';
import PastoraisPage from './pages/PastoraisPage';
import ArquivoPage from './pages/ArquivoPage';
import QuizPage from './pages/QuizPage';
import SociedadesPage from './pages/SociedadesPage';
import IgrejaPage from './pages/IgrejaPage';
import ContatoPage from './pages/ContatoPage';
import NotFoundPage from './pages/NotFoundPage';

const routes: Record<string, React.FC> = {
  '/': HomePage,
  '/boletim': BoletimPage,
  '/pastorais': PastoraisPage,
  '/arquivo': ArquivoPage,
  '/quiz': QuizPage,
  '/sociedades': SociedadesPage,
  '/igreja': IgrejaPage,
  '/contato': ContatoPage,
};

const Shell: React.FC = () => {
  const { path } = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const Page = routes[path] ?? NotFoundPage;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <main key={path} className="flex-1 animate-fade-in">
        <Page />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  );
}

export default App;
