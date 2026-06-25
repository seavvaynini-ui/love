// src/App.tsx
import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "./firebase";
import Login from "./components/Login";

// Mock Data
import { 
  initialEmployees, 
  initialAttendanceToday, 
  initialProductionPlans, 
  initialStockItems, 
  initialStockTransactions,
  initialMachines,
  initialSuppliers,
  initialSupplyOrders,
  initialAlertNotifications 
} from './mockData';

// Components
import DashboardView from './components/DashboardView';
import EmployeesView from './components/EmployeesView';
import AttendanceView from './components/AttendanceView';
import ProductionView from './components/ProductionView';
import StockView from './components/StockView';
import MachinesView from './components/MachinesView';
import SuppliersView from './components/SuppliersView';
import OrdersView from './components/OrdersView';
import ReportsView from './components/ReportsView';
import Sidebar from './components/Sidebar';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  // States
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [logoUrl, setLogoUrl] = useState(localStorage.getItem('appLogo') || '');

  // Data States
  const [employees, setEmployees] = useState(initialEmployees);
  const [attendanceList, setAttendanceList] = useState(initialAttendanceToday);
  const [productionPlans, setProductionPlans] = useState(initialProductionPlans);
  const [stockItems, setStockItems] = useState(initialStockItems);
  const [transactions, setTransactions] = useState(initialStockTransactions);
  const [machines, setMachines] = useState(initialMachines);
  const [suppliers, setSuppliers] = useState(initialSuppliers);
  const [orders, setOrders] = useState(initialSupplyOrders);
  const [notifications, setNotifications] = useState(initialAlertNotifications);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50">កំពុងផ្ទៀងផ្ទាត់...</div>;
  }

  if (!user) {
    return <Login />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView employees={employees} attendance={attendanceList} productionPlans={productionPlans} stockItems={stockItems} machines={machines} orders={orders} setActiveTab={setActiveTab} />;
      case 'employees': return <EmployeesView employees={employees} setEmployees={setEmployees} searchTerm="" />;
      case 'attendance': return <AttendanceView attendanceList={attendanceList} setAttendanceList={setAttendanceList} employees={employees} />;
      case 'production': return <ProductionView productionPlans={productionPlans} setProductionPlans={setProductionPlans} employees={employees} />;
      case 'stock': return <StockView stockItems={stockItems} setStockItems={setStockItems} transactions={transactions} setTransactions={setTransactions} employees={employees} />;
      case 'machines': return <MachinesView machines={machines} setMachines={setMachines} employees={employees} />;
      case 'suppliers': return <SuppliersView suppliers={suppliers} setSuppliers={setSuppliers} orders={orders} />;
      case 'orders': return <OrdersView orders={orders} setOrders={setOrders} suppliers={suppliers} stockItems={stockItems} setStockItems={setStockItems} addNotification={() => {}} />;
      case 'reports': return <ReportsView employees={employees} attendance={attendanceList} productionPlans={productionPlans} stockItems={stockItems} orders={orders} />;
      default: return <DashboardView employees={employees} attendance={attendanceList} productionPlans={productionPlans} stockItems={stockItems} machines={machines} orders={orders} setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={sidebarOpen} 
        setIsOpen={setSidebarOpen}
        handleLogout={() => auth.signOut()}
        logoUrl={logoUrl}
        setLogoUrl={setLogoUrl}
      />

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm border-b h-16 flex items-center px-6">
          <button 
            onClick={() => setSidebarOpen(true)} 
            className="lg:hidden mr-4 text-slate-600"
          >
            ☰
          </button>
          
          <div className="flex items-center gap-3">
            <img 
              src={logoUrl || "https://via.placeholder.com/40?text=ល"} 
              alt="Logo" 
              className="w-9 h-9 object-contain rounded-2xl" 
            />
            <h1 className="text-2xl font-bold text-gray-800">លេខា អេឡិចត្រូនិក</h1>
          </div>

          <div className="ml-auto flex items-center gap-4">
            <span className="text-sm text-gray-600 hidden sm:block">{user.email}</span>
            <button 
              onClick={() => auth.signOut()} 
              className="px-4 py-1.5 bg-red-500 hover:bg-red-600 text-white text-sm rounded-xl"
            >
              ចាកចេញ
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;