/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShoppingCart, 
  Truck, 
  Clock, 
  CheckCircle, 
  Plus, 
  Search, 
  Calendar,
  DollarSign, 
  Boxes,
  ArrowRight,
  PackagePlus,
  X
} from 'lucide-react';
import { SupplyOrder, Supplier, StockItem } from '../types';

interface OrdersViewProps {
  orders: SupplyOrder[];
  setOrders: React.Dispatch<React.SetStateAction<SupplyOrder[]>>;
  suppliers: Supplier[];
  stockItems: StockItem[];
  setStockItems: React.Dispatch<React.SetStateAction<StockItem[]>>;
  addNotification: (title: string, message: string, type: 'info' | 'warning' | 'success' | 'danger') => void;
}

export default function OrdersView({
  orders,
  setOrders,
  suppliers,
  stockItems,
  setStockItems,
  addNotification
}: OrdersViewProps) {
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [supplierId, setSupplierId] = useState('');
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState(100);
  const [unitPrice, setUnitPrice] = useState(1.5);
  const [searchQuery, setSearchQuery] = useState('');

  // Submit supply order
  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supplierId || !itemName.trim() || quantity <= 0 || unitPrice <= 0) {
      alert('សូមបំពេញព័ត៌មានដែលចាំបាច់ទាំងអស់!');
      return;
    }

    const matchedSup = suppliers.find(s => s.id === supplierId);
    if (!matchedSup) return;

    const newId = `ORD-0${orders.length + 1}`.replace('00', '0');
    const newOrder: SupplyOrder = {
      id: newId,
      supplierId,
      supplierName: matchedSup.companyName,
      itemName: itemName.trim(),
      quantity: Number(quantity),
      unitPrice: Number(unitPrice),
      totalPrice: Number((quantity * unitPrice).toFixed(2)),
      orderDate: new Date().toISOString().split('T')[0],
      status: 'រង់ចាំ'
    };

    setOrders(prev => [newOrder, ...prev]);
    setShowOrderForm(false);

    // Notify
    addNotification(
      'ការបញ្ជាទិញថ្មីត្រូវបានបង្កើត',
      `បានកុម្ម៉ង់ ${itemName} ចំនួន ${quantity} គ្រឿង ពី${matchedSup.companyName}។`,
      'info'
    );

    // Clear
    setSupplierId('');
    setItemName('');
    setQuantity(100);
    setUnitPrice(1.5);
  };

  // Move order step-by-step
  const handleUpdateStatus = (id: string, nextStatus: SupplyOrder['status']) => {
    setOrders(prev => prev.map(o => {
      if (o.id === id) {
        // Prepare delivery date if delivered
        const deliveryDate = nextStatus === 'បានទទួល' ? new Date().toISOString().split('T')[0] : o.deliveryDate;
        
        // Dynamic stock integration! If status becomes "Received", increment the corresponding stock quantity
        if (nextStatus === 'បានទទួល' && o.status !== 'បានទទួល') {
          // Find stock item matching name
          const matchedStockItem = stockItems.find(item => item.name.toLowerCase().includes(o.itemName.toLowerCase()) || o.itemName.toLowerCase().includes(item.name.toLowerCase()));
          
          if (matchedStockItem) {
            setStockItems(prevStock => prevStock.map(si => si.id === matchedStockItem.id ? {
              ...si,
              quantity: si.quantity + o.quantity,
              lastUpdated: new Date().toISOString().replace('T', ' ').substring(0, 16)
            } : si));

            addNotification(
              'ស្តុកត្រូវបានកើនឡើង',
              `សម្ភារៈ ${matchedStockItem.name} ត្រូវបានបន្ថែមចំនួន ${o.quantity} ${matchedStockItem.unit} ទៅក្នុងឃ្លាំងដោយស្វ័យប្រវត្ត។`,
              'success'
            );
          }
        }

        return {
          ...o,
          status: nextStatus,
          deliveryDate
        };
      }
      return o;
    }));
  };

  // Filter orders
  const filteredOrders = orders.filter(o => {
    return (
      o.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.supplierName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 font-sans tracking-wide">
            ការគ្រប់គ្រងការបញ្ជាទិញចូល (Material Orders)
          </h2>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            បង្កើតការកម្ម៉ង់ទិញវត្ថុធាតុដើមពីអ្នកផ្គត់ផ្គង់ តាមដានតំណាក់កាលដឹកជញ្ជូន និងផ្សារភ្ជាប់ចូលស្តុកស្វ័យប្រវត្ត
          </p>
        </div>
        <button
          id="create-order-btn"
          onClick={() => setShowOrderForm(true)}
          className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs sm:text-sm font-semibold font-sans shadow-lg shadow-emerald-600/35 transition-all flex items-center justify-center gap-2 cursor-pointer self-start"
        >
          <ShoppingCart className="w-4 h-4" /> បង្កើតការកុម្ម៉ង់ទិញថ្មី
        </button>
      </div>

      {/* Main Order Board flow tracker */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl shadow-sm p-5 space-y-4">
        
        {/* Search header list */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-50 dark:border-slate-800">
          <h3 className="font-bold text-slate-850 dark:text-slate-150 text-sm font-sans">កម្រងបញ្ជាទិញសរុប ({filteredOrders.length})</h3>
          <div className="relative w-48 text-xs font-sans">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
              <Search className="w-3.5 h-3.5" />
            </span>
            <input
              id="order-search"
              type="text"
              placeholder="ស្វែងរកការកុម្ម៉ង់..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 text-slate-805 dark:text-slate-100 pl-8 pr-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-none"
            />
          </div>
        </div>

        {/* Board table representation */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850 text-slate-500 dark:text-slate-400 text-[11px] font-bold font-sans border-b border-slate-100 dark:border-slate-850">
                <th className="px-5 py-3">លេខកុម្ម៉ង់</th>
                <th className="px-5 py-3">អ្នកផ្គត់ផ្គង់</th>
                <th className="px-5 py-3">ឈ្មោះវត្ថុធាតុ</th>
                <th className="px-5 py-3 text-right">បរិមាណ</th>
                <th className="px-5 py-3 text-right font-sans">តម្លៃសរុប</th>
                <th className="px-5 py-3">កាលបរិច្ឆេទបញ្ជារ</th>
                <th className="px-5 py-3 text-center">ស្ថានភាព</th>
                <th className="px-5 py-3 text-center">បន្តដំណាក់កាល</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-850 text-xs text-slate-700 dark:text-slate-300">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center text-slate-400 dark:text-slate-500 font-sans">
                    មិនមានប្រវត្តិបញ្ជាទិញត្រូវគ្នាទេ
                  </td>
                </tr>
              ) : (
                filteredOrders.map((ord) => {
                  return (
                    <tr key={ord.id} className="hover:bg-slate-50/50">
                      <td className="px-5 py-3.5 font-mono text-xs font-bold text-slate-500">{ord.id}</td>
                      <td className="px-5 py-3.5 font-sans font-semibold text-slate-850 dark:text-slate-150">{ord.supplierName}</td>
                      <td className="px-5 py-3.5 font-sans">{ord.itemName}</td>
                      <td className="px-5 py-3.5 text-right font-mono font-bold text-slate-800 dark:text-slate-100">{ord.quantity.toLocaleString()}</td>
                      <td className="px-5 py-3.5 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400">${ord.totalPrice.toLocaleString()}</td>
                      <td className="px-5 py-3.5 font-sans text-xs text-slate-500">{ord.orderDate} {ord.deliveryDate && <span className="text-[9.5px] text-emerald-500 block">សម្រេច៖ {ord.deliveryDate}</span>}</td>
                      <td className="px-5 py-3.5 text-center">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold font-sans ${
                          ord.status === 'បានទទួល' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400' :
                          ord.status === 'ដឹកជញ្ជូន' ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-400 animate-pulse' :
                          ord.status === 'កំពុងដំណើរការ' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400' :
                          'bg-slate-100 text-slate-708'
                        }`}>
                          {ord.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-center">
                        <div className="flex items-center justify-center gap-1">
                          {ord.status === 'រង់ចាំ' && (
                            <button
                              id={`ord-to-process-${ord.id}`}
                              onClick={() => handleUpdateStatus(ord.id, 'កំពុងដំណើរការ')}
                              className="px-2 py-1 bg-amber-50 text-amber-707 dark:bg-amber-950/20 dark:text-amber-400 rounded text-[10px] font-sans font-semibold flex items-center gap-0.5 cursor-pointer"
                            >
                              ចំណាត់ការ <ArrowRight className="w-2.5 h-2.5" />
                            </button>
                          )}
                          {ord.status === 'កំពុងដំណើរការ' && (
                            <button
                              id={`ord-to-ship-${ord.id}`}
                              onClick={() => handleUpdateStatus(ord.id, 'ដឹកជញ្ជូន')}
                              className="px-2 py-1 bg-indigo-50 text-indigo-755 dark:bg-indigo-950/20 dark:text-indigo-400 rounded text-[10px] font-sans font-semibold flex items-center gap-0.5 cursor-pointer"
                            >
                              ដឹកជញ្ជូន <Truck className="w-3 h-3" />
                            </button>
                          )}
                          {ord.status === 'ដឹកជញ្ជូន' && (
                            <button
                              id={`ord-to-recv-${ord.id}`}
                              onClick={() => handleUpdateStatus(ord.id, 'បានទទួល')}
                              className="px-2 py-1 bg-emerald-600 text-white rounded text-[10px] font-sans font-semibold flex items-center gap-0.5 cursor-pointer"
                            >
                              បានទទួលចូលឃ្លាំង <CheckCircle className="w-3 h-3" />
                            </button>
                          )}
                          {ord.status === 'បានទទួល' && (
                            <span className="text-[10px] text-slate-400 font-sans italic">រួចរាល់ទាំងស្រុង</span>
                          )}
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

      {/* Floating Modal form for Order create */}
      {showOrderForm && (
        <div id="order-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setShowOrderForm(false)} />

          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-xl p-6 z-10 border border-slate-100 dark:border-slate-800 relative animate-in fade-in zoom-in-95 duration-200">
            <button 
              id="close-order-modal"
              onClick={() => setShowOrderForm(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-605 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base sm:text-lg font-bold text-slate-850 dark:text-slate-100 font-sans mb-4 flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-emerald-555" /> បង្កើតការបញ្ជាទិញវត្ថុធាតុដើមថ្មី
            </h3>

            <form onSubmit={handleCreateOrder} className="space-y-4 font-sans text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">ជ្រើសរើសក្រុមហ៊ុនអ្នកផ្គត់ផ្គង់ <span className="text-rose-500">*</span></label>
                <select
                  id="form-ord-supplier"
                  value={supplierId}
                  onChange={(e) => setSupplierId(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-805 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none cursor-pointer"
                >
                  <option value="">-- សូមជ្រើសរើសដៃគូ --</option>
                  {suppliers.map(sup => (
                    <option key={sup.id} value={sup.id}>{sup.companyName} (ទំនាក់ទំនង៖ {sup.contactName})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">ឈ្មោះវត្ថុធាតុ ឬ គ្រឿងបន្លាស់ <span className="text-rose-500">*</span></label>
                <input
                  id="form-ord-itemname"
                  type="text"
                  placeholder="ឧទាហរណ៍: គ្រាប់ជ័រផ្លាស្ទិក PP ធម្មជាតិ, ប្រេងរំអិល"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-805 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">ចំនូនគ្រឿង / ទម្ងន់ <span className="text-rose-500">*</span></label>
                  <input
                    id="form-ord-qty"
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">តម្លៃឯកតា ($) <span className="text-rose-500">*</span></label>
                  <input
                    id="form-ord-price"
                    type="number"
                    step="0.01"
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none font-mono"
                  />
                </div>
              </div>

              {/* Display Auto Price calculation */}
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400 rounded-xl font-semibold flex items-center justify-between">
                <span>ប្រាក់សរុបត្រូវកាត់កុងថ្លៃដើម៖</span>
                <span className="font-mono text-base font-bold">${(quantity * unitPrice).toFixed(2)}</span>
              </div>

              <div className="flex gap-3.5 pt-3">
                <button
                  id="form-ord-cancel"
                  type="button"
                  onClick={() => setShowOrderForm(false)}
                  className="w-1/2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold rounded-xl text-xs cursor-pointer text-center"
                >
                  បោះបង់
                </button>
                <button
                  id="form-ord-submit"
                  type="submit"
                  className="w-1/2 px-4 py-2.5 bg-emerald-650 hover:bg-emerald-600 text-white font-semibold rounded-xl text-xs cursor-pointer text-center"
                >
                  ចេញលិខិតកម្ម៉ង់ទិញ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
