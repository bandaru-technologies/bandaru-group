import { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';

function App() {
  const [page, setPage] = useState('home'); // 'home' | 'contact' | 'login'

  let content;
  if (page === 'contact') content = <ContactPage />;
  else if (page === 'login') content = <LoginPage onNavigate={setPage} />;
  else content = <HomePage onNavigate={setPage} />;

  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar page={page} onNavigate={setPage} />
        <main className="flex-1">{content}</main>
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
