import { useAuth } from '../hooks/useAuth';

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="mb-6 rounded-xl bg-white p-4 shadow">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">PrimeTrade Dashboard</h1>
          <p className="text-sm text-slate-500">Welcome, {user?.name || 'User'}</p>
        </div>
        <button
          onClick={logout}
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
