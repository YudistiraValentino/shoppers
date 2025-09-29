import { Link, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Users, LogOut } from 'lucide-react'; // Library ikon populer

const AdminPage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Logika untuk logout (clear token, dll.)
    console.log("Admin logged out");
    navigate('/login'); // Arahkan ke halaman login
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-gray-700">
          Admin Panel
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link to="/admin/dashboard" className="flex items-center px-4 py-2 rounded hover:bg-gray-700">
            <LayoutDashboard className="w-5 h-5 mr-3" />
            Dashboard
          </Link>
          <Link to="/admin/products" className="flex items-center px-4 py-2 rounded hover:bg-gray-700">
            <ShoppingBag className="w-5 h-5 mr-3" />
            Products
          </Link>
          <Link to="/admin/users" className="flex items-center px-4 py-2 rounded hover:bg-gray-700">
            <Users className="w-5 h-5 mr-3" />
            Users
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-700">
           <button onClick={handleLogout} className="flex items-center w-full px-4 py-2 rounded hover:bg-red-700">
              <LogOut className="w-5 h-5 mr-3" />
              Logout
           </button>
        </div>
      </aside>

      {/* Konten Utama */}
      <main className="flex-1 p-8">
        {/* Di sinilah komponen seperti AdminDashboard.jsx akan dirender */}
        <Outlet /> 
      </main>
    </div>
  );
};

export default AdminPage;