/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  UserPlus, 
  Check, 
  X, 
  UserMinus,
  AlertCircle
} from 'lucide-react';
import { Employee } from '../types';

interface EmployeesViewProps {
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
  searchTerm: string;
}

export default function EmployeesView({ employees, setEmployees, searchTerm }: EmployeesViewProps) {
  const [localSearch, setLocalSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingEmp, setEditingEmp] = useState<Employee | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'ប្រុស' | 'ស្រី'>('ប្រុស');
  const [position, setPosition] = useState('');
  const [department, setDepartment] = useState('ផ្នែកផលិតកម្ម');
  const [phone, setPhone] = useState('');
  const [salary, setSalary] = useState(350);
  const [joinDate, setJoinDate] = useState('');
  const [status, setStatus] = useState<'កំពុងធ្វើការ' | 'ព្យួរការងារ' | 'ឈប់ធ្វើការ'>('កំពុងធ្វើការ');

  const departments = [
    'ផ្នែករដ្ឋបាល',
    'ផ្នែកផលិតកម្ម',
    'ផ្នែកវេចខ្ចប់',
    'ផ្នែកឃ្លាំងស្ដុក',
    'ផ្នែកបញ្ជាគុណភាព QA',
    'ផ្នែកថែទាំម៉ាស៊ីន'
  ];

  // Open form to add
  const handleOpenAdd = () => {
    setEditingEmp(null);
    setName('');
    setGender('ប្រុស');
    setPosition('');
    setDepartment('ផ្នែកផលិតកម្ម');
    setPhone('');
    setSalary(350);
    setJoinDate(new Date().toISOString().split('T')[0]);
    setStatus('កំពុងធ្វើការ');
    setShowForm(true);
  };

  // Open form to edit
  const handleOpenEdit = (emp: Employee) => {
    setEditingEmp(emp);
    setName(emp.name);
    setGender(emp.gender);
    setPosition(emp.position);
    setDepartment(emp.department);
    setPhone(emp.phone);
    setSalary(emp.salary);
    setJoinDate(emp.joinDate);
    setStatus(emp.status);
    setShowForm(true);
  };

  // Delete employee
  const handleDelete = (id: string) => {
    if (confirm('តើអ្នកពិតជាចង់លុបបុគ្គលិកនេះចេញពីប្រព័ន្ធមែនទេ?')) {
      setEmployees(prev => prev.filter(emp => emp.id !== id));
    }
  };

  // Save (Add or Update)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !position.trim() || !phone.trim() || !joinDate) {
      alert('សូមបំពេញព័ត៌មានដែលចាំបាច់ទាំងអស់!');
      return;
    }

    if (editingEmp) {
      // Edit mode
      setEmployees(prev => prev.map(emp => emp.id === editingEmp.id ? {
        ...emp,
        name,
        gender,
        position,
        department,
        phone,
        salary: Number(salary),
        joinDate,
        status
      } : emp));
    } else {
      // Add mode
      const newId = `EMP-0${employees.length + 1}`.replace('00', '0'); // Helper to generate ID
      const newEmp: Employee = {
        id: newId,
        name,
        gender,
        position,
        department,
        phone,
        salary: Number(salary),
        joinDate,
        status
      };
      setEmployees(prev => [newEmp, ...prev]);
    }

    setShowForm(false);
  };

  // Combine parent searching with local searching
  const combinedSearch = (searchTerm || localSearch).toLowerCase();
  const filteredEmployees = employees.filter(emp => {
    return (
      emp.name.toLowerCase().includes(combinedSearch) ||
      emp.id.toLowerCase().includes(combinedSearch) ||
      emp.position.toLowerCase().includes(combinedSearch) ||
      emp.department.toLowerCase().includes(combinedSearch) ||
      emp.phone.includes(combinedSearch)
    );
  });

  // Calculate HR summary facts
  const activeCount = employees.filter(e => e.status === 'កំពុងធ្វើការ').length;
  const femaleCount = employees.filter(e => e.gender === 'ស្រី').length;
  const maleCount = employees.filter(e => e.gender === 'ប្រុស').length;
  const totalSalaries = employees
    .filter(e => e.status === 'កំពុងធ្វើការ')
    .reduce((sum, current) => sum + current.salary, 0);

  return (
    <div className="space-y-6">
      {/* Title & Add Employee button row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 font-sans tracking-wide">
            ការគ្រប់គ្រងព័ត៌មានបុគ្គលិក
          </h2>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            បន្ថែម កែប្រែព័ត៌មាន លុប និងចាត់ចែងផ្នែកការងាររបស់បុគ្គលិកគ្រប់ផ្នែក
          </p>
        </div>
        <button
          id="add-employee-btn"
          onClick={handleOpenAdd}
          className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs sm:text-sm font-semibold font-sans shadow-lg shadow-emerald-600/35 transition-all flex items-center justify-center gap-2 cursor-pointer self-start"
        >
          <UserPlus className="w-4 h-4" /> បន្ថែមបុគ្គលិកថ្មី
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-450 rounded-xl">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-sans font-semibold block">បុគ្គលិកកំពុងបំពេញការងារ</span>
            <span className="text-xl font-bold text-slate-800 dark:text-slate-100 font-mono">{activeCount} នាក់</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-450 rounded-xl">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-sans font-semibold block">បុគ្គលិកនារី (ខ្ពស់សរុប)</span>
            <span className="text-xl font-bold text-slate-800 dark:text-slate-100 font-mono">{femaleCount} នាក់</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-450 rounded-xl">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-sans font-semibold block">បុគ្គលិកបុរស (ខ្ពស់សរុប)</span>
            <span className="text-xl font-bold text-slate-800 dark:text-slate-100 font-mono">{maleCount} នាក់</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-450 rounded-xl">
            <span className="font-extrabold text-base font-sans">$</span>
          </div>
          <div>
            <span className="text-[11px] text-slate-400 font-sans font-semibold block">ការចំណាយប្រាក់ខែបច្ចុប្បន្ន</span>
            <span className="text-xl font-bold text-slate-800 dark:text-slate-100 font-mono">${totalSalaries.toLocaleString()}/ខែ</span>
          </div>
        </div>
      </div>

      {/* Search and Table box */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl shadow-sm overflow-hidden transition-all">
        {/* Local search bar for mobile or contextual navigation */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-850 flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:max-w-xs">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              id="emp-local-search"
              type="text"
              placeholder="ស្វែងរកតាមឈ្មោះ, តួនាទី, លេខទូរស័ព្ទ..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800/40 text-slate-800 dark:text-slate-100 placeholder-slate-400 text-xs pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            />
          </div>
          {localSearch && (
            <button 
              id="clear-search-btn"
              onClick={() => setLocalSearch('')} 
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs font-sans font-medium"
            >
              លុបការស្វែងរក
            </button>
          )}
          <span className="text-xs text-slate-500 font-sans ml-auto">
            រកឃើញលទ្ធផល: <strong className="font-mono text-slate-800 dark:text-slate-200 font-bold">{filteredEmployees.length}</strong> នាក់
          </span>
        </div>

        {/* HR Table List */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850/60 text-slate-700 dark:text-slate-350 text-[12px] font-bold font-sans border-b border-slate-100 dark:border-slate-850">
                <th className="px-5 py-4">អត្តលេខ</th>
                <th className="px-5 py-4">ឈ្មោះបុគ្គលិក</th>
                <th className="px-5 py-4">ភេទ</th>
                <th className="px-5 py-4">ផ្នែកការងារ</th>
                <th className="px-5 py-4">តួនាទី</th>
                <th className="px-5 py-4">លេខទូរស័ព្ទ</th>
                <th className="px-5 py-4">ប្រាក់ខែ</th>
                <th className="px-5 py-4">ថ្ងៃចូលការងារ</th>
                <th className="px-5 py-4">ស្ថានភាព</th>
                <th className="px-5 py-4 text-center">សកម្មភាព</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-850 text-[13px]">
              {filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-5 py-12 text-center text-slate-400 dark:text-slate-500 font-sans">
                    មិនមានទិន្នន័យបុគ្គលិកត្រូវគ្នាទេ
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 text-slate-700 dark:text-slate-300">
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-slate-500">{emp.id}</td>
                    <td className="px-5 py-3.5 font-sans font-semibold text-slate-900 dark:text-slate-100">{emp.name}</td>
                    <td className="px-5 py-3.5 font-sans">
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
                        emp.gender === 'ស្រី' ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-400' : 'bg-sky-50 text-sky-700 dark:bg-sky-950/20 dark:text-sky-400'
                      }`}>
                        {emp.gender}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-sans text-xs text-slate-800 dark:text-slate-200">{emp.department}</td>
                    <td className="px-5 py-3.5 font-sans text-xs">{emp.position}</td>
                    <td className="px-5 py-3.5 font-mono text-xs">{emp.phone}</td>
                    <td className="px-5 py-3.5 font-mono font-bold text-xs text-emerald-600 dark:text-emerald-450">${emp.salary}</td>
                    <td className="px-5 py-3.5 font-sans text-xs text-slate-500">{emp.joinDate}</td>
                    <td className="px-5 py-3.5 font-sans">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold ${
                        emp.status === 'កំពុងធ្វើការ' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400' :
                        emp.status === 'ព្យួរការងារ' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400' :
                        'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-400'
                      }`}>
                        {emp.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          id={`edit-emp-${emp.id}`}
                          onClick={() => handleOpenEdit(emp)}
                          className="p-1.5 text-blue-600 hover:text-white hover:bg-blue-600 rounded-lg transition-colors cursor-pointer"
                          title="កែសម្រួលព័ត៌មាន"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          id={`delete-emp-${emp.id}`}
                          onClick={() => handleDelete(emp.id)}
                          className="p-1.5 text-rose-600 hover:text-white hover:bg-rose-600 rounded-lg transition-colors cursor-pointer"
                          title="លុបចោល"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Floating Modal for Add/Edit Employee */}
      {showForm && (
        <div id="employee-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* backdrop */}
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setShowForm(false)} />

          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-xl shadow-black/25 p-6 z-10 border border-slate-100 dark:border-slate-800 relative animate-in fade-in zoom-in-95 duration-200">
            <button 
              id="close-emp-modal"
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base sm:text-lg font-bold text-slate-850 dark:text-slate-100 font-sans mb-4 flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-emerald-555" />
              {editingEmp ? 'កែសម្រួលព័ត៌មានបុគ្គលិក' : 'បន្ថែមបុគ្គលិកថ្មី'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold font-sans mb-1.5">ឈ្មោះបុគ្គលិក <span className="text-rose-500">*</span></label>
                <input
                  id="form-emp-name"
                  type="text"
                  placeholder="ឧទាហរណ៍: សុខ ជា"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 focus:border-transparent transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold font-sans mb-1.5">ភេទ <span className="text-rose-500">*</span></label>
                  <select
                    id="form-emp-gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value as 'ប្រុស' | 'ស្រី')}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all cursor-pointer"
                  >
                    <option value="ប្រុស">ប្រុស</option>
                    <option value="ស្រី">ស្រី</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold font-sans mb-1.5">លេខទូរស័ព្ទ <span className="text-rose-500">*</span></label>
                  <input
                    id="form-emp-phone"
                    type="text"
                    placeholder="ឧទាហរណ៍: 012 345 678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold font-sans mb-1.5">ផ្នែកការងារ <span className="text-rose-500">*</span></label>
                  <select
                    id="form-emp-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all cursor-pointer"
                  >
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold font-sans mb-1.5">តួនាទីបំពេញការងារ <span className="text-rose-500">*</span></label>
                  <input
                    id="form-emp-pos"
                    type="text"
                    placeholder="ឧទាហរណ៍: បុគ្គលិកផលិត"
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold font-sans mb-1.5">ប្រាក់បៀវត្សរ៍ប្រចាំខែ ($) <option>ជាដុល្លារ</option></label>
                  <input
                    id="form-emp-sal"
                    type="number"
                    value={salary}
                    onChange={(e) => setSalary(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold font-sans mb-1.5">ថ្ងៃចាប់ផ្តើមការងារ <span className="text-rose-500">*</span></label>
                  <input
                    id="form-emp-joindate"
                    type="date"
                    value={joinDate}
                    onChange={(e) => setJoinDate(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all cursor-pointer"
                  />
                </div>
              </div>

              {editingEmp && (
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-semibold font-sans mb-1.5">ស្ថានភាពការងារ <span className="text-rose-500">*</span></label>
                  <select
                    id="form-emp-status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value as 'កំពុងធ្វើការ' | 'ព្យួរការងារ' | 'ឈប់ធ្វើការ')}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all cursor-pointer"
                  >
                    <option value="កំពុងធ្វើការ">កំពុងធ្វើការ</option>
                    <option value="ព្យួរការងារ">ព្យួរការងារ (Suspended)</option>
                    <option value="ឈប់ធ្វើការ">ឈប់ធ្វើការ (Resigned)</option>
                  </select>
                </div>
              )}

              <div className="flex gap-3.5 pt-3">
                <button
                  id="form-cancel-btn"
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="w-1/2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-xl text-xs cursor-pointer text-center"
                >
                  បោះបង់
                </button>
                <button
                  id="form-submit-btn"
                  type="submit"
                  className="w-1/2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-xs cursor-pointer text-center"
                >
                  {editingEmp ? 'រក្សាទុកការកែប្រែ' : 'បន្ថែមជាផ្លូវការ'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
