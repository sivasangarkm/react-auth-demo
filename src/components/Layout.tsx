import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";

const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/");
  };

  const linkClass = (path: string) =>
    `block px-3 py-2 rounded transition ${
      location.pathname.startsWith(path)
        ? "bg-purple-600 text-white"
        : "hover:bg-gray-700 text-gray-200"
    }`;

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="h-16 bg-gradient-to-r from-purple-600 to-pink-500 text-white flex items-center justify-between px-6 shadow-md">
        <h1 className="text-xl font-bold">My App</h1>

        <button
          onClick={handleLogout}
          className="bg-white text-purple-600 px-4 py-1 rounded-md font-semibold hover:bg-gray-100 transition"
        >
          Logout
        </button>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-900 text-white p-5 space-y-4">
          <nav className="space-y-3">
            <Link to="/app/welcome" className={linkClass("/app/welcome")}>
              Welcome
            </Link>

            <Link to="/app/profile" className={linkClass("/app/profile")}>
              Profile
            </Link>

            <Link to="/app/clients" className={linkClass("/app/clients")}>
              Clients
            </Link>

            {/* 🔥 NEW MENU ITEM */}
            <Link to="/app/quotations" className={linkClass("/app/quotations")}>
              Quotations
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-gray-100 p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
