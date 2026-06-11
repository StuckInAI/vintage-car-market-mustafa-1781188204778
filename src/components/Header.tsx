import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Car, Gavel, Plus, LogIn, LogOut, User as UserIcon } from 'lucide-react';
import clsx from 'clsx';
import Logo from '@/components/Logo';
import { useAuth } from '@/hooks/useAuth';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    clsx(
      'px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2',
      isActive
        ? 'bg-vccp-burgundy text-vccp-gold'
        : 'text-vccp-ink hover:bg-vccp-burgundy/10',
    );

  return (
    <header className="bg-vccp-cream border-b-4 border-vccp-burgundy shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
        <Link to="/" className="flex-shrink-0">
          <Logo size={52} />
        </Link>
        <nav className="flex items-center gap-1 flex-wrap">
          <NavLink to="/" end className={linkClass}><Car size={16} /> Marketplace</NavLink>
          <NavLink to="/sell" className={linkClass}><Plus size={16} /> Sell Your Car</NavLink>
          <NavLink to="/auctions" className={linkClass}><Gavel size={16} /> Live Auctions</NavLink>
          {user ? (
            <div className="flex items-center gap-2 ml-2 pl-3 border-l border-vccp-burgundy/30">
              <span className="flex items-center gap-1 text-sm text-vccp-leather">
                <UserIcon size={14} /> {user.name}
              </span>
              <button
                onClick={() => { logout(); navigate('/'); }}
                className="px-3 py-1.5 rounded bg-vccp-burgundy text-vccp-gold text-sm hover:bg-vccp-burgundy/90 flex items-center gap-1"
              >
                <LogOut size={14} /> Logout
              </button>
            </div>
          ) : (
            <NavLink to="/login" className={linkClass}><LogIn size={16} /> Login</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
