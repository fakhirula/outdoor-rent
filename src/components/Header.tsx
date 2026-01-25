import { useAuth } from "../lib/auth";
import { ThemeSwitcher } from "./ThemeSwitcher";

export function Header() {
  const { user } = useAuth();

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
          {user && (
            <div className="text-sm text-right">
              <p className="text-base-content/70">Welcome back</p>
              <p className="font-semibold text-base-content">{user.name}</p>
            </div>
          )}
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
