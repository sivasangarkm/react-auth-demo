import { Outlet, Link, useNavigate } from "react-router-dom";

const Layout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove authentication
    localStorage.removeItem("isAuthenticated");

    // Redirect to login
    navigate("/");
  };

  return (
    <div className="h-screen flex flex-col">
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
        <aside className="w-64 bg-gray-900 text-white p-5 space-y-4">
          <nav className="space-y-3">
            <Link
              to="/app/welcome"
              className="block px-3 py-2 rounded hover:bg-gray-700"
            >
              Welcome
            </Link>
            <Link
              to="/app/profile"
              className="block px-3 py-2 rounded hover:bg-gray-700"
            >
              Profile
            </Link>
            <Link
              to="/app/clients"
              className="block px-3 py-2 rounded hover:bg-gray-700"
            >
              Clients
            </Link>
          </nav>
        </aside>

        <main className="flex-1 bg-gray-100 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
