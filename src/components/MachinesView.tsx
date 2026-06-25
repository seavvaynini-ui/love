/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Cpu, 
  Settings, 
  Wrench, 
  CalendarDays, 
  Play, 
  RotateCcw, 
  AlertTriangle, 
  Plus, 
  Users, 
  DollarSign, 
  ShieldCheck,
  CheckCircle2,
  Trash2,
  X
} from 'lucide-react';
import { Machine, RepairRecord, Employee } from '../types';

interface MachinesViewProps {
  machines: Machine[];
  setMachines: React.Dispatch<React.SetStateAction<Machine[]>>;
  employees: Employee[];
}

export default function MachinesView({ machines, setMachines, employees }: MachinesViewProps) {
  const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);

  // New repair logger states
  const [showRepairForm, setShowRepairForm] = useState(false);
  const [issue, setIssue] = useState('');
  const [solution, setSolution] = useState('');
  const [cost, setCost] = useState(100);
  const [technician, setTechnician] = useState('');

  // Add new dynamic machine
  const [showMachineForm, setShowMachineForm] = useState(false);
  const [mName, setMName] = useState('');
  const [mCode, setMCode] = useState('');
  const [mOperator, setMOperator] = useState('');
  const [mNextMaint, setMNextMaint] = useState('');

  // Maintenance Schedule Updater
  const [scheduleUpdateId, setScheduleUpdateId] = useState<string | null>(null);
  const [scheduleDate, setScheduleDate] = useState('');

  // Mutate Machine Status
  const handleToggleStatus = (id: string, nextStatus: Machine['status']) => {
    setMachines(prev => prev.map(m => m.id === id ? {
      ...m,
      status: nextStatus,
      // If back to running, record date
      lastMaintenance: nextStatus === 'ដំណើរការ' ? new Date().toISOString().split('T')[0] : m.lastMaintenance
    } : m));

    // Update selectedMachine if open
    if (selectedMachine && selectedMachine.id === id) {
      setSelectedMachine(prev => prev ? {
        ...prev,
        status: nextStatus,
        lastMaintenance: nextStatus === 'ដំណើរការ' ? new Date().toISOString().split('T')[0] : prev.lastMaintenance
      } : null);
    }
  };

  // Submit repair log to selected machine
  const handleAddRepairLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMachine || !issue.trim() || !solution.trim() || !technician) {
      alert('សូមបំពេញព័ត៌មានដែលចាំបាច់ទាំងអស់!');
      return;
    }

    const newRepair: RepairRecord = {
      id: `REP-0${(selectedMachine.repairHistory?.length || 0) + 1}`.replace('00', '0'),
      date: new Date().toISOString().split('T')[0],
      issue: issue.trim(),
      solution: solution.trim(),
      cost: Number(cost),
      technician
    };

    setMachines(prev => prev.map(m => {
      if (m.id === selectedMachine.id) {
        const updatedHistory = [newRepair, ...(m.repairHistory || [])];
        return {
          ...m,
          status: 'ដំណើរការ', // Move status back to active after repair completed
          repairHistory: updatedHistory
        };
      }
      return m;
    }));

    // Update selectedMachine in view as well
    setSelectedMachine(prev => {
      if (!prev) return null;
      return {
        ...prev,
        status: 'ដំណើរការ',
        repairHistory: [newRepair, ...(prev.repairHistory || [])]
      };
    });

    // Close form
    setShowRepairForm(false);
    setIssue('');
    setSolution('');
    setCost(100);
    setTechnician('');
  };

  // Submit new machine structure
  const handleCreateMachine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mName.trim() || !mCode.trim() || !mOperator || !mNextMaint) {
      alert('សូមបំពេញព័ត៌មានដែលចាំបាច់ទាំងអស់!');
      return;
    }

    const newId = `MAC-0${machines.length + 1}`.replace('00', '0');
    const newMachine: Machine = {
      id: newId,
      name: mName.trim(),
      code: mCode.trim().toUpperCase(),
      status: 'ដំណើរការ',
      lastMaintenance: new Date().toISOString().split('T')[0],
      nextMaintenance: mNextMaint,
      operator: mOperator,
      repairHistory: []
    };

    setMachines(prev => [...prev, newMachine]);
    setShowMachineForm(false);

    // Reset Form
    setMName('');
    setMCode('');
    setMOperator('');
    setMNextMaint('');
  };

  // Save rescheduled date
  const handleSaveSchedule = (id: string) => {
    if (!scheduleDate) return;
    setMachines(prev => prev.map(m => m.id === id ? {
      ...m,
      nextMaintenance: scheduleDate
    } : m));

    // Update selected in view
    if (selectedMachine && selectedMachine.id === id) {
      setSelectedMachine(prev => prev ? {
        ...prev,
        nextMaintenance: scheduleDate
      } : null);
    }

    setScheduleUpdateId(null);
    setScheduleDate('');
  };

  // Delete machine
  const handleDeleteMachine = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering card selection
    if (confirm('តើអ្នកពិតជាចង់លុបម៉ាស៊ីននេះចេញពីប្រព័ន្ធមែនទេ?')) {
      setMachines(prev => prev.filter(m => m.id !== id));
      if (selectedMachine?.id === id) {
        setSelectedMachine(null);
      }
    }
  };

  const maintStaff = employees.filter(e => e.department === 'ផ្នែកថែទាំម៉ាស៊ីន' || e.position.includes('បច្ចេកទេស'));
  const operatorsList = employees.filter(e => e.department === 'ផ្នែកផលិតកម្ម' || e.department === 'ផ្នែកថែទាំម៉ាស៊ីន');

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 font-sans tracking-wide">
            ការគ្រប់គ្រងម៉ាស៊ីន និងគ្រឿងចក្រ
          </h2>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            បញ្ជីគ្រឿងចក្រផលិតកម្ម តាមដានស្ថានភាពដំណើរការ កាលវិភាគថែទាំ និងប្រវត្តិជួសជុលម៉ាស៊ីននីមួយៗ
          </p>
        </div>
        <button
          id="add-machine-btn"
          onClick={() => {
            setMNextMaint(new Date(Date.now() + 30 * 24 * 60 * 60 * 1051).toISOString().split('T')[0]); // 30 days default
            setShowMachineForm(true);
          }}
          className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs sm:text-sm font-semibold font-sans shadow-lg shadow-emerald-600/35 transition-all flex items-center justify-center gap-2 cursor-pointer self-start"
        >
          <Cpu className="w-4 h-4" /> បន្ថែមម៉ាស៊ីនថ្មី
        </button>
      </div>

      {/* Main Section layout: Machine lists Left (col-span-2) & Info details right (col-span-1) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Machine Cards List (Col-span-2) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4 rounded-2xl shadow-sm">
            <h3 className="font-bold text-slate-850 dark:text-slate-150 text-sm font-sans flex items-center gap-1.5 pb-2.5 border-b border-slate-50 dark:border-slate-800">
              <Settings className="w-4.5 h-4.5 text-emerald-555" /> បញ្ជីគ្រឿងចក្រទាំងឡាយ ({machines.length})
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              {machines.map((m) => {
                const isSelected = selectedMachine?.id === m.id;
                return (
                  <div 
                    key={m.id}
                    id={`machine-card-${m.id}`}
                    onClick={() => setSelectedMachine(m)}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected 
                        ? 'bg-emerald-50/20 dark:bg-emerald-950/10 border-emerald-500 shadow-md ring-1 ring-emerald-500/25' 
                        : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-850 hover:shadow shadow-sm'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-mono font-bold text-slate-400 block">{m.code}</span>
                          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-[13.5px] font-sans mt-0.5 line-clamp-1">
                            {m.name}
                          </h4>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold font-sans shrink-0 ${
                          m.status === 'ដំណើរការ' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400' :
                          m.status === 'កំពុងជួសជុល' ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-450' :
                          m.status === 'ខូច' ? 'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-450' :
                          'bg-slate-100 text-slate-805 dark:bg-slate-800 dark:text-slate-400'
                        }`}>
                          {m.status}
                        </span>
                      </div>

                      {/* Info lines */}
                      <div className="mt-4 space-y-1.5 text-[11px] text-slate-500 font-sans">
                        <div className="flex items-center justify-between">
                          <span>បុគ្គលិកបញ្ជា:</span>
                          <strong className="text-slate-700 dark:text-slate-300">{m.operator}</strong>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>ថែទាំចុងក្រោយ:</span>
                          <span>{m.lastMaintenance}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>កាលវិភាគថែទាំ៖</span>
                          <span className="font-semibold text-slate-700 dark:text-slate-300">{m.nextMaintenance}</span>
                        </div>
                      </div>
                    </div>

                    {/* Quick status controls \& Maintenance scheduling updater inside card footer */}
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1.5">
                        {m.status !== 'ដំណើរការ' && (
                          <button
                            id={`card-run-${m.id}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleStatus(m.id, 'ដំណើរការ');
                            }}
                            className="p-1 px-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-sans text-[10px] font-semibold flex items-center gap-0.5 cursor-pointer"
                          >
                            <Play className="w-3 h-3" /> បើកដំណើរការ
                          </button>
                        )}
                        {m.status === 'ដំណើរការ' && (
                          <>
                            <button
                              id={`card-repair-${m.id}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleStatus(m.id, 'កំពុងជួសជុល');
                              }}
                              className="p-1 px-2.5 bg-rose-50 text-rose-750 dark:bg-rose-950/20 dark:text-rose-400 rounded font-sans text-[10px] font-semibold flex items-center gap-0.5 cursor-pointer"
                            >
                              <Wrench className="w-3 h-3" /> កត់ត្រាខូច/ជួសជុល
                            </button>
                            <button
                              id={`card-stop-${m.id}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleStatus(m.id, 'ឈប់សម្រាក');
                              }}
                              className="p-1 px-2.5 bg-slate-50 text-slate-700 dark:bg-slate-800 dark:text-slate-350 rounded font-sans text-[10px] cursor-pointer"
                            >
                              បិទសម្រាក
                            </button>
                          </>
                        )}
                      </div>

                      {/* Delete command */}
                      <button
                        id={`delete-mac-${m.id}`}
                        onClick={(e) => handleDeleteMachine(m.id, e)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded"
                        title="លុបម៉ាស៊ីន"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Machine Detail Panel (Col-span-1) */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm">
            {selectedMachine ? (
              <div className="space-y-4 font-sans text-xs">
                {/* Header */}
                <div className="pb-3 border-b border-slate-50 dark:border-slate-805">
                  <span className="text-[10px] font-mono font-bold text-slate-450">{selectedMachine.code}</span>
                  <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm font-sans mt-0.5">
                    {selectedMachine.name}
                  </h3>
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="text-slate-450 font-sans">ស្ថានភាពបច្ចុប្បន្ន៖</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold ${
                      selectedMachine.status === 'ដំណើរការ' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400' :
                      selectedMachine.status === 'កំពុងជួសជុល' ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-450' :
                      selectedMachine.status === 'ខូច' ? 'bg-red-100 text-red-800' : 'bg-slate-50 text-slate-705'
                    }`}>
                      {selectedMachine.status}
                    </span>
                  </div>
                </div>

                {/* Maintenance scheduler widget within selected details */}
                <div className="space-y-2">
                  <h4 className="font-bold text-slate-800 dark:text-slate-205 text-xs flex items-center gap-1.5">
                    <CalendarDays className="w-4 h-4 text-emerald-555" /> កាលវិភាគថែទាំគ្រឿងចក្រ
                  </h4>
                  <div className="p-3 bg-slate-50/50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400 font-sans">កាលបរិច្ឆេទថែទាំ៖</p>
                      <strong className="text-slate-800 dark:text-slate-200 mt-0.5 text-xs font-mono">{selectedMachine.nextMaintenance}</strong>
                    </div>
                    {scheduleUpdateId === selectedMachine.id ? (
                      <div className="flex items-center gap-1">
                        <input
                          id="adjust-maint-date"
                          type="date"
                          value={scheduleDate}
                          onChange={(e) => setScheduleDate(e.target.value)}
                          className="w-28 bg-white dark:bg-slate-900 text-slate-800 p-1 rounded border border-slate-350 text-[10px]"
                        />
                        <button
                          id="save-maint-date"
                          onClick={() => handleSaveSchedule(selectedMachine.id)}
                          className="px-2 py-1 bg-emerald-600 text-white font-semibold text-[9.5px] rounded cursor-pointer"
                        >
                          រក្សា
                        </button>
                      </div>
                    ) : (
                      <button
                        id="edit-maint-date"
                        onClick={() => {
                          setScheduleUpdateId(selectedMachine.id);
                          setScheduleDate(selectedMachine.nextMaintenance);
                        }}
                        className="text-xs text-blue-600 hover:underline font-semibold font-sans cursor-pointer"
                      >
                        កែសម្រួល
                      </button>
                    )}
                  </div>
                </div>

                {/* Repair logger launcher */}
                {selectedMachine.status === 'កំពុងជួសជុល' && (
                  <button
                    id="open-repair-log-btn"
                    onClick={() => setShowRepairForm(true)}
                    className="w-full px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-semibold rounded-xl text-xs sm:text-xs transition shadow flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Wrench className="w-3.5 h-3.5" /> បញ្ចូលព័ត៌មានជួសជុលរួចរាល់
                  </button>
                )}

                {/* Repair Histories lists */}
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-800 dark:text-slate-205 text-xs flex items-center gap-1.5">
                    <Wrench className="w-4 h-4 text-emerald-555" /> ប្រវត្តិជួសជុលម៉ាស៊ីន
                  </h4>

                  <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                    {!selectedMachine.repairHistory || selectedMachine.repairHistory.length === 0 ? (
                      <p className="text-slate-400 dark:text-slate-500 italic text-[11px] font-sans">
                        មិនធ្លាប់មានប្រវត្តិកត់ត្រាជួសជុលឡើយ
                      </p>
                    ) : (
                      selectedMachine.repairHistory.map((rep) => (
                        <div key={rep.id} className="p-3 bg-slate-50/50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-805 space-y-1">
                          <div className="flex justify-between items-center text-[10px] text-slate-400">
                            <span className="font-mono font-bold">{rep.id} (ថ្ងៃ {rep.date})</span>
                            <span className="font-bold text-rose-550 dark:text-rose-400">${rep.cost}</span>
                          </div>
                          <p className="font-semibold text-slate-850 dark:text-slate-200 mt-1">បញ្ហា: {rep.issue}</p>
                          <p className="text-slate-500 italic mt-0.5 text-[10.5px]">ដោះស្រាយ: {rep.solution}</p>
                          <p className="text-[9.5px] text-slate-400 font-sans mt-1">បច្ចេកទេស: <strong className="text-slate-600 dark:text-slate-350">{rep.technician}</strong></p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-24 text-center text-slate-400 dark:text-slate-550 font-sans text-xs flex flex-col items-center justify-center gap-2">
                <Cpu className="w-10 h-10 text-slate-300 dark:text-slate-700" />
                <span>សូមជ្រើសរើសម៉ាស៊ីនមួយក្នុងបញ្ជី <br /> ដើម្បីមើលព័ត៌មានលម្អិត</span>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Floating Modal for Add Machine */}
      {showMachineForm && (
        <div id="machine-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setShowMachineForm(false)} />

          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-xl p-6 z-10 border border-slate-100 dark:border-slate-800 relative animate-in fade-in zoom-in-95 duration-200">
            <button 
              id="close-machine-modal"
              onClick={() => setShowMachineForm(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base sm:text-lg font-bold text-slate-850 dark:text-slate-100 font-sans mb-4 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-emerald-555" /> ចុះបញ្ជីម៉ាស៊ីនផលិតកម្មថ្មី
            </h3>

            <form onSubmit={handleCreateMachine} className="space-y-4 font-sans text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">ឈ្មោះម៉ាស៊ីន / គ្រឿងចក្រ <span className="text-rose-500">*</span></label>
                <input
                  id="form-mac-name"
                  type="text"
                  placeholder="ឧទាហរណ៍: ម៉ាស៊ីនចាក់ពុម្ពប្លាស្ទិក Hydraulic"
                  value={mName}
                  onChange={(e) => setMName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">លេខកូដសម្គាល់ (Code) <span className="text-rose-500">*</span></label>
                  <input
                    id="form-mac-code"
                    type="text"
                    placeholder="ឧទាហរណ៍: M-INJECT-02"
                    value={mCode}
                    onChange={(e) => setMCode(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-805 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">បុគ្គលិកបញ្ជា / ថែទាំ <span className="text-rose-500">*</span></label>
                  <select
                    id="form-mac-operator"
                    value={mOperator}
                    onChange={(e) => setMOperator(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-805 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all cursor-pointer"
                  >
                    <option value="">-- ជ្រើសរើសបុគ្គលិកបញ្ជា --</option>
                    {operatorsList.map(emp => (
                      <option key={emp.id} value={emp.name}>{emp.name} ({emp.position})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5 font-sans">ថ្ងៃថែទាំលើកក្រោយ <span className="text-rose-500">*</span></label>
                <input
                  id="form-mac-nextmaint"
                  type="date"
                  value={mNextMaint}
                  onChange={(e) => setMNextMaint(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-555 transition-all cursor-pointer"
                />
              </div>

              <div className="flex gap-3.5 pt-3">
                <button
                  id="form-mac-cancel"
                  type="button"
                  onClick={() => setShowMachineForm(false)}
                  className="w-1/2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold rounded-xl text-xs cursor-pointer text-center"
                >
                  បោះបង់
                </button>
                <button
                  id="form-mac-submit"
                  type="submit"
                  className="w-1/2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-xs cursor-pointer text-center"
                >
                  រួចរាល់ ចុះបញ្ជី
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Floating Modal for Logging Repair Records */}
      {showRepairForm && selectedMachine && (
        <div id="repair-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setShowRepairForm(false)} />

          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-xl p-6 z-10 border border-slate-100 dark:border-slate-800 relative animate-in fade-in zoom-in-95 duration-200">
            <button 
              id="close-repair-modal"
              onClick={() => setShowRepairForm(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base sm:text-lg font-bold text-slate-850 dark:text-slate-100 font-sans mb-4 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-rose-555" /> កត់ត្រាព័ត៌មានការជួសជុលរួចរាល់ ({selectedMachine.code})
            </h3>

            <form onSubmit={handleAddRepairLog} className="space-y-4 font-sans text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5">បញ្ហាដែលបានកើតឡើង <span className="text-rose-500">*</span></label>
                <input
                  id="form-rep-issue"
                  type="text"
                  placeholder="ឧទាហរណ៍: ការឡើងកំដៅខ្លាំង ឬ ស្ទះផ្លុំកាំបិត"
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5">ដំណោះស្រាយលម្អិត <span className="text-rose-500">*</span></label>
                <textarea
                  id="form-rep-sol"
                  placeholder="ឧទាហរណ៍: បានរុះរើសម្អាតប្រអប់លេខ កែសម្រួលផ្លុំកាំបិត និងប្តូរប្រេងថ្មី"
                  value={solution}
                  onChange={(e) => setSolution(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-808 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-555 transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5">ការចំណាយ ($) <span className="text-rose-500">*</span></label>
                  <input
                    id="form-rep-cost"
                    type="number"
                    value={cost}
                    onChange={(e) => setCost(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5">បច្ចេកទេសជួសជុល <span className="text-rose-500">*</span></label>
                  <select
                    id="form-rep-tech"
                    value={technician}
                    onChange={(e) => setTechnician(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-805 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all cursor-pointer"
                  >
                    <option value="">-- ជ្រើសរើសម្ចាស់ជាង --</option>
                    {maintStaff.map(emp => (
                      <option key={emp.id} value={emp.name}>{emp.name} ({emp.position})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-3.5 pt-3">
                <button
                  id="form-rep-cancel"
                  type="button"
                  onClick={() => setShowRepairForm(false)}
                  className="w-1/2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold rounded-xl text-xs cursor-pointer text-center"
                >
                  បោះបង់
                </button>
                <button
                  id="form-rep-submit"
                  type="submit"
                  className="w-1/2 px-4 py-2.5 bg-rose-650 hover:bg-rose-600 text-white font-semibold rounded-xl text-xs cursor-pointer text-center"
                >
                  រក្សាទុកប្រវត្តិ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
