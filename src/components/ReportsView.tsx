/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileText, 
  Printer, 
  Download, 
  TrendingUp, 
  Users, 
  ClipboardCheck, 
  Factory, 
  Box, 
  DollarSign,
  ArrowUpRight,
  TrendingDown,
  Building2
} from 'lucide-react';
import { Employee, Attendance, ProductionPlan, StockItem, SupplyOrder } from '../types';

interface ReportsViewProps {
  employees: Employee[];
  attendance: Attendance[];
  productionPlans: ProductionPlan[];
  stockItems: StockItem[];
  orders: SupplyOrder[];
}

export default function ReportsView({
  employees,
  attendance,
  productionPlans,
  stockItems,
  orders
}: ReportsViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'បុគ្គលិក' | 'វត្តមាន' | 'ផលិតកម្ម' | 'ស្តុក' | 'ហិរញ្ញវត្ថុ'>('បុគ្គលិក');

  // Summary Metrics calculations
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(e => e.status === 'កំពុងធ្វើការ').length;
  const femaleEmployees = employees.filter(e => e.gender === 'ស្រី').length;
  const maleEmployees = employees.filter(e => e.gender === 'ប្រុស').length;

  const totalLogs = attendance.length;
  const presentToday = attendance.filter(a => a.status === 'វត្តមាន' || a.status === 'យឺត').length;
  const lateToday = attendance.filter(a => a.status === 'យឺត').length;
  const absentToday = attendance.filter(a => a.status === 'អវត្តមាន').length;

  // Production Totals
  const totalTargetQty = productionPlans.reduce((sum, item) => sum + item.targetQuantity, 0);
  const totalProducedQty = productionPlans.reduce((sum, item) => sum + item.producedQuantity, 0);
  const overallProdPercent = totalTargetQty > 0 ? Math.round((totalProducedQty / totalTargetQty) * 100) : 0;

  // Stock
  const rawMaterialsQty = stockItems.filter(i => i.type === 'សម្ភារៈដើម').reduce((sum, item) => sum + item.quantity, 0);
  const finishedProductsQty = stockItems.filter(i => i.type === 'ផលិតផលសម្រេច').reduce((sum, item) => sum + item.quantity, 0);

  // Financial Estimates (Assuming general values for mock demonstration)
  const totalExpensesSupplies = orders.reduce((sum, current) => sum + current.totalPrice, 0);
  // Estimate revenue from products: Finished Goods * standard values (e.g. $0.40 per bottle, $1.20 per box)
  let estimatedRevenue = 32000; // general basis
  const netEarnings = estimatedRevenue - totalExpensesSupplies;

  const [showPdfTip, setShowPdfTip] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleExportPDF = () => {
    setShowPdfTip(true);
    setTimeout(() => {
      window.print();
    }, 800);
  };

  const handleExportExcel = () => {
    let csvContent = "";
    
    if (activeSubTab === 'បុគ្គលិក') {
      csvContent = "អត្តលេខ,ឈ្មោះបុគ្គលិក,ភេទ,ផ្នែកការងារ,តួនាទី,ប្រាក់បៀវត្សរ៍,ស្ថានភាពការងារ\n";
      employees.forEach(e => {
        csvContent += `"${e.id}","${e.name}","${e.gender}","${e.department}","${e.position}","${e.salary}","${e.status}"\n`;
      });
    } else if (activeSubTab === 'វត្តមាន') {
      csvContent = "ឈ្មោះបុគ្គលិក,ផ្នែកការងារ,កាលបរិច្ឆេទ,ម៉ោងចូល - ម៉ោងចេញ,ស្ថានភាព\n";
      attendance.forEach(a => {
        const hours = a.clockIn ? `${a.clockIn} - ${a.clockOut || '--:--'}` : 'ផ្អាក / សូន្យ';
        csvContent += `"${a.employeeName}","${a.department}","${a.date}","${hours}","${a.status}"\n`;
      });
    } else if (activeSubTab === 'ផលិតកម្ម') {
      csvContent = "លេខកូដ,ឈ្មោះផលិតផល,គោលដៅផែនការ,ផលិតផលជាក់ស្តែង,វឌ្ឍនភាព,ស្ថានភាព\n";
      productionPlans.forEach(p => {
        const pct = p.targetQuantity > 0 ? Math.round((p.producedQuantity / p.targetQuantity)*100) : 0;
        csvContent += `"${p.id}","${p.productName}","${p.targetQuantity}","${p.producedQuantity}","${pct}%","${p.status}"\n`;
      });
    } else if (activeSubTab === 'ស្តុក') {
      csvContent = "កូដឃ្លាំង,ឈ្មោះទំនិញ/សម្ភារៈ,ប្រភេទស្តុក,បរិមាណនៅសល់,ឯកតា,ទីតាំងឃ្លាំង\n";
      stockItems.forEach(item => {
        csvContent += `"${item.id}","${item.name}","${item.type}","${item.quantity}","${item.unit}","${item.location}"\n`;
      });
    } else if (activeSubTab === 'ហិរញ្ញវត្ថុ') {
      csvContent = "លេខកិច្ចការបញ្ជារ,ឈ្មោះសម្ភារៈ,តម្លៃឯកតា,បរិមាណកុម្ម៉ង់,ចំណាយសរុប,កាលបរិច្ឆេទ,ស្ថានភាព\n";
      orders.forEach(o => {
        csvContent += `"${o.id}","${o.itemName}","$${o.unitPrice}","${o.quantity}","$${o.totalPrice}","${o.orderDate}","${o.status}"\n`;
      });
    }

    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute("download", `របាយការណ៍_${activeSubTab}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 font-sans tracking-wide print:hidden">
            មជ្ឈមណ្ឌលរបាយការណ៍ និងស្ថិតិលម្អិត
          </h2>
          <h2 className="hidden print:block text-2xl font-bold text-slate-950 font-sans tracking-wide">
            សេចក្តីរាយការណ៍៖ របាយការណ៍{activeSubTab}សហគ្រាស
          </h2>
          <p className="text-xs text-slate-500 font-sans mt-0.5 print:hidden border-b-0">
            ពិនិត្យមើលសេចក្តីសង្ខេប សូចនាករគន្លឹះ និងបោះពុម្ពឯកសាររបាយការណ៍ផ្លូវការគ្រប់ផ្នែកការងារ
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 self-start print:hidden">
          <button
            id="export-excel-btn"
            onClick={handleExportExcel}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-505 text-white font-semibold font-sans rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-emerald-600/15 hover:shadow-lg transition cursor-pointer"
          >
            <Download className="w-4 h-4" /> ទាញយកជា Excel
          </button>
          <button
            id="export-pdf-btn"
            onClick={handleExportPDF}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-505 text-white font-semibold font-sans rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/15 hover:shadow-lg transition cursor-pointer"
          >
            <FileText className="w-4 h-4" /> ទាញយកជា PDF
          </button>
          <button
            id="print-report-btn"
            onClick={handlePrint}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold font-sans rounded-xl text-xs flex items-center gap-1.5 border border-slate-700 transition cursor-pointer shadow-md"
          >
            <Printer className="w-4 h-4" /> បោះពុម្ពរបាយការណ៍
          </button>
        </div>
      </div>

      {/* PDF Help Tip Card */}
      {showPdfTip && (
        <div id="pdf-tip-indicator" className="p-4 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/60 rounded-2xl flex items-start gap-3 text-indigo-900 dark:text-indigo-300 animate-in fade-in slide-in-from-top-3 duration-250 print:hidden relative">
          <div className="text-xs font-sans">
            <h4 className="font-bold text-indigo-950 dark:text-indigo-200">ព័ត៌មានជំនួយ៖ កំពុងរៀបចំប្រព័ន្ធ PDF</h4>
            <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-400">
              ប្រព័ន្ធកំពុងបើកផ្ទាំងរបស់កម្មវិធីរុករក។ សូមជ្រើសរើសគោលដៅ <strong className="text-indigo-950 dark:text-indigo-200">"រក្សាទុកជា PDF" (Save as PDF)</strong> ដើម្បីទាញយកឯកសាររបាយការណ៍ផ្លូវការ។
            </p>
          </div>
          <button 
            onClick={() => setShowPdfTip(false)} 
            className="absolute top-2 right-3 text-indigo-400 hover:text-indigo-600 font-bold p-1 cursor-pointer text-sm"
          >
            &times;
          </button>
        </div>
      )}

      {/* Report Categories tabs selector */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-1.5 rounded-2xl shadow-sm flex flex-wrap gap-2">
        {([
          { id: 'បុគ្គលិក', label: 'របាយការណ៍បុគ្គលិក', icon: Users },
          { id: 'វត្តមាន', label: 'របាយការណ៍វត្តមាន', icon: ClipboardCheck },
          { id: 'ផលិតកម្ម', label: 'របាយការណ៍ផលិតកម្ម', icon: Factory },
          { id: 'ស្តុក', label: 'របាយការណ៍ស្តុកទំនិញ', icon: Box },
          { id: 'ហិរញ្ញវត្ថុ', label: 'របាយការណ៍ប្រាក់ចំណូល', icon: DollarSign }
        ] as const).map((subtab) => {
          const SubIcon = subtab.icon;
          const isActive = activeSubTab === subtab.id;
          return (
            <button
              key={subtab.id}
              id={`report-subtab-btn-${subtab.id}`}
              onClick={() => setActiveSubTab(subtab.id)}
              className={`flex-1 min-w-32 px-4 py-3 rounded-xl text-xs font-semibold font-sans transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isActive 
                  ? 'bg-emerald-650 text-white shadow' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <SubIcon className="w-4 h-4" />
              <span>{subtab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Print Wrapper Container */}
      <div id="print-area" className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-6 sm:p-8 shadow-sm print:p-0 print:border-none print:shadow-none space-y-6">
        
        {/* Printable Official Header branding */}
        <div className="hidden print:flex items-center justify-between pb-4 border-b-2 border-slate-900 mb-6 font-sans">
          <div className="flex items-center gap-3">
            <Building2 className="w-8 h-8 text-slate-850" />
            <div>
              <h1 className="font-extrabold text-xl tracking-tight text-slate-900">សហគ្រាស តេជោ រោងចក្រ រួមគ្រុប</h1>
              <p className="text-[11px] text-slate-500 font-sans">រាជធានីភ្នំពេញ • ទូរស័ព្ទ៖ 012 345 678</p>
            </div>
          </div>
          <div className="text-right text-[11px] text-slate-550 space-y-0.5">
            <strong>របាយការណ៍ផ្លូវការសហគ្រាស</strong>
            <p>ថ្ងៃកាត់របាយការណ៍៖ {new Date().toISOString().split('T')[0]}</p>
          </div>
        </div>

        {/* Tab content 1: HR Employees Report */}
        {activeSubTab === 'បុគ្គលិក' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-slate-850 dark:text-slate-150 text-base font-sans">សេចក្តីសង្ខេបលម្អិត ធនធានមនុស្សសហគ្រាស</h3>
                <p className="text-xs text-slate-400 mt-0.5">ទិន្នន័យស្ថិតិបុគ្គលិកគ្រប់គ្រងទោល ភេទ និងស្ថានភាពបំពេញការងារ</p>
              </div>
            </div>

            {/* HR Grid Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block font-sans">កម្លាំងពលកម្មសរុប</span>
                <strong className="text-xl font-bold text-slate-850 dark:text-slate-100 font-mono mt-1 block">{totalEmployees} នាក់</strong>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block font-sans">បុគ្គលិកកំពុងសកម្ម</span>
                <strong className="text-xl font-bold text-emerald-650 dark:text-emerald-450 font-mono mt-1 block">{activeEmployees} នាក់</strong>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block font-sans">បុគ្គលិកភេទស្រី</span>
                <strong className="text-xl font-bold text-slate-850 dark:text-slate-100 font-mono mt-1 block">{femaleEmployees} នាក់ ({totalEmployees > 0 ? Math.round((femaleEmployees/totalEmployees)*100) : 0}%)</strong>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block font-sans">បុគ្គលិកភេទប្រុស</span>
                <strong className="text-xl font-bold text-slate-850 dark:text-slate-100 font-mono mt-1 block">{maleEmployees} នាក់ ({totalEmployees > 0 ? Math.round((maleEmployees/totalEmployees)*100) : 0}%)</strong>
              </div>
            </div>

            {/* List Employees */}
            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-850 text-slate-705 font-bold border-b border-slate-200">
                    <th className="px-4 py-3">អត្តលេខ</th>
                    <th className="px-4 py-3">ឈ្មោះបុគ្គលិក</th>
                    <th className="px-4 py-3">ភេទ</th>
                    <th className="px-4 py-3">ផ្នែកការងារ</th>
                    <th className="px-4 py-3">តួនាទី</th>
                    <th className="px-4 py-3">ប្រាក់បៀវត្សរ៍</th>
                    <th className="px-4 py-3">ស្ថានភាពការងារ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150">
                  {employees.map(e => (
                    <tr key={e.id} className="text-slate-700 dark:text-slate-350">
                      <td className="px-4 py-3 font-mono">{e.id}</td>
                      <td className="px-4 py-3 font-semibold">{e.name}</td>
                      <td className="px-4 py-3">{e.gender}</td>
                      <td className="px-4 py-3">{e.department}</td>
                      <td className="px-4 py-3">{e.position}</td>
                      <td className="px-4 py-3 font-mono font-bold text-emerald-650">${e.salary}</td>
                      <td className="px-4 py-3">{e.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab content 2: Attendance Report */}
        {activeSubTab === 'វត្តមាន' && (
          <div className="space-y-6">
            <div>
              <h3 className="font-extrabold text-slate-850 dark:text-slate-150 text-base font-sans">សេចក្តីសង្ខេប វត្តមានការងារថ្ងៃនេះ</h3>
              <p className="text-xs text-slate-400 mt-0.5">ការតាមដានការអវត្តមាន និងការយឺតយ៉ាវរបស់បុគ្គលិកសរុបប្រចាំថ្ងៃ</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block font-sans">កំណត់បញ្ជីបានសរុប</span>
                <strong className="text-xl font-bold text-slate-850 dark:text-slate-100 font-mono block mt-1">{totalLogs} នាក់</strong>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block font-sans">វត្តមាន និងយឺត</span>
                <strong className="text-xl font-bold text-emerald-650 dark:text-emerald-450 font-mono block mt-1">{presentToday} នាក់</strong>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block font-sans">មកយឺតយ៉ាវ</span>
                <strong className="text-xl font-bold text-amber-605 font-mono block mt-1">{lateToday} នាក់</strong>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block font-sans">អវត្តមានអត់ច្បាប់</span>
                <strong className="text-xl font-bold text-rose-600 font-mono block mt-1">{absentToday} នាក់</strong>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-850 text-slate-705 font-bold border-b border-slate-200">
                    <th className="px-4 py-3">ឈ្មោះបុគ្គលិក</th>
                    <th className="px-4 py-3">ផ្នែកការងារ</th>
                    <th className="px-4 py-3">កាលបរិច្ឆេទ</th>
                    <th className="px-4 py-3 text-center">ម៉ោងចូល - ម៉ោងចេញ</th>
                    <th className="px-4 py-3 text-center">ស្ថានភាព</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150">
                  {attendance.map(a => (
                    <tr key={a.id} className="text-slate-700 dark:text-slate-350">
                      <td className="px-4 py-3 font-semibold">{a.employeeName}</td>
                      <td className="px-4 py-3">{a.department}</td>
                      <td className="px-4 py-3 font-mono text-slate-500">{a.date}</td>
                      <td className="px-4 py-3 text-center font-mono">
                        {a.clockIn ? `${a.clockIn} - ${a.clockOut || '--:--'}` : 'ផ្អាក / សូន្យ'}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                          a.status === 'វត្តមាន' ? 'bg-emerald-100 text-emerald-800' :
                          a.status === 'យឺត' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {a.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab content 3: Production Report */}
        {activeSubTab === 'ផលិតកម្ម' && (
          <div className="space-y-6">
            <div>
              <h3 className="font-extrabold text-slate-850 dark:text-slate-150 text-base font-sans">សេចក្តីសង្ខេប ផែនការ និងទិន្នផលផលិតកម្ម</h3>
              <p className="text-xs text-slate-400 mt-0.5">ការតាមដានរាយការណ៍អំពីទិន្នផលសរុបធៀបជាមួយផែនការគ្រោងទុក</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block font-sans">គោលដៅសរុប (គ្រោងទុក)</span>
                <strong className="text-xl font-bold text-slate-850 dark:text-slate-100 font-mono block mt-1">{totalTargetQty.toLocaleString()} គ្រឿង</strong>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block font-sans">ផលិតផលសម្រេចជាក់ស្តែង</span>
                <strong className="text-xl font-bold text-emerald-650 dark:text-emerald-450 font-mono block mt-1">{totalProducedQty.toLocaleString()} គ្រឿង ({overallProdPercent}%)</strong>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block font-sans">អត្រាសម្រេចគោលដៅមធ្យម</span>
                <strong className="text-xl font-bold text-indigo-600 font-mono block mt-1">{overallProdPercent}%</strong>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-850 text-slate-705 font-bold border-b border-slate-200">
                    <th className="px-4 py-3">លេខកូដ</th>
                    <th className="px-4 py-3">ឈ្មោះផលិតផល</th>
                    <th className="px-4 py-3 text-right">គោលដៅផែនការ</th>
                    <th className="px-4 py-3 text-right">ផលិតផលជាក់ស្តែង</th>
                    <th className="px-4 py-3 text-center">វឌ្ឍនភាព</th>
                    <th className="px-4 py-3 text-center">ស្ថានភាព</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150">
                  {productionPlans.map(p => {
                    const pct = p.targetQuantity > 0 ? Math.round((p.producedQuantity / p.targetQuantity)*100) : 0;
                    return (
                      <tr key={p.id} className="text-slate-700 dark:text-slate-350">
                        <td className="px-4 py-3 font-mono">{p.id}</td>
                        <td className="px-4 py-3 font-semibold">{p.productName}</td>
                        <td className="px-4 py-3 text-right font-mono">{p.targetQuantity.toLocaleString()}</td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-emerald-600">{p.producedQuantity.toLocaleString()}</td>
                        <td className="px-4 py-3 text-center font-semibold text-emerald-650">{pct}%</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                            p.status === 'បានបញ្ចប់' ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-105 bg-indigo-50 text-indigo-805'
                          }`}>
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab content 4: Stock Report */}
        {activeSubTab === 'ស្តុក' && (
          <div className="space-y-6">
            <div>
              <h3 className="font-extrabold text-slate-850 dark:text-slate-150 text-base font-sans">សេចក្តីសង្ខេប សន្និធិនិងសម្ភារៈក្នុងឃ្លាំង</h3>
              <p className="text-xs text-slate-400 mt-0.5">ការតាមដានបរិមាណវត្ថុធាតុដើម និងតុល្យភាពផលិតផលសម្រេចក្នុងស្តុក</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block font-sans">វត្ថុធាតុដើមសរុប (គីឡូក្រាម)</span>
                <strong className="text-xl font-bold text-indigo-650 dark:text-indigo-400 font-mono block mt-1">{rawMaterialsQty.toLocaleString()} គីឡូក្រាម</strong>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block font-sans">ផលិតផលសម្រេចសរុប (គ្រឿង/ដប)</span>
                <strong className="text-xl font-bold text-emerald-650 dark:text-emerald-450 font-mono block mt-1">{finishedProductsQty.toLocaleString()} គ្រឿង/ដប</strong>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-850 text-slate-705 font-bold border-b border-slate-200">
                    <th className="px-4 py-3">កូដឃ្លាំង</th>
                    <th className="px-4 py-3">ឈ្មោះទំនិញ/សម្ភារៈ</th>
                    <th className="px-4 py-3">ប្រភេទស្តុក</th>
                    <th className="px-4 py-3 text-right">បរិមាណនៅសល់</th>
                    <th className="px-4 py-3">ទីតាំងឃ្លាំង</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150">
                  {stockItems.map(item => (
                    <tr key={item.id} className="text-slate-700 dark:text-slate-350">
                      <td className="px-4 py-3 font-mono">{item.id}</td>
                      <td className="px-4 py-3 font-semibold">{item.name}</td>
                      <td className="px-4 py-3">{item.type}</td>
                      <td className="px-4 py-3 text-right font-mono font-bold">{item.quantity.toLocaleString()} {item.unit}</td>
                      <td className="px-4 py-3">{item.location}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab content 5: Financial Earnings / Expenses Report */}
        {activeSubTab === 'ហិរញ្ញវត្ថុ' && (
          <div className="space-y-6">
            <div>
              <h3 className="font-extrabold text-slate-850 dark:text-slate-150 text-base font-sans">សេចក្តីសង្ខេប របាយការណ៍ហិរញ្ញវត្ថុប៉ាន់ស្មាន</h3>
              <p className="text-xs text-slate-400 mt-0.5">ការវាយតម្លៃអត្រាចំណូលពីផលិតកម្ម និងចំណាយទិញវត្ថុធាតុដើម</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400 rounded-2xl border border-emerald-100 dark:border-emerald-900/40">
                <span className="text-[11px] block font-sans">ប្រាក់ចំណូលលក់ផលិតផល (ប៉ាន់ស្មាន)</span>
                <strong className="text-xl font-bold font-mono block mt-1 flex items-center gap-0.5"><ArrowUpRight className="w-5 h-5 text-emerald-600 block shrink-0" /> ${estimatedRevenue.toLocaleString()}</strong>
              </div>
              <div className="p-4 bg-rose-50 dark:bg-rose-950/20 text-rose-800 dark:text-rose-400 rounded-2xl border border-rose-100 dark:border-rose-900/40">
                <span className="text-[11px] block font-sans">ការចំណាយទិញវត្ថុធាតុដើម (ជាក់ស្តែង)</span>
                <strong className="text-xl font-bold font-mono block mt-1 flex items-center gap-0.5"><TrendingDown className="w-5 h-5 text-rose-600 block shrink-0" /> ${totalExpensesSupplies.toLocaleString()}</strong>
              </div>
              <div className="p-4 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-850 dark:text-indigo-400 rounded-2xl border border-indigo-100 dark:border-indigo-900/40">
                <span className="text-[11px] block font-sans">ប្រាក់ចំណេញប៉ាន់ស្មានដុល</span>
                <strong className="text-xl font-bold font-mono block mt-1">${netEarnings.toLocaleString()}</strong>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-850 text-slate-705 font-bold border-b border-slate-200">
                    <th className="px-4 py-3">លេខកិច្ចការបញ្ជារ</th>
                    <th className="px-4 py-3">ឈ្មោះសម្ភារៈ</th>
                    <th className="px-4 py-3 text-right">តម្លៃឯកតា</th>
                    <th className="px-4 py-3 text-right">បរិមាណកុម្ម៉ង់</th>
                    <th className="px-4 py-3 text-right">ចំណាយសរុប</th>
                    <th className="px-4 py-3">កាលបរិច្ឆេទ</th>
                    <th className="px-4 py-3 text-center">ស្ថានភាព</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150">
                  {orders.map(o => (
                    <tr key={o.id} className="text-slate-700 dark:text-slate-350">
                      <td className="px-4 py-3 font-mono">{o.id}</td>
                      <td className="px-4 py-3 font-semibold">{o.itemName}</td>
                      <td className="px-4 py-3 text-right font-mono">${o.unitPrice}</td>
                      <td className="px-4 py-3 text-right font-mono">{o.quantity.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right font-mono font-bold text-rose-600">${o.totalPrice.toLocaleString()}</td>
                      <td className="px-4 py-3 text-slate-500 font-mono">{o.orderDate}</td>
                      <td className="px-4 py-3 text-center">
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-850 rounded text-[10px] font-sans">
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Printable Footer signature block */}
        <div className="hidden print:flex justify-between pt-16 font-sans text-xs">
          <div className="text-center w-48 border-t border-slate-400 pt-2 text-slate-600">
            <p>រៀបចំដោយអ្នកគ្រប់គ្រង</p>
            <strong className="mt-8 block text-slate-800">សុខ ជា</strong>
          </div>
          <div className="text-center w-48 border-t border-slate-400 pt-2 text-slate-600">
            <p>ពិនិត្យ និងយល់ព្រម</p>
            <strong className="mt-8 block text-slate-300">_________________</strong>
          </div>
        </div>

      </div>
    </div>
  );
}
