/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Factory, 
  Target, 
  CheckCircle, 
  Play, 
  Pause, 
  TrendingUp, 
  Plus, 
  Clock, 
  Users,
  Percent,
  CheckCircle2,
  Trash2,
  X
} from 'lucide-react';
import { ProductionPlan, Employee } from '../types';

interface ProductionViewProps {
  productionPlans: ProductionPlan[];
  setProductionPlans: React.Dispatch<React.SetStateAction<ProductionPlan[]>>;
  employees: Employee[];
}

export default function ProductionView({ productionPlans, setProductionPlans, employees }: ProductionViewProps) {
  const [productName, setProductName] = useState('');
  const [targetQuantity, setTargetQuantity] = useState(1000);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [responsibleEmployee, setResponsibleEmployee] = useState('');
  const [showForm, setShowForm] = useState(false);

  // Quick increment/adjustment state
  const [adjustPlanId, setAdjustPlanId] = useState<string | null>(null);
  const [typedProducedQty, setTypedProducedQty] = useState(0);

  // Submit new production plan
  const handleCreatePlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName.trim() || !startDate || !endDate || !responsibleEmployee) {
      alert('សូមបំពេញព័ត៌មានដែលចាំបាច់ទាំងអស់!');
      return;
    }

    const newId = `PLAN-0${productionPlans.length + 1}`.replace('00', '0');
    const newPlan: ProductionPlan = {
      id: newId,
      productName: productName.trim(),
      targetQuantity: Number(targetQuantity),
      producedQuantity: 0,
      startDate,
      endDate,
      status: 'រៀបចំ',
      responsibleEmployee
    };

    setProductionPlans(prev => [newPlan, ...prev]);
    setShowForm(false);
    
    // Clear state
    setProductName('');
    setTargetQuantity(1000);
    setStartDate('');
    setEndDate('');
    setResponsibleEmployee('');
  };

  // Switch state status (e.g. Start producing / Complete / Pause)
  const handleUpdateStatus = (id: string, nextStatus: ProductionPlan['status']) => {
    setProductionPlans(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          status: nextStatus,
          // Auto complete produced count to target count if they hit finish for convenience
          producedQuantity: nextStatus === 'បានបញ្ចប់' ? p.targetQuantity : p.producedQuantity
        };
      }
      return p;
    }));
  };

  // Delete production plan
  const handleDeletePlan = (id: string) => {
    if (confirm('តើអ្នកពិតជាចង់លុបផែនការផលិតកម្មនេះមែនទេ?')) {
      setProductionPlans(prev => prev.filter(p => p.id !== id));
    }
  };

  // Adjust produced amount
  const handleSaveAdjustment = (id: string) => {
    setProductionPlans(prev => prev.map(p => {
      if (p.id === id) {
        const total = p.producedQuantity + Number(typedProducedQty);
        return {
          ...p,
          producedQuantity: total >= 0 ? total : 0,
          status: total >= p.targetQuantity ? 'បានបញ្ចប់' : p.status
        };
      }
      return p;
    }));
    setAdjustPlanId(null);
    setTypedProducedQty(0);
  };

  // Production-only employees
  const productionStaff = employees.filter(e => e.department === 'ផ្នែកផលិតកម្ម' || e.department === 'ផ្នែកវេចខ្ចប់');

  // Stats
  const activePlansCount = productionPlans.filter(p => p.status === 'កំពុងផលិត').length;
  const completedPlansCount = productionPlans.filter(p => p.status === 'បានបញ្ចប់').length;
  
  const totalPlannedAmt = productionPlans.reduce((sum, current) => sum + current.targetQuantity, 0);
  const totalProducedAmt = productionPlans.reduce((sum, current) => sum + current.producedQuantity, 0);
  const overallCompletionRate = totalPlannedAmt > 0 ? Math.round((totalProducedAmt / totalPlannedAmt) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 font-sans tracking-wide">
            ការគ្រប់គ្រងខ្សែសង្វាក់ផលិតកម្ម
          </h2>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            កំណត់គោលដៅផលិតផល បង្កើតផែនការការងារប្រចាំថ្ងៃ និងតាមដានរាយការណ៍អំពីទិន្នផលសរុប
          </p>
        </div>
        <button
          id="add-plan-btn"
          onClick={() => {
            setStartDate(new Date().toISOString().split('T')[0]);
            setEndDate(new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]); // 4 days later default
            setShowForm(true);
          }}
          className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs sm:text-sm font-semibold font-sans shadow-lg shadow-emerald-600/35 transition-all flex items-center justify-center gap-2 cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" /> បង្កើតផែនការផលិតថ្មី
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4.5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <Factory className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-sans font-semibold block">ផែនការកំពុងដំណើរការផលិត</span>
            <span className="text-xl font-bold text-slate-800 dark:text-slate-100 font-mono">{activePlansCount} ខ្សែសង្វាក់</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4.5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-xl">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-sans font-semibold block">ផែនការដែលផលិតចប់រួចរាល់</span>
            <span className="text-xl font-bold text-slate-800 dark:text-slate-100 font-mono">{completedPlansCount} ផែនការ</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4.5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 rounded-xl">
            <Percent className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-sans font-semibold block">អត្រាសម្រេចគោលដៅសរុប</span>
            <span className="text-xl font-bold text-slate-800 dark:text-slate-100 font-mono">{overallCompletionRate}%</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4.5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 rounded-xl">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-sans font-semibold block">ទិន្នផលផលិតបានសរុប</span>
            <span className="text-xl font-bold text-slate-800 dark:text-slate-100 font-mono">{totalProducedAmt.toLocaleString()} {totalPlannedAmt > 100000 ? 'ឯកតា' : 'ដប/ប្រអប់'}</span>
          </div>
        </div>
      </div>

      {/* Production list grids */}
      <div className="grid grid-cols-1 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base font-sans pb-3 border-b border-slate-50 dark:border-slate-805 mb-4 flex items-center gap-1.5">
            <TrendingUp className="w-5 h-5 text-emerald-555" /> ស្ថានភាពផែនការផលិតកម្មបច្ចុប្បន្ន
          </h3>

          <div className="space-y-4">
            {productionPlans.length === 0 ? (
              <div className="text-center py-12 text-slate-400 dark:text-slate-550 font-sans text-xs">
                មិនទាន់មានផែនការផលិតកម្មត្រូវបានបង្កើតឡើយ។
              </div>
            ) : (
              productionPlans.map((plan) => {
                const completionPercentage = plan.targetQuantity > 0 
                  ? Math.round((plan.producedQuantity / plan.targetQuantity) * 100) 
                  : 0;

                return (
                  <div 
                    key={plan.id} 
                    className="p-5 bg-slate-50/55 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-2xl transition-all"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      {/* Left info content */}
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2.5">
                          <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                            {plan.id}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold font-sans ${
                            plan.status === 'បានបញ្ចប់' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400' :
                            plan.status === 'កំពុងផលិត' ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-400' :
                            plan.status === 'ផ្អាក' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400' :
                            'bg-slate-100 text-slate-800 dark:bg-slate-800 text-slate-400'
                          }`}>
                            {plan.status}
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base font-sans">
                          {plan.productName}
                        </h4>
                        <div className="flex flex-wrap text-[11px] text-slate-500 gap-4 font-sans">
                          <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-slate-400" /> អ្នកទទួលខុសត្រូវ: <strong className="text-slate-700 dark:text-slate-350">{plan.responsibleEmployee}</strong></span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-400" /> រយៈពេល: {plan.startDate} ដល់ {plan.endDate}</span>
                        </div>
                        {/* Completion scale */}
                        <div className="w-full max-w-lg mt-3">
                          <div className="flex items-center justify-between mb-1 text-[10.5px] font-sans">
                            <span className="text-slate-500 font-medium">វឌ្ឍនភាពផលិតកម្ម:</span>
                            <span className="font-bold text-slate-800 dark:text-slate-200">
                              {plan.producedQuantity.toLocaleString()} / {plan.targetQuantity.toLocaleString()} ({completionPercentage}%)
                            </span>
                          </div>
                          <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                            <div 
                              className={`h-2 rounded-full transition-all duration-300 ${
                                plan.status === 'បានបញ្ចប់' ? 'bg-emerald-500' : 'bg-indigo-500'
                              }`} 
                              style={{ width: `${Math.min(completionPercentage, 100)}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Right action block */}
                      <div className="flex items-center gap-2.5 shrink-0 self-end md:self-center">
                        {/* Adjust Produced Qty trigger */}
                        {plan.status === 'កំពុងផលិត' && (
                          <div className="flex items-center gap-2">
                            {adjustPlanId === plan.id ? (
                              <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-1.5 rounded-xl">
                                <input
                                  id={`adjust-qty-input-${plan.id}`}
                                  type="number"
                                  placeholder="+ចំនួនផលិត"
                                  value={typedProducedQty}
                                  onChange={(e) => setTypedProducedQty(Number(e.target.value))}
                                  className="w-20 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-1 rounded font-mono text-center text-xs outline-none focus:ring-1 focus:ring-emerald-555"
                                />
                                <button
                                  id={`save-qty-${plan.id}`}
                                  onClick={() => handleSaveAdjustment(plan.id)}
                                  className="px-2.5 py-1 bg-emerald-600 text-white rounded font-sans text-[10px] font-semibold cursor-pointer"
                                >
                                  កត់ត្រា
                                </button>
                                <button
                                  id={`cancel-qty-${plan.id}`}
                                  onClick={() => {
                                    setAdjustPlanId(null);
                                    setTypedProducedQty(0);
                                  }}
                                  className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-350 rounded font-sans text-[10px] cursor-pointer"
                                >
                                  បោះបង់
                                </button>
                              </div>
                            ) : (
                              <button
                                id={`open-adjust-qty-${plan.id}`}
                                onClick={() => {
                                  setAdjustPlanId(plan.id);
                                  setTypedProducedQty(500); // default suggest
                                }}
                                className="px-3.5 py-2 bg-slate-800/80 hover:bg-slate-800 text-slate-100 rounded-xl text-xs font-semibold font-sans border border-slate-700 transition"
                                title="កត់ត្រាកំណើនចំនួនផលិតបាន"
                              >
                                + បញ្ចូលចំនួនផលិតបាន
                              </button>
                            )}
                          </div>
                        )}

                        {/* Status buttons */}
                        {plan.status === 'រៀបចំ' && (
                          <button
                            id={`start-plan-${plan.id}`}
                            onClick={() => handleUpdateStatus(plan.id, 'កំពុងផលិត')}
                            className="p-1 px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold font-sans flex items-center gap-1 cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5" /> ចាប់ផ្ដើមផលិត
                          </button>
                        )}

                        {plan.status === 'កំពុងផលិត' && (
                          <>
                            <button
                              id={`pause-plan-${plan.id}`}
                              onClick={() => handleUpdateStatus(plan.id, 'ផ្អាក')}
                              className="p-2 text-amber-600 hover:bg-amber-100 dark:hover:bg-amber-950/20 rounded-xl cursor-pointer"
                              title="ផ្អាកការផលិតជាបណ្តោះអាសន្ន"
                            >
                              <Pause className="w-4 h-4" />
                            </button>
                            <button
                              id={`complete-plan-${plan.id}`}
                              onClick={() => handleUpdateStatus(plan.id, 'បានបញ្ចប់')}
                              className="px-3.5 py-2 bg-emerald-650 hover:bg-emerald-600 text-white rounded-xl text-xs font-semibold font-sans flex items-center gap-1 cursor-pointer"
                            >
                              <CheckCircle className="w-3.5 h-3.5" /> បញ្ចប់ផែនការ
                            </button>
                          </>
                        )}

                        {plan.status === 'ផ្អាក' && (
                          <button
                            id={`resume-plan-${plan.id}`}
                            onClick={() => handleUpdateStatus(plan.id, 'កំពុងផលិត')}
                            className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold font-sans flex items-center gap-1 cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5" /> បន្តផលិតឡើងវិញ
                          </button>
                        )}

                        {/* Delete option */}
                        <button
                          id={`delete-plan-${plan.id}`}
                          onClick={() => handleDeletePlan(plan.id)}
                          className="p-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl cursor-pointer"
                          title="លុបផែនការនេះចោល"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Floating Modal for creating plan */}
      {showForm && (
        <div id="production-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setShowForm(false)} />

          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-xl p-6 z-10 border border-slate-100 dark:border-slate-800 relative animate-in fade-in zoom-in-95 duration-200">
            <button 
              id="close-prod-modal"
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base sm:text-lg font-bold text-slate-850 dark:text-slate-100 font-sans mb-4 flex items-center gap-2">
              <Factory className="w-5 h-5 text-emerald-555" /> បង្កើតផែនការខ្សែសង្វាក់ផលិតកម្មថ្មី
            </h3>

            <form onSubmit={handleCreatePlan} className="space-y-4 font-sans text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5">ឈ្មោះផលិតផលដែលត្រូវផលិត <span className="text-rose-500">*</span></label>
                <input
                  id="form-prod-name"
                  type="text"
                  placeholder="ឧទាហរណ៍: ដបជ័រទឹកបរិសុទ្ធ 500ml"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5">ទិន្នផលគោលដៅ <span className="text-rose-500">*</span></label>
                  <input
                    id="form-prod-target"
                    type="number"
                    value={targetQuantity}
                    onChange={(e) => setTargetQuantity(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5">អ្នកទទួលខុសត្រូវដឹកនាំ <span className="text-rose-500">*</span></label>
                  <select
                    id="form-prod-staff"
                    value={responsibleEmployee}
                    onChange={(e) => setResponsibleEmployee(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all cursor-pointer"
                  >
                    <option value="">-- ជ្រើសរើសប្រធានខ្សែសង្វាក់ --</option>
                    {productionStaff.map(emp => (
                      <option key={emp.id} value={emp.name}>
                        {emp.name} ({emp.position})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5">ថ្ងៃចាប់ផ្តើមផលិត <span className="text-rose-500">*</span></label>
                  <input
                    id="form-prod-start"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-555 transition-all cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5">ថ្ងៃបញ្ចប់ការផលិត <span className="text-rose-500">*</span></label>
                  <input
                    id="form-prod-end"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-555 transition-all cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex gap-3.5 pt-3">
                <button
                  id="form-prod-cancel"
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="w-1/2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold rounded-xl text-xs cursor-pointer text-center"
                >
                  បោះបង់
                </button>
                <button
                  id="form-prod-submit"
                  type="submit"
                  className="w-1/2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-xs cursor-pointer text-center"
                >
                  បង្កើតផែនការផលិត
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
