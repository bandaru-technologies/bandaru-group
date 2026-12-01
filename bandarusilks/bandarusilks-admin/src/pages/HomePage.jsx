import Hero from '../components/Hero';
import Dashboard from '../components/Dashboard';

export default function HomePage({ onNavigate }) {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <Dashboard />
    </>
  );
}
