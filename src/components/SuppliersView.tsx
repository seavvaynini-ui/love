/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Truck, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Boxes, 
  Plus, 
  History, 
  Search, 
  ExternalLink,
  Users,
  X,
  PlusCircle,
  FileCheck2
} from 'lucide-react';
import { Supplier, SupplyOrder } from '../types';

interface SuppliersViewProps {
  suppliers: Supplier[];
  setSuppliers: React.Dispatch<React.SetStateAction<Supplier[]>>;
  orders: SupplyOrder[];
}

export default function SuppliersView({ suppliers, setSuppliers, orders }: SuppliersViewProps) {
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(suppliers[0] || null);
  const [searchQuery, setSearchQuery] = useState('');

  // Add Supplier Form state
  const [showForm, setShowForm] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [suppliedItemsString, setSuppliedItemsString] = useState('');

  // Submit supplier registration
  const handleCreateSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !contactName.trim() || !phone.trim() || !address.trim() || !suppliedItemsString.trim()) {
      alert('សូមបំពេញព័ត៌មានដែលចាំបាច់ទាំងអស់!');
      return;
    }

    const itemsArray = suppliedItemsString.split(',').map(item => item.trim()).filter(item => item !== '');
    const newId = `SUP-0${suppliers.length + 1}`.replace('00', '0');
    const newSupplier: Supplier = {
      id: newId,
      companyName: companyName.trim(),
      contactName: contactName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      suppliedItems: itemsArray
    };

    setSuppliers(prev => [...prev, newSupplier]);
    setSelectedSupplier(newSupplier);
    setShowForm(false);

    // Reset Form
    setCompanyName('');
    setContactName('');
    setPhone('');
    setEmail('');
    setAddress('');
    setSuppliedItemsString('');
  };

  // Filter supplier
  const filteredSuppliers = suppliers.filter(s => {
    return (
      s.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.suppliedItems.some(i => i.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 font-sans tracking-wide">
            ការគ្រប់គ្រងដៃគូផ្គត់ផ្គង់ (Suppliers Directory)
          </h2>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            ចុះបញ្ជីក្រុមហ៊ុនដៃគូ បើកទិន្នន័យទំនាក់ទំនងចម្បង និងពិនិត្យមើលប្រវត្តិនៃការបញ្ជាទិញទំនិញចូលរោងចក្រ
          </p>
        </div>
        <button
          id="add-supplier-btn"
          onClick={() => setShowForm(true)}
          className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs sm:text-sm font-semibold font-sans shadow-lg shadow-emerald-600/35 transition-all flex items-center justify-center gap-2 cursor-pointer self-start"
        >
          <Truck className="w-4 h-4" /> ចុះបញ្ជីអ្នកផ្គត់ផ្គង់ថ្មី
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Supplier list filterable (Col-span-1) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4 rounded-2xl shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-50 dark:border-slate-800">
            <h3 className="font-bold text-slate-855 dark:text-slate-150 text-xs sm:text-sm font-sans">
              ដៃគូសហការទាំងអស់ ({filteredSuppliers.length})
            </h3>
            <div className="relative w-36 text-xs font-sans">
              <span className="absolute inset-y-0 left-0 flex items-center pl-2 text-slate-400">
                <Search className="w-3.5 h-3.5" />
              </span>
              <input
                id="supplier-list-search"
                type="text"
                placeholder="ស្វែងរកដៃគូ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 text-slate-805 dark:text-slate-100 pl-7 pr-2 py-1.5 rounded-lg border border-slate-200 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2.5 max-h-120 overflow-y-auto pr-1">
            {filteredSuppliers.map((sup) => {
              const isSelected = selectedSupplier?.id === sup.id;
              return (
                <div
                  key={sup.id}
                  id={`supplier-item-${sup.id}`}
                  onClick={() => setSelectedSupplier(sup)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected 
                      ? 'bg-emerald-55/20 dark:bg-emerald-950/10 border-emerald-550 shadow-sm' 
                      : 'bg-slate-50/50 dark:bg-slate-850 border-slate-100 dark:border-transparent hover:bg-slate-100/50 dark:hover:bg-slate-800/20'
                  }`}
                >
                  <span className="text-[9.5px] font-mono font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    {sup.id}
                  </span>
                  <h4 className="font-bold text-slate-800 dark:text-slate-100 text-[13px] font-sans mt-2 line-clamp-1">
                    {sup.companyName}
                  </h4>
                  <p className="text-[10px] text-slate-500 font-sans mt-0.5">ទំនាក់ទំនង: {sup.contactName}</p>
                  
                  {/* Category chips tags */}
                  <div className="flex flex-wrap gap-1 mt-2.5">
                    {sup.suppliedItems.map((item, idx) => (
                      <span key={idx} className="text-[9px] px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-sans rounded">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Columns: Combined contact details with purchase order logs (Col-span-2) */}
        <div className="lg:col-span-2 space-y-5">
          {selectedSupplier ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Card info contacts (Span 1) */}
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm md:col-span-1 space-y-4">
                <div className="pb-3 border-b border-slate-50 dark:border-slate-805">
                  <h3 className="font-bold text-slate-850 dark:text-slate-150 text-sm font-sans flex items-center gap-1">
                    <User className="w-4.5 h-4.5 text-emerald-555" /> ទំនាក់ទំនងម្ចាស់ដៃគូ
                  </h3>
                </div>

                <div className="space-y-4 text-xs font-sans">
                  <div>
                    <label className="text-slate-400 block text-[10px]">ឈ្មោះតំណាងហាង៖</label>
                    <strong className="text-slate-800 dark:text-slate-100 text-sm font-medium mt-1 block">{selectedSupplier.contactName}</strong>
                  </div>

                  <div>
                    <label className="text-slate-400 block text-[10px]">លេខទូរស័ព្ទ៖</label>
                    <a href={`tel:${selectedSupplier.phone}`} className="text-emerald-600 font-mono font-bold mt-1 block hover:underline">
                      <Phone className="w-3.5 h-3.5 inline mr-1" /> {selectedSupplier.phone}
                    </a>
                  </div>

                  {selectedSupplier.email && (
                    <div>
                      <label className="text-slate-400 block text-[10px]">អាសយដ្ឋានអេឡិចត្រូនិក៖</label>
                      <a href={`mailto:${selectedSupplier.email}`} className="text-slate-600 dark:text-slate-350 mt-1 block break-all font-mono">
                        <Mail className="w-3.5 h-3.5 inline mr-1" /> {selectedSupplier.email}
                      </a>
                    </div>
                  )}

                  <div>
                    <label className="text-slate-400 block text-[10px]">ទីតាំងការិយាល័យ / ឃ្លាំង៖</label>
                    <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed text-[11px] font-sans">
                      <MapPin className="w-3.5 h-3.5 inline mr-0.5 text-rose-500 shrink-0" /> {selectedSupplier.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Purchase Order History from this supplier (Span 2) */}
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm md:col-span-2 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-850 dark:text-slate-150 text-sm font-sans flex items-center gap-1.5 pb-3 border-b border-slate-50 dark:border-slate-800 mb-4 ">
                    <History className="w-4.5 h-4.5 text-emerald-555" /> ប្រវត្តិកុម្មង់ទំនិញចូលរោងចក្រ ពីដៃគូនេះ
                  </h3>

                  <div className="space-y-3.5 max-h-96 overflow-y-auto pr-1">
                    {orders.filter(ord => ord.supplierId === selectedSupplier.id).length === 0 ? (
                      <div className="py-12 text-center text-slate-400 dark:text-slate-500 text-xs font-sans">
                        មិនធ្លាប់មានប្រវត្តិកម្ម៉ង់ទិញពីដៃគូនេះទេ។
                      </div>
                    ) : (
                      orders
                        .filter(ord => ord.supplierId === selectedSupplier.id)
                        .map((ord) => (
                          <div key={ord.id} className="p-3.5 bg-slate-50/50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-xl">
                            <div className="flex items-center justify-between text-[10.5px]">
                              <span className="font-mono font-bold text-slate-400">{ord.id}</span>
                              <span className="text-slate-500">{ord.orderDate}</span>
                            </div>
                            <h4 className="font-bold text-slate-850 dark:text-slate-150 text-xs font-sans mt-1">
                              {ord.itemName}
                            </h4>
                            <div className="flex items-center justify-between mt-2 text-xs">
                              <span className="text-slate-500 font-sans">ចំនួន: <strong className="font-mono">{ord.quantity.toLocaleString()}</strong> • ថ្លៃដើម: <strong className="font-mono">${ord.totalPrice.toLocaleString()}</strong></span>
                              <span className={`px-2 py-0.5 rounded text-[9.5px] font-sans font-semibold ${
                                ord.status === 'បានទទួល' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-450' :
                                ord.status === 'ដឹកជញ្ជូន' ? 'bg-indigo-100 text-indigo-805' :
                                'bg-amber-100 text-amber-805'
                              }`}>
                                {ord.status}
                              </span>
                            </div>
                          </div>
                        ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 py-24 text-center text-slate-400 dark:text-slate-550 font-sans text-xs rounded-2xl shadow-sm">
              សូមជ្រើសរើសដៃគូដំបូង ដើម្បីរួមដំណើរការថែទាំ។
            </div>
          )}
        </div>
      </div>

      {/* Register Supplier modal popup */}
      {showForm && (
        <div id="supplier-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setShowForm(false)} />

          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-xl p-6 z-10 border border-slate-100 dark:border-slate-800 relative animate-in fade-in zoom-in-95 duration-200">
            <button 
              id="close-supplier-modal"
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base sm:text-lg font-bold text-slate-850 dark:text-slate-100 font-sans mb-4 flex items-center gap-2">
              <Truck className="w-5 h-5 text-emerald-555" /> ចុះបញ្ជីដៃគូផ្គត់ផ្គង់ថ្មី
            </h3>

            <form onSubmit={handleCreateSupplier} className="space-y-4 font-sans text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">ឈ្មោះសហគ្រាស / ក្រុមហ៊ុន <span className="text-rose-500">*</span></label>
                <input
                  id="form-sup-company"
                  type="text"
                  placeholder="ឧទាហរណ៍: ក្រុមហ៊ុន ភ្នំពេញ រ៉ម៉ាធៀរៀល ឯ.ក"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-850 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">ឈ្មោះអ្នកទំនាក់ទំនងចម្បង <span className="text-rose-500">*</span></label>
                  <input
                    id="form-sup-contactname"
                    type="text"
                    placeholder="ឧទាហរណ៍: លោក ស៊ន សាលីម"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-805 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">លេខទូរស័ព្ទដៃ <span className="text-rose-500">*</span></label>
                  <input
                    id="form-sup-phone"
                    type="text"
                    placeholder="ឧទាហរណ៍: 012 999 888"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-805 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">អាសយដ្ឋានសារអេឡិចត្រូនិក (បើមាន)</label>
                <input
                  id="form-sup-email"
                  type="email"
                  placeholder="ឧទាហរណ៍: supplier@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-805 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">មុខទំនិញដែលផ្គត់ផ្គង់ (ចែកដោយ សញ្ញាក្បៀស ៖ , ) <span className="text-rose-500">*</span></label>
                <input
                  id="form-sup-items"
                  type="text"
                  placeholder="ឧទាហរណ៍: គ្រាប់ជ័រ PET, ថង់អាលុយមីញ៉ូម, ថ្នាំពណ៌"
                  value={suppliedItemsString}
                  onChange={(e) => setSuppliedItemsString(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-805 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">អាសយដ្ឋានក្រុមហ៊ុនជាក់ស្តែង <span className="text-rose-500">*</span></label>
                <textarea
                  id="form-sup-address"
                  placeholder="ផ្លូវ លេខផ្ទះ សង្កាត់ ខណ្ឌ រាជធានី/ខេត្ត..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-805 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none"
                />
              </div>

              <div className="flex gap-3.5 pt-3">
                <button
                  id="form-sup-cancel"
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="w-1/2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold rounded-xl text-xs cursor-pointer text-center"
                >
                  បោះបង់
                </button>
                <button
                  id="form-sup-submit"
                  type="submit"
                  className="w-1/2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-xs cursor-pointer text-center"
                >
                  រក្សាទុកដៃគូ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
