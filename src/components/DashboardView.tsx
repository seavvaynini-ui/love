/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Users, 
  UserCheck, 
  Factory, 
  Package, 
  Cpu, 
  ShoppingCart, 
  CheckCircle2, 
  AlertTriangle, 
  Hammer,
  ArrowUpRight,
  TrendingUp,
  Boxes
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  AreaChart, 
  Area,
  LineChart,
  Line
} from 'recharts';
import { Employee, Attendance, ProductionPlan, StockItem, Machine, SupplyOrder } from '../types';
import { productionDailyStats, productionMonthlyStats } from '../mockData';

interface DashboardViewProps {
  employees: Employee[];
  attendance: Attendance[];
  productionPlans: ProductionPlan[];
  stockItems: StockItem[];
  machines: Machine[];
  orders: SupplyOrder[];
  setActiveTab: (tab: string) => void;
}

export default function DashboardView({
  employees,
  attendance,
  productionPlans,
  stockItems,
  machines,
  orders,
  setActiveTab
}: DashboardViewProps) {
  
  // 1. Calculations
  const totalEmployees = employees.length;
  
  const presentToday = attendance.filter(a => a.status === 'វត្តមាន' || a.status === 'យឺត').length;
  const attendanceRate = totalEmployees > 0 ? Math.round((presentToday / totalEmployees) * 100) : 0;
  
  // Today's production quantity (sum of production plans running + finished)
  const totalProducedToday = productionPlans
    .filter(p => p.status === 'កំពុងផលិត' || p.status === 'បានបញ្ចប់')
    .reduce((sum, current) => sum + current.producedQuantity, 0);

  const totalTargetToday = productionPlans
    .filter(p => p.status === 'កំពុងផលិត' || p.status === 'បានបញ្ចប់')
    .reduce((sum, current) => sum + current.targetQuantity, 0);
  
  const productionProgress = totalTargetToday > 0 ? Math.round((totalProducedToday / totalTargetToday) * 100) : 0;

  // Remaining total stock items (quantity)
  const totalStockQuantity = stockItems.reduce((sum, item) => sum + item.quantity, 0);
  const lowStockCount = stockItems.filter(item => item.quantity <= item.minAlertQuantity).length;

  // Machines running
  const runningMachines = machines.filter(m => m.status === 'ដំណើរការ').length;
  const machineEfficiency = machines.length > 0 ? Math.round((runningMachines / machines.length) * 100) : 0;

  // Pending orders
  const pendingOrders = orders.filter(o => o.status === 'រង់ចាំ' || o.status === 'កំពុងដំណើរការ').length;

  // Current active targets
  const activePlans = productionPlans.filter(p => p.status === 'កំពុងផលិត');

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="space-y-2 relative z-10">
          <span className="bg-emerald-500/20 text-emerald-400 font-sans text-xs px-3 py-1 rounded-full font-semibold border border-emerald-500/30">
            ស្ថានភាពដំណើរការបច្ចុប្បន្ន
          </span>
          <h2 className="text-2xl sm:text-3.5xl font-sans font-bold text-white tracking-wide">
            សួស្តី! លោកប្រធានគ្រប់គ្រង
          </h2>
          <p className="text-slate-300 font-sans text-sm max-w-xl">
            នេះជាប្រព័ន្ធគ្រប់គ្រងរោងចក្ររួមគំរូបច្ចេកវិទ្យា។ គ្រប់គ្រងកម្លាំងពលកម្ម ផែនការផលិតកម្ម ស្ថានភាពគ្រឿងចក្រ ស្តុកសម្ភារៈ និងការបញ្ជាទិញបានយ៉ាងលម្អិត និងច្បាស់លាស់។
          </p>
        </div>
        <div className="flex gap-4 relative z-10 shrink-0">
          <button
            id="quick-add-plan-btn"
            onClick={() => setActiveTab('production')}
            className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs sm:text-sm font-semibold font-sans shadow-lg shadow-emerald-600/35 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Factory className="w-4 h-4" /> រៀបចំផែនការផលិត
          </button>
          <button
            id="quick-audit-stock-btn"
            onClick={() => setActiveTab('stock')}
            className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-xl text-xs sm:text-sm font-semibold font-sans border border-slate-700 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Boxes className="w-4 h-4" /> អធិការកិច្ចឃ្លាំងស្ដុក
          </button>
        </div>
      </div>

      {/* Grid statistics elements */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
        {/* Card 1: Employees */}
        <div 
          id="stat-card-employees"
          onClick={() => setActiveTab('employees')}
          className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl flex flex-col justify-between shadow-sm cursor-pointer hover:shadow-md hover:border-slate-200 dark:hover:border-slate-700 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-500 dark:text-slate-400 text-xs sm:text-[13px] font-semibold font-sans">
              បុគ្គលិកសរុប
            </span>
            <div className="p-2.5 bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-450 rounded-xl group-hover:scale-110 transition-transform">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 font-mono">
              {totalEmployees}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1 font-sans font-medium">នាក់ កំពុងចុះបញ្ជីការងារ</p>
          </div>
        </div>

        {/* Card 2: Attendance rate */}
        <div 
          id="stat-card-attendance"
          onClick={() => setActiveTab('attendance')}
          className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl flex flex-col justify-between shadow-sm cursor-pointer hover:shadow-md hover:border-slate-200 dark:hover:border-slate-700 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-500 dark:text-slate-400 text-xs sm:text-[13px] font-semibold font-sans">
              វត្តមានថ្ងៃនេះ
            </span>
            <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-450 rounded-xl group-hover:scale-110 transition-transform">
              <UserCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 font-mono">
              {attendanceRate}%
            </h3>
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 font-sans font-semibold flex items-center gap-1">
              មក {presentToday} នាក់ / អវត្តមាន {totalEmployees - presentToday} នាក់
            </p>
          </div>
        </div>

        {/* Card 3: Today's production progress */}
        <div 
          id="stat-card-production"
          onClick={() => setActiveTab('production')}
          className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl flex flex-col justify-between shadow-sm cursor-pointer hover:shadow-md hover:border-slate-200 dark:hover:border-slate-700 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-500 dark:text-slate-400 text-xs sm:text-[13px] font-semibold font-sans">
              ផលិតបានថ្ងៃនេះ
            </span>
            <div className="p-2.5 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-450 rounded-xl group-hover:scale-110 transition-transform">
              <Factory className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 font-mono">
              {totalProducedToday.toLocaleString()}
            </h3>
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
              <div 
                className="bg-purple-500 h-1.5 rounded-full" 
                style={{ width: `${Math.min(productionProgress, 100)}%` }}
              />
            </div>
            <p className="text-[10px] text-slate-400 mt-1.5 font-sans font-medium">សម្រេចបាន {productionProgress}% នៃគោលដៅ</p>
          </div>
        </div>

        {/* Card 4: Stock level */}
        <div 
          id="stat-card-stock"
          onClick={() => setActiveTab('stock')}
          className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl flex flex-col justify-between shadow-sm cursor-pointer hover:shadow-md hover:border-slate-200 dark:hover:border-slate-700 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-500 dark:text-slate-400 text-xs sm:text-[13px] font-semibold font-sans">
              ស្តុកទំនិញនៅសល់
            </span>
            <div className="p-2.5 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-450 rounded-xl group-hover:scale-110 transition-transform">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 font-mono">
              {totalStockQuantity.toLocaleString()}
            </h3>
            {lowStockCount > 0 ? (
              <p className="text-[11px] text-rose-500 mt-1 font-sans font-semibold flex items-center gap-1">
                <AlertTriangle className="w-3 h-3 text-rose-500 shrink-0" /> {lowStockCount} មុខជិតអស់ពីស្តុក
              </p>
            ) : (
              <p className="text-[11px] text-emerald-600 mt-1 font-sans font-medium">ស្តុកទាំងអស់មានសុវត្ថិភាព</p>
            )}
          </div>
        </div>

        {/* Card 5: Running Machines */}
        <div 
          id="stat-card-machines"
          onClick={() => setActiveTab('machines')}
          className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl flex flex-col justify-between shadow-sm cursor-pointer hover:shadow-md hover:border-slate-200 dark:hover:border-slate-700 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-500 dark:text-slate-400 text-xs sm:text-[13px] font-semibold font-sans">
              ម៉ាស៊ីនដំណើរការ
            </span>
            <div className="p-2.5 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-450 rounded-xl group-hover:scale-110 transition-transform">
              <Cpu className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 font-mono">
              {runningMachines}/{machines.length}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1 font-sans font-medium">ប្រដាប់ប្រដា {machineEfficiency}% ទំនេរឬខូច</p>
          </div>
        </div>

        {/* Card 6: Orders */}
        <div 
          id="stat-card-orders"
          onClick={() => setActiveTab('orders')}
          className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl flex flex-col justify-between shadow-sm cursor-pointer hover:shadow-md hover:border-slate-200 dark:hover:border-slate-700 transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-500 dark:text-slate-400 text-xs sm:text-[13px] font-semibold font-sans">
              ការកម្ម៉ង់រង់ចាំ
            </span>
            <div className="p-2.5 bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-450 rounded-xl group-hover:scale-110 transition-transform">
              <ShoppingCart className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 font-mono">
              {pendingOrders}
            </h3>
            <p className="text-[11px] text-slate-400 mt-1 font-sans font-medium">ការបញ្ជាទិញសម្ភារៈ</p>
          </div>
        </div>
      </div>

      {/* Dual Column Layout: Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Daily Production Target vs Actual chart (BarChart) */}
        <div id="chart-daily-production" className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 sm:p-6 rounded-3xl shadow-sm transition-colors">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base sm:text-lg font-sans">
                ស្ថិតិផលិតកម្មប្រចាំសប្តាហ៍
              </h3>
              <p className="text-xs text-slate-400 font-sans mt-0.5">ប្រៀបធៀបរវាងគោលដៅផែនការ និងការផលិតជាក់ស្តែង (ដប/ប្រអប់)</p>
            </div>
            <span className="bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-450 font-sans text-xs px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> ជារៀងរាល់ថ្ងៃ
            </span>
          </div>
          <div className="h-80 w-full font-sans text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productionDailyStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-800" />
                <XAxis dataKey="name" stroke="#94A3B8" tickLine={false} />
                <YAxis stroke="#94A3B8" tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1E293B', 
                    borderRadius: '12px', 
                    border: 'none', 
                    color: '#F8FAFC',
                    fontFamily: 'Kantumruy Pro, sans-serif'
                  }} 
                />
                <Legend />
                <Bar dataKey="គោលដៅ" name="គោលដៅផែនការ" fill="#94A3B8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="ផលិតបាន" name="ផលិតជាក់ស្តែង" fill="#10B981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="កាកសំណល់" name="កាកសំណល់/ខូច" fill="#F43F5E" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Financial overview (AreaChart) */}
        <div id="chart-monthly-production" className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 sm:p-6 rounded-3xl shadow-sm transition-colors">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base sm:text-lg font-sans">
                របាយការណ៍ហិរញ្ញវត្ថុ និងថ្លៃដើម
              </h3>
              <p className="text-xs text-slate-400 font-sans mt-0.5">ប្រៀបធៀបប្រាក់ចំណូលលក់ផលិតផល និងថ្លៃដើមទិញវត្ថុធាតុដើម</p>
            </div>
            <span className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-450 font-sans text-xs px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1">
              <ArrowUpRight className="w-3.5 h-3.5" /> ៦ខែចុងក្រោយ
            </span>
          </div>
          <div className="h-80 w-full font-sans text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={productionMonthlyStats} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-800" />
                <XAxis dataKey="month" stroke="#94A3B8" tickLine={false} />
                <YAxis stroke="#94A3B8" tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1E293B', 
                    borderRadius: '12px', 
                    border: 'none', 
                    color: '#F8FAFC',
                    fontFamily: 'Kantumruy Pro, sans-serif'
                  }} 
                />
                <Legend />
                <Area type="monotone" dataKey="ប្រាក់ចំណូល" name="ប្រាក់ចំណូលសរុប ($)" stroke="#10B981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
                <Area type="monotone" dataKey="ចំណាយវត្ថុធាតុ" name="ចំណាយវត្ថុធាតុដើម ($)" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#colorCost)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Complex layout widgets - Low stock list + Machine room */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Low Stock Alerts (Left 2 columns) */}
        <div id="low-stock-alert-panel" className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 sm:p-6 rounded-3xl shadow-sm lg:col-span-2 transition-all">
          <div className="flex items-center justify-between mb-4.5">
            <div>
              <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base font-sans">
                ការជូនដំណឹងស្តុកទាបបំផុត
              </h4>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">សម្ភារៈដែលខ្វះខាត និងត្រូវការការបញ្ជាទិញជាបន្ទាន់</p>
            </div>
            <button
              id="goto-stock-btn"
              onClick={() => setActiveTab('stock')}
              className="text-emerald-600 dark:text-emerald-400 hover:underline text-xs font-semibold font-sans flex items-center gap-1 cursor-pointer"
            >
              មើលឃ្លាំង
            </button>
          </div>
          
          <div className="space-y-3.5 max-h-76 overflow-y-auto pr-1">
            {stockItems.filter(item => item.quantity <= item.minAlertQuantity).length === 0 ? (
              <div className="py-12 text-center text-slate-400 dark:text-slate-500 font-sans text-xs flex flex-col items-center justify-center gap-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-550" />
                <span>គ្មានទំនិញជិតអស់ពីស្តុកទេ!</span>
              </div>
            ) : (
              stockItems
                .filter(item => item.quantity <= item.minAlertQuantity)
                .map(item => (
                  <div key={item.id} className="p-3.5 bg-rose-50/40 dark:bg-rose-950/15 border border-rose-100/70 dark:border-rose-900/40 rounded-2xl flex items-center justify-between">
                    <div>
                      <h5 className="font-semibold text-slate-800 dark:text-slate-100 text-xs font-sans">
                        {item.name}
                      </h5>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 font-sans mt-0.5">ទីតាំង: {item.location} • {item.type}</p>
                    </div>
                    <div className="text-right font-sans shrink-0">
                      <span className="text-rose-600 dark:text-rose-400 font-mono font-bold text-sm block">
                        {item.quantity} {item.unit}
                      </span>
                      <span className="text-[9.5px] text-slate-400">កម្រិតប្រកាសអាសន្ន: {item.minAlertQuantity}</span>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>

        {/* Machine Status Control board (Right 3 columns) */}
        <div id="machine-status-overview-panel" className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 sm:p-6 rounded-3xl shadow-sm lg:col-span-3 transition-all">
          <div className="flex items-center justify-between mb-4.5">
            <div>
              <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base font-sans">
                ស្ថានភាពម៉ាស៊ីនផលិតកម្ម និងឧបករណ៍
              </h4>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">ការតាមដានពេលវេលាជាក់ស្តែងនៃការដំណើរការគ្រប់ម៉ាស៊ីន</p>
            </div>
            <button
              id="goto-machines-btn"
              onClick={() => setActiveTab('machines')}
              className="text-emerald-600 dark:text-emerald-400 hover:underline text-xs font-semibold font-sans flex items-center gap-1 cursor-pointer"
            >
              គ្រប់គ្រងម៉ាស៊ីន
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {machines.slice(0, 4).map(m => (
              <div 
                key={m.id} 
                className="p-4 bg-slate-50/50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/80 rounded-2xl flex flex-col justify-between"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono block">{m.code}</span>
                    <h5 className="font-semibold text-slate-850 dark:text-slate-150 text-xs font-sans line-clamp-1 mt-0.5">
                      {m.name}
                    </h5>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold font-sans ${
                    m.status === 'ដំណើរការ' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400' :
                    m.status === 'កំពុងជួសជុល' ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-450' :
                    m.status === 'ខូច' ? 'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-450' :
                    'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-400'
                  }`}>
                    {m.status}
                  </span>
                </div>
                <div className="mt-3.5 flex items-center justify-between border-t border-slate-100/80 dark:border-slate-800 pt-2 text-[10.5px] text-slate-500 dark:text-slate-400 font-sans">
                  <span>អ្នកបញ្ជា: <strong className="text-slate-700 dark:text-slate-300 font-medium">{m.operator}</strong></span>
                  <span className="text-[9.5px]">ថែទាំបន្ទាប់: {m.nextMaintenance}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
