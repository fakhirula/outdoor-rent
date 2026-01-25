import { useAuth } from '../hooks/useAuth';
import { Link, useNavigate } from 'react-router-dom';
import { useState, useCallback } from 'react';
import type { FocusEvent } from 'react';
import { ThemeSwitcher } from "./ThemeSwitcher";

export function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleBlur = useCallback((event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsOpen(false);
    }
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-base-100 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-2xl font-semibold px-2 py-1 border border-gray-900">OR</div>
          <div>
            <h1 className="text-2xl font-bold text-base-content">Outdoor Rent</h1>
            <p className="text-xs text-base-content/60 -mt-1">Premium Gear Rental</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {user ? (
            <div
              className={`dropdown dropdown-end ${isOpen ? 'dropdown-open' : ''}`}
              tabIndex={-1}
              onBlur={handleBlur}
            >
              <label
                tabIndex={0}
                role="button"
                className="flex items-center gap-3 cursor-pointer"
                onClick={toggleDropdown}
              >
                <div className="text-sm text-right">
                  <p className="text-base-content/70">Welcome back</p>
                  <p className="font-semibold text-base-content">{user.name}</p>
                </div>
                <div className="btn btn-sm btn-ghost btn-circle">▾</div>
              </label>
              <ul tabIndex={0} className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52 mt-2">
                <li><Link to="/user/riwayat" onClick={closeDropdown}>Riwayat</Link></li>
                <li>
                  <button
                    onClick={() => {
                      logout();
                      navigate('/');
                      closeDropdown();
                    }}
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : null}
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
