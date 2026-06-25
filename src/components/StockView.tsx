/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Box, 
  Package, 
  ArrowDownLeft, 
  ArrowUpRight, 
  AlertTriangle, 
  Plus, 
  Layers, 
  Search, 
  History, 
  Users,
  CheckCircle2,
  Boxes,
  X,
  Pencil,
  Trash2
} from 'lucide-react';
import { StockItem, StockTransaction, Employee } from '../types';

interface StockViewProps {
  stockItems: StockItem[];
  setStockItems: React.Dispatch<React.SetStateAction<StockItem[]>>;
  transactions: StockTransaction[];
  setTransactions: React.Dispatch<React.SetStateAction<StockTransaction[]>>;
  employees: Employee[];
}

export default function StockView({ 
  stockItems, 
  setStockItems, 
  transactions, 
  setTransactions, 
  employees 
}: StockViewProps) {
  const [filterType, setFilterType] = useState<'ទាំងអស់' | 'សម្ភារៈដើម' | 'ផលិតផលសម្រេច' | 'ជិតអស់'>('ទាំងអស់');
  const [searchQuery, setSearchQuery] = useState('');

  // Stock Transaction Inputs (Existing logs)
  const [showTxnForm, setShowTxnForm] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState('');
  const [txnType, setTxnType] = useState<'ចូលស្តុក' | 'ចេញស្តុក'>('ចូលស្តុក');
  const [changeQty, setChangeQty] = useState(10);
  const [operator, setOperator] = useState('');
  const [description, setDescription] = useState('');

  // CRUD Item states
  const [showItemForm, setShowItemForm] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editItemId, setEditItemId] = useState<string | null>(null);
  
  // Custom Form fields for adding or editing a stock item
  const [formName, setFormName] = useState('');
  const [formType, setFormType] = useState<'សម្ភារៈដើម' | 'ផលិតផលសម្រេច'>('សម្ភារៈដើម');
  const [formQty, setFormQty] = useState(100);
  const [formUnit, setFormUnit] = useState('គីឡូក្រាម');
  const [formMinAlert, setFormMinAlert] = useState(50);
  const [formLocation, setFormLocation] = useState('');

  // Handle Adjustment transaction submission
  const handleSubmitTxn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItemId || !operator || !description.trim()) {
      alert('សូមបំពេញព័ត៌មានដែលចាំបាច់ទាំងអស់!');
      return;
    }

    const item = stockItems.find(i => i.id === selectedItemId);
    if (!item) return;

    const quantityMultiplier = txnType === 'ចូលស្តុក' ? 1 : -1;
    const finalChange = Number(changeQty);
    const newQty = item.quantity + (finalChange * quantityMultiplier);

    if (newQty < 0) {
      alert('ចំនួនចេញស្តុកមិនអាចច្រើនជាងចំនួនដែលកំពុងមានក្នុងឃ្លាំងទេ!');
      return;
    }

    // Update stock item quantity
    const updatedDateString = new Date().toISOString().replace('T', ' ').substring(0, 16);
    setStockItems(prev => prev.map(si => si.id === selectedItemId ? {
      ...si,
      quantity: newQty,
      lastUpdated: updatedDateString
    } : si));

    // Create stock transaction record
    const newTxn: StockTransaction = {
      id: `TXN-0${transactions.length + 1}`.replace('00', '0'),
      itemId: selectedItemId,
      itemName: item.name,
      type: txnType,
      quantity: finalChange,
      date: updatedDateString,
      operator,
      description: description.trim()
    };

    setTransactions(prev => [newTxn, ...prev]);
    setShowTxnForm(false);

    // Reset Form
    setSelectedItemId('');
    setTxnType('ចូលស្តុក');
    setChangeQty(10);
    setOperator('');
    setDescription('');
  };

  // Open modal for creating a new stock item
  const handleOpenAddForm = () => {
    setIsEditMode(false);
    setEditItemId(null);
    setFormName('');
    setFormType('សម្ភារៈដើម');
    setFormQty(100);
    setFormUnit('គីឡូក្រាម');
    setFormMinAlert(50);
    setFormLocation('ឃ្លាំងភ្នំពេញ A');
    setShowItemForm(true);
  };

  // Open modal for editing existing item
  const handleOpenEditForm = (item: StockItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditMode(true);
    setEditItemId(item.id);
    setFormName(item.name);
    setFormType(item.type);
    setFormQty(item.quantity);
    setFormUnit(item.unit);
    setFormMinAlert(item.minAlertQuantity);
    setFormLocation(item.location);
    setShowItemForm(true);
  };

  // Handle Save (Add / Update) Stock Item
  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formUnit.trim() || !formLocation.trim() || formQty < 0 || formMinAlert < 0) {
      alert('សូមបំពេញព័ត៌មានដែលចាំបាច់ទាំងអស់!');
      return;
    }

    const updatedDateString = new Date().toISOString().replace('T', ' ').substring(0, 16);

    if (isEditMode && editItemId) {
      // Editing Mode
      setStockItems(prev => prev.map(si => si.id === editItemId ? {
        ...si,
        name: formName.trim(),
        type: formType,
        quantity: Number(formQty),
        unit: formUnit.trim(),
        minAlertQuantity: Number(formMinAlert),
        location: formLocation.trim(),
        lastUpdated: updatedDateString
      } : si));
    } else {
      // Creating Mode
      const newId = `STK-${(stockItems.length + 1).toString().padStart(3, '0')}`;
      const newItem: StockItem = {
        id: newId,
        name: formName.trim(),
        type: formType,
        quantity: Number(formQty),
        unit: formUnit.trim(),
        minAlertQuantity: Number(formMinAlert),
        location: formLocation.trim(),
        lastUpdated: updatedDateString
      };

      setStockItems(prev => [...prev, newItem]);
    }

    setShowItemForm(false);
  };

  // Delete Stock Item
  const handleDeleteItem = (id: string, name: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`តើអ្នកពិតជាចង់លុបមុខទំនិញ "${name}" នេះចេញពីប្រព័ន្ធមែនទេ?`)) {
      setStockItems(prev => prev.filter(item => item.id !== id));
    }
  };

  // Filter list results
  const filteredStock = stockItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    if (filterType === 'ទាំងអស់') return true;
    if (filterType === 'សម្ភារៈដើម') return item.type === 'សម្ភារៈដើម';
    if (filterType === 'ផលិតផលសម្រេច') return item.type === 'ផលិតផលសម្រេច';
    if (filterType === 'ជិតអស់') return item.quantity <= item.minAlertQuantity;

    return true;
  });

  const lowStockAlertCount = stockItems.filter(i => i.quantity <= i.minAlertQuantity).length;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 font-sans tracking-wide">
            ការគ្រប់គ្រងឃ្លាំង និងស្តុកសម្ភារៈ (Inventory Management)
          </h2>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            តាមដានវត្ថុធាតុដើម ផលិតផលសម្រេច កត់ត្រាការចេញ-ចូលឃ្លាំង និងរាយការណ៍ស្តុកដែលជិតអស់
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <button
            id="add-stock-item-btn"
            onClick={handleOpenAddForm}
            className="px-4 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs sm:text-sm font-semibold font-sans shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> បន្ថែមសម្ភារៈថ្មី
          </button>
          <button
            id="stock-txn-btn"
            onClick={() => setShowTxnForm(true)}
            className="px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs sm:text-sm font-semibold font-sans shadow-lg shadow-emerald-600/35 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Boxes className="w-4 h-4" /> លិខិតបញ្ចេញ-បញ្ចូលស្តុក
          </button>
        </div>
      </div>

      {/* Filter Tabs & Quick Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {/* Left Toggles (Filter selection) */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-1.5 rounded-2xl shadow-sm flex flex-wrap items-center gap-2">
          {(['ទាំងអស់', 'សម្ភារៈដើម', 'ផលិតផលសម្រេច', 'ជិតអស់'] as const).map((tab) => {
            const isActive = filterType === tab;
            return (
              <button
                key={tab}
                id={`stock-filter-btn-${tab}`}
                onClick={() => setFilterType(tab)}
                className={`flex-1 min-w-28 px-4 py-2.5 rounded-xl text-xs font-semibold font-sans transition-all cursor-pointer text-center ${
                  isActive 
                    ? 'bg-emerald-650 text-white shadow' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {tab === 'ជិតអស់' ? `ជិតអស់ពីស្តុក (${lowStockAlertCount})` : tab}
              </button>
            );
          })}
        </div>

        {/* Low Stock Warning Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4 rounded-2xl shadow-sm flex items-center gap-3">
          <div className={`p-2.5 rounded-xl ${lowStockAlertCount > 0 ? 'bg-orange-50 text-orange-600 dark:bg-orange-950/20' : 'bg-emerald-50 text-emerald-600'}`}>
            {lowStockAlertCount > 0 ? <AlertTriangle className="w-4.5 h-4.5" /> : <CheckCircle2 className="w-4.5 h-4.5" />}
          </div>
          <div>
            <span className="text-[10px] text-slate-500 font-sans block">ពិនិត្យអាសន្នស្តុក</span>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-100 font-sans">
              {lowStockAlertCount > 0 ? `${lowStockAlertCount} មុខត្រូវការទិញ` : 'ស្តុកទាំងអស់មានសុវត្ថិភាព'}
            </span>
          </div>
        </div>
      </div>

      {/* Prominent Warning Banner for Low Stock */}
      {lowStockAlertCount > 0 && (
        <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/60 rounded-2xl flex items-start gap-3 text-amber-900 dark:text-amber-300">
          <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
          <div className="text-xs font-sans">
            <h4 className="font-bold text-amber-850 dark:text-amber-200">ប្រកាសអាសន្ន៖ មានមុខទំនិញជិតអស់ពីស្តុក!</h4>
            <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-400">
              មានសម្ភារៈចំនួន <strong className="text-amber-800 dark:text-amber-300">{lowStockAlertCount} មុខ</strong> បានធ្លាក់ចុះដល់កម្រិតប្រកាសអាសន្នទាប។ សូមពិនិត្យបញ្ជី និងធ្វើការទិញចូលបន្ថែម ឬទាក់ទងអ្នកផ្គត់ផ្គង់ ដើម្បីកុំឱ្យរាំងស្ទះដល់ដំណើរការផលិតកម្ម។
            </p>
          </div>
        </div>
      )}

      {/* Stock Inventory List Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Inventory Item Box (Col-span-2) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl shadow-sm overflow-hidden xl:col-span-2">
          <div className="p-4 border-b border-slate-100 dark:border-slate-850 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm font-sans flex items-center gap-1.5">
              <Package className="w-4.5 h-4.5 text-emerald-555" /> បញ្ជីទំនិញរួមក្នុងឃ្លាំង ({filteredStock.length})
            </h3>
            <div className="relative w-full sm:w-56 text-xs">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Search className="w-3.5 h-3.5" />
              </span>
              <input
                id="stock-search"
                type="text"
                placeholder="ស្វែងរកក្នុងស្តុក..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-850 text-slate-500 dark:text-slate-400 text-[11px] font-bold font-sans border-b border-slate-100 dark:border-slate-850">
                  <th className="px-5 py-3">លេខកូដ</th>
                  <th className="px-5 py-3">ឈ្មោះសម្ភារៈ</th>
                  <th className="px-5 py-3">ប្រភេទស្តុក</th>
                  <th className="px-5 py-3 text-right">ចំនួននៅសល់</th>
                  <th className="px-5 py-3 text-center">ឯកតា</th>
                  <th className="px-5 py-3 text-center">ស្ថានភាព</th>
                  <th className="px-5 py-3">ទីតាំងឃ្លាំង</th>
                  <th className="px-5 py-3 text-center">សកម្មភាព</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-850 text-xs text-slate-700 dark:text-slate-300">
                {filteredStock.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-5 py-12 text-center text-slate-400 dark:text-slate-500 font-sans">
                      មិនមានសម្ភារៈឬទំនិញត្រូវគ្នាទេ
                    </td>
                  </tr>
                ) : (
                  filteredStock.map((item) => {
                    const isLow = item.quantity <= item.minAlertQuantity;
                    const isOut = item.quantity === 0;

                    // Compute dynamic columns Khmer status
                    let statusText = 'មានគ្រប់គ្រាន់';
                    let statusStyle = 'bg-emerald-100 text-emerald-855 dark:bg-emerald-950/40 dark:text-emerald-400';
                    
                    if (isOut) {
                      statusText = 'អស់ពីស្តុក';
                      statusStyle = 'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-450';
                    } else if (isLow) {
                      statusText = 'ជិតអស់';
                      statusStyle = 'bg-amber-100 text-amber-805 dark:bg-amber-950/40 dark:text-amber-400';
                    }

                    return (
                      <tr key={item.id} className="hover:bg-slate-50/50">
                        <td className="px-5 py-3.5 font-mono text-slate-450">{item.id}</td>
                        <td className="px-5 py-3.5">
                          <div>
                            <span className="font-semibold text-slate-900 dark:text-slate-100 font-sans block">{item.name}</span>
                            {isLow && !isOut && (
                              <span className="text-[9.5px] text-amber-600 font-semibold font-sans flex items-center gap-0.5 mt-0.5">
                                <AlertTriangle className="w-2.5 h-2.5" /> ស្នាក់ការស្តុកទាប ({item.minAlertQuantity})
                              </span>
                            )}
                            {isOut && (
                              <span className="text-[9.5px] text-red-500 font-semibold font-sans flex items-center gap-0.5 mt-0.5">
                                <AlertTriangle className="w-2.5 h-2.5" /> តម្រូវឱ្យទិញជាបន្ទាន់
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-5 py-3.5 font-sans">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                            item.type === 'សម្ភារៈដើម' ? 'bg-indigo-50 text-indigo-750 dark:bg-indigo-950/20 dark:text-indigo-400' : 'bg-emerald-50 text-emerald-750 dark:bg-emerald-950/20 dark:text-emerald-400'
                          }`}>
                            {item.type}
                          </span>
                        </td>
                        <td className={`px-5 py-3.5 text-right font-mono font-bold text-[13px] ${isLow ? 'text-rose-600 dark:text-rose-400' : 'text-slate-800 dark:text-slate-100'}`}>
                          {item.quantity.toLocaleString()}
                        </td>
                        <td className="px-5 py-3.5 text-center font-sans text-slate-550 dark:text-slate-400">
                          {item.unit}
                        </td>
                        <td className="px-5 py-3.5 text-center">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold font-sans ${statusStyle}`}>
                            {statusText}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 font-sans text-xs text-slate-500">{item.location}</td>
                        <td className="px-5 py-3.5 text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              id={`edit-stock-${item.id}`}
                              onClick={(e) => handleOpenEditForm(item, e)}
                              className="p-1 px-1.5 bg-slate-50 hover:bg-indigo-100 dark:bg-slate-800 hover:text-indigo-650 rounded border border-slate-150 dark:border-slate-700 transition cursor-pointer"
                              title="កែប្រែ"
                            >
                              <Pencil className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600" />
                            </button>
                            <button
                              id={`delete-stock-${item.id}`}
                              onClick={(e) => handleDeleteItem(item.id, item.name, e)}
                              className="p-1 px-1.5 bg-slate-50 hover:bg-rose-100 dark:bg-slate-800 hover:text-rose-650 rounded border border-slate-150 dark:border-slate-700 transition cursor-pointer"
                              title="លុប"
                            >
                              <Trash2 className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 hover:text-rose-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Transaction History log list (Col-span-1) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm font-sans pb-3 border-b border-slate-55 dark:border-slate-850 mb-4 flex items-center gap-1.5">
              <History className="w-5 h-5 text-emerald-555" /> ប្រវត្តិការចេញ-ចូលឃ្លាំង
            </h3>

            <div className="space-y-4 max-h-120 overflow-y-auto pr-1">
              {transactions.length === 0 ? (
                <div className="py-12 text-center text-slate-400 dark:text-slate-500 text-xs font-sans col-span-2">
                  មិនទាន់មានការបញ្ចេញបញ្ចូលស្តុកទេ
                </div>
              ) : (
                transactions.map((txn) => (
                  <div key={txn.id} className="p-3 bg-slate-50/50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-800/85">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-mono text-slate-400 font-bold">{txn.id}</span>
                      <span className="text-[10px] text-slate-450">{txn.date}</span>
                    </div>
                    {/* Item Name */}
                    <h4 className="font-semibold text-slate-800 dark:text-slate-100 text-xs font-sans mt-1">
                      {txn.itemName}
                    </h4>
                    {/* Quantity Adjusted \& status indicator */}
                    <div className="flex items-center justify-between mt-2 text-xs">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-sans font-semibold flex items-center gap-0.5 ${
                        txn.type === 'ចូលស្តុក' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400' : 'bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-450'
                      }`}>
                        {txn.type === 'ចូលស្តុក' ? <ArrowDownLeft className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
                        {txn.type}
                      </span>
                      <span className="font-mono font-bold">
                        {txn.type === 'ចូលស្តុក' ? '+' : '-'}{txn.quantity.toLocaleString()}
                      </span>
                    </div>
                    <div className="mt-2 pt-1.5 border-t border-slate-150 dark:border-slate-800 text-[10.5px] text-slate-500 font-sans">
                      <p className="line-clamp-2">ហេតុផល: {txn.description}</p>
                      <p className="mt-0.5">ប្រតិបត្តិករ: <strong className="text-slate-755 dark:text-slate-350">{txn.operator}</strong></p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Modal for Add/Edit Stock Item Form */}
      {showItemForm && (
        <div id="stock-item-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setShowItemForm(false)} />

          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-xl p-6 z-10 border border-slate-100 dark:border-slate-800 relative animate-in fade-in zoom-in-95 duration-200">
            <button 
              id="close-stock-item-modal"
              onClick={() => setShowItemForm(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base sm:text-lg font-bold text-slate-850 dark:text-slate-100 font-sans mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-indigo-555" /> 
              {isEditMode ? 'កែសម្រួលព័ត៌មានសម្ភារៈ/ទំនិញ' : 'បន្ថែមសម្ភារៈ/ទំនិញថ្មីចូលស្តុក'}
            </h3>

            <form onSubmit={handleSaveItem} className="space-y-4 font-sans text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">ឈ្មោះសម្ភារៈ ឬ ផលិតផល <span className="text-rose-500">*</span></label>
                <input
                  id="item-form-name"
                  type="text"
                  placeholder="ឧទាហរណ៍: គ្រាប់ជ័រ PET ល្អិត, កេសក្រដាសវេចខ្ចប់"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-indigo-550 transition-all font-sans"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">ប្រភេទស្តុក <span className="text-rose-500">*</span></label>
                  <select
                    id="item-form-type"
                    value={formType}
                    onChange={(e) => setFormType(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-805 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none cursor-pointer"
                  >
                    <option value="សម្ភារៈដើម">សម្ភារៈដើម (Raw Material)</option>
                    <option value="ផលិតផលសម្រេច">ផលិតផលសម្រេច (Finished Product)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">ឯកតារាប់ <span className="text-rose-500">*</span></label>
                  <input
                    id="item-form-unit"
                    type="text"
                    placeholder="គីឡូក្រាម, កេស, គ្រឿង, ដប, ធុង"
                    value={formUnit}
                    onChange={(e) => setFormUnit(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-805 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">ចំនួនទំនិញ <span className="text-rose-500">*</span></label>
                  <input
                    id="item-form-qty"
                    type="number"
                    min="0"
                    value={formQty}
                    onChange={(e) => setFormQty(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">កម្រិតប្រកាសអាសន្នទាប <span className="text-rose-500">*</span></label>
                  <input
                    id="item-form-minalert"
                    type="number"
                    min="0"
                    value={formMinAlert}
                    onChange={(e) => setFormMinAlert(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none font-mono"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">ទីតាំងឃ្លាំងផ្ទុក <span className="text-rose-500">*</span></label>
                <input
                  id="item-form-location"
                  type="text"
                  placeholder="ឧទាហរណ៍: Zone A, shelf 2, Warehouse 1"
                  value={formLocation}
                  onChange={(e) => setFormLocation(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-808 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none"
                  required
                />
              </div>

              <div className="flex gap-3.5 pt-3">
                <button
                  id="item-form-cancel"
                  type="button"
                  onClick={() => setShowItemForm(false)}
                  className="w-1/2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold rounded-xl text-xs cursor-pointer text-center"
                >
                  បោះបង់
                </button>
                <button
                  id="item-form-submit"
                  type="submit"
                  className="w-1/2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-xs cursor-pointer text-center"
                >
                  {isEditMode ? 'រក្សាទុកទិន្នន័យ' : 'រក្សាទុកទំនិញថ្មី'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Floating Modal for Stock Out/In form */}
      {showTxnForm && (
        <div id="stock-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setShowTxnForm(false)} />

          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-xl p-6 z-10 border border-slate-100 dark:border-slate-800 relative animate-in fade-in zoom-in-95 duration-200">
            <button 
              id="close-stock-modal"
              onClick={() => setShowTxnForm(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base sm:text-lg font-bold text-slate-850 dark:text-slate-100 font-sans mb-4 flex items-center gap-2">
              <Box className="w-5 h-5 text-emerald-555" /> លិខិតបញ្ចេញ-បញ្ចូលស្តុកសម្ភារៈ
            </h3>

            <form onSubmit={handleSubmitTxn} className="space-y-4 font-sans text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">ជ្រើសរើសប្រភេទប្រតិបត្តិការ <span className="text-rose-500">*</span></label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      id="txn-type-in-btn"
                      onClick={() => setTxnType('ចូលស្តុក')}
                      className={`py-2 px-3 rounded-xl border text-center font-semibold cursor-pointer ${
                        txnType === 'ចូលស្តុក' 
                          ? 'bg-emerald-600 text-white border-transparent' 
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-705 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      នាំចូល (+ ជង)
                    </button>
                    <button
                      type="button"
                      id="txn-type-out-btn"
                      onClick={() => setTxnType('ចេញស្តុក')}
                      className={`py-2 px-3 rounded-xl border text-center font-semibold cursor-pointer ${
                        txnType === 'ចេញស្តុក' 
                          ? 'bg-rose-600 text-white border-transparent' 
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-705 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      នាំចេញ (- ដក)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">ជ្រើសរើសមុខទំនិញ <span className="text-rose-500">*</span></label>
                  <select
                    id="txn-item-select"
                    value={selectedItemId}
                    onChange={(e) => setSelectedItemId(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-805 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none cursor-pointer"
                  >
                    <option value="">-- បញ្ជីសម្ភារៈក្នុងឃ្លាំង --</option>
                    {stockItems.map(item => (
                      <option key={item.id} value={item.id}>{item.name} (សល់ {item.quantity} {item.unit})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">ចំនួនបរិមាណ <span className="text-rose-500">*</span></label>
                  <input
                    id="txn-qty-input"
                    type="number"
                    value={changeQty}
                    onChange={(e) => setChangeQty(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">បុគ្គលិកទទួលខុសត្រូវ <span className="text-rose-500">*</span></label>
                  <select
                    id="txn-operator-select"
                    value={operator}
                    onChange={(e) => setOperator(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-850 text-slate-805 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none cursor-pointer"
                  >
                    <option value="">-- ជ្រើសរើសបុគ្គលិកឃ្លាំង --</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.name}>{emp.name} ({emp.position})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">បរិយាយមូលហេតុការផ្លាស់ប្តូរ <span className="text-rose-500">*</span></label>
                <textarea
                  id="txn-desc-textarea"
                  placeholder="ឧទហរណ៍: ផលិតផលសម្រេចបានបញ្ចប់ PLAN-001 បញ្ចូលថ្មី"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-808 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none"
                />
              </div>

              <div className="flex gap-3.5 pt-3">
                <button
                  id="form-txn-cancel"
                  type="button"
                  onClick={() => setShowTxnForm(false)}
                  className="w-1/2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold rounded-xl text-xs cursor-pointer text-center"
                >
                  បោះបង់
                </button>
                <button
                  id="form-txn-submit"
                  type="submit"
                  className={`w-1/2 px-4 py-2.5 text-white font-semibold rounded-xl text-xs cursor-pointer text-center ${
                    txnType === 'ចូលស្តុក' ? 'bg-emerald-650 hover:bg-emerald-600' : 'bg-rose-650 hover:bg-rose-655'
                  }`}
                >
                  រក្សាទុកប្រតិបត្តិការ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
