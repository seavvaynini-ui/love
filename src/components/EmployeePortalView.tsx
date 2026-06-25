/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  MapPin, 
  Phone, 
  DollarSign, 
  CalendarDays, 
  Clock, 
  CheckCircle2, 
  UserX,
  Clock3,
  Calendar,
  AlertTriangle
} from 'lucide-react';
import { Employee, Attendance } from '../types';

interface EmployeePortalViewProps {
  attendanceList: Attendance[];
  setAttendanceList: React.Dispatch<React.SetStateAction<Attendance[]>>;
}

export default function EmployeePortalView({ attendanceList, setAttendanceList }: EmployeePortalViewProps) {
  // Demo Employee details: matching pre-defined info or we can mock Mao Sopheak (ម៉ៅ សុភ័ក្រ)
  const currentEmployee: Employee = {
    id: "EMP-007",
    name: "ម៉ៅ សុភ័ក្រ",
    gender: "ប្រុស",
    position: "បុគ្គលិកបច្ចេកទេសខ្សែសង្វាក់ (Chain Tech)",
    department: "ផ្នែកផលិតកម្ម (Production)",
    phone: "099 888 777",
    salary: 450,
    joinDate: "2024-03-12",
    status: "កំពុងធ្វើការ"
  };

  const myAttendance = attendanceList.filter(a => a.employeeName === currentEmployee.name);
  const todayDateString = new Date().toISOString().split('T')[0];
  const todayRecord = attendanceList.find(a => a.employeeName === currentEmployee.name && a.date === todayDateString);

  const [clockInTime, setClockInTime] = useState(todayRecord?.clockIn || '');
  const [clockOutTime, setClockOutTime] = useState(todayRecord?.clockOut || '');
  const [justClocked, setJustClocked] = useState(false);

  // Auto-Clock In trigger
  const handleClockIn = () => {
    const timeNow = new Date().toLocaleTimeString('en-US', { hour12: false }).substring(0, 5);
    setClockInTime(timeNow);
    
    const newRecord: Attendance = {
      id: `ATT-${(attendanceList.length + 1).toString().padStart(3, '0')}`,
      employeeId: currentEmployee.id,
      employeeName: currentEmployee.name,
      department: currentEmployee.department,
      date: todayDateString,
      clockIn: timeNow,
      status: 'វត្តមាន'
    };

    setAttendanceList(prev => [newRecord, ...prev]);
    setJustClocked(true);
    setTimeout(() => setJustClocked(false), 3000);
  };

  // Clock Out trigger
  const handleClockOut = () => {
    const timeNow = new Date().toLocaleTimeString('en-US', { hour12: false }).substring(0, 5);
    setClockOutTime(timeNow);

    setAttendanceList(prev => prev.map(a => {
      if (a.employeeName === currentEmployee.name && a.date === todayDateString) {
        return {
          ...a,
          clockOut: timeNow
        };
      }
      return a;
    }));
    setJustClocked(true);
    setTimeout(() => setJustClocked(false), 3000);
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'វត្តមាន':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400';
      case 'ច្បាប់':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-400';
      case 'យឺត':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400';
      default:
        return 'bg-rose-100 text-rose-800 dark:bg-rose-955/40 dark:text-rose-455';
    }
  };

  return (
    <div className="space-y-6">
      {/* Dynamic welcome greeting banner */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 font-sans tracking-wide">
          ផតថលបុគ្គលិក (Employee Workspace)
        </h2>
        <p className="text-xs text-slate-500 font-sans mt-0.5">
          ពិនិត្យព័ត៌មានផ្ទាល់ខ្លួន កត់ត្រាវត្តមានប្រចាំថ្ងៃ និងតាមដានរបាយការណ៍ផ្ទាល់ខ្លួន
        </p>
      </div>

      {justClocked && (
        <div id="checkin-success-alert" className="p-4 bg-emerald-50 dark:bg-emerald-950/15 border border-emerald-150 dark:border-emerald-900/60 rounded-2xl flex items-center justify-between text-emerald-800 dark:text-emerald-400 animate-bounce">
          <div className="flex items-center gap-2.5 text-xs font-sans">
            <CheckCircle2 className="w-5 h-5" />
            <span>ព័ត៌មានវត្តមានត្រូវបានកែប្រែដោយជោគជ័យក្នុងប្រព័ន្ធ!</span>
          </div>
        </div>
      )}

      {/* Grid wrapper */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card & Action Info Column */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-6 shadow-sm relative overflow-hidden">
            {/* Top design accent */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-500 to-indigo-600" />
            
            <div className="flex flex-col items-center text-center mt-3 pb-6 border-b border-slate-100 dark:border-slate-850">
              <div className="w-20 h-20 bg-indigo-50 dark:bg-slate-800 border-2 border-indigo-200 dark:border-slate-700 text-indigo-700 dark:text-indigo-400 font-bold rounded-full flex items-center justify-center font-sans text-2xl shadow-inner mb-4">
                មស
              </div>
              <h3 className="font-bold text-slate-850 dark:text-slate-100 text-base font-sans">{currentEmployee.name}</h3>
              <span className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-705 dark:text-indigo-455 rounded-full font-sans text-[10px] font-bold mt-1.5">{currentEmployee.position}</span>
            </div>

            <div className="py-6 space-y-4 font-sans text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-450 flex items-center gap-1.5"><User className="w-4 h-4 text-slate-400" /> លេខកូដបុគ្គលិក</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-100">{currentEmployee.id}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-450 flex items-center gap-1.5"><MapPin className="w-4 h-4 text-slate-400" /> ផ្នែកការងារ</span>
                <span className="font-bold text-slate-800 dark:text-slate-100">{currentEmployee.department}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-450 flex items-center gap-1.5"><Phone className="w-4 h-4 text-slate-400" /> លេខទូរស័ព្ទ</span>
                <span className="font-mono text-slate-800 dark:text-slate-100">{currentEmployee.phone}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-450 flex items-center gap-1.5"><DollarSign className="w-4 h-4 text-slate-400" /> ប្រាក់បៀវត្សរ៍</span>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">${currentEmployee.salary}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-450 flex items-center gap-1.5"><CalendarDays className="w-4 h-4 text-slate-400" /> ថ្ងៃចូលការងារ</span>
                <span className="font-mono text-slate-800 dark:text-slate-100">{currentEmployee.joinDate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-450 flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-slate-400" /> ស្ថានភាពការងារ</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400 font-bold">{currentEmployee.status}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Attendance interactive tracking area (Col-span-2) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Attendance Clock-in interactive panel */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-6 shadow-sm">
            <h3 className="font-bold text-slate-850 dark:text-slate-100 text-sm font-sans flex items-center gap-1.5 mb-5">
              <Clock className="w-4.5 h-4.5 text-emerald-555" /> កត់ត្រាវត្តមានប្រចាំថ្ងៃ (Today's Attendance)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              {/* Dynamic current clock state widget */}
              <div className="p-4 bg-slate-50 dark:bg-slate-850/50 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center text-center">
                <Calendar className="w-8 h-8 text-indigo-500 mb-2" />
                <span className="text-[11px] text-slate-400 font-mono font-bold">ថ្ងៃទី {todayDateString}</span>
                <h4 className="text-2xl font-bold text-slate-800 dark:text-slate-100 font-mono mt-1">ម៉ោងការងារ</h4>
                <div className="flex gap-4 mt-3 font-mono text-xs">
                  <div className="text-center">
                    <span className="text-[10px] block text-slate-450">ម៉ោងចូល:</span>
                    <strong className="text-emerald-650 text-sm">{clockInTime || '--:--'}</strong>
                  </div>
                  <div className="w-px h-8 bg-slate-300 dark:bg-slate-700" />
                  <div className="text-center">
                    <span className="text-[10px] block text-slate-450">ម៉ោងចេញ:</span>
                    <strong className="text-rose-650 text-sm">{clockOutTime || '--:--'}</strong>
                  </div>
                </div>
              </div>

              {/* Clock Buttons action details */}
              <div className="space-y-3.5">
                {!clockInTime ? (
                  <button
                    id="employee-clockin-btn"
                    onClick={handleClockIn}
                    className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-505 text-white font-bold font-sans rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer"
                  >
                    <Clock3 className="w-4.5 h-4.5" /> ស្កេនចូលបំពេញការងារ (Clock In)
                  </button>
                ) : (
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400 rounded-2xl border border-emerald-100 dark:border-emerald-900/40 text-center font-sans text-xs">
                    ✅ អ្នកបានកត់ត្រាម៉ោងចូលរួចរាល់ហើយ! (ម៉ោង {clockInTime})
                  </div>
                )}

                {clockInTime && !clockOutTime ? (
                  <button
                    id="employee-clockout-btn"
                    onClick={handleClockOut}
                    className="w-full py-3.5 bg-rose-600 hover:bg-rose-505 text-white font-bold font-sans rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-rose-500/20 cursor-pointer"
                  >
                    <Clock3 className="w-4.5 h-4.5" /> ស្កេនចេញសម្រាក (Clock Out)
                  </button>
                ) : clockOutTime ? (
                  <div className="p-3 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-805 dark:text-indigo-400 rounded-2xl border border-indigo-100 dark:border-indigo-900/40 text-center font-sans text-xs">
                    🏠 អ្នកបានកត់ត្រាម៉ោងចេញរួចរាល់ហើយ! (ម៉ោង {clockOutTime})
                  </div>
                ) : null}

                <p className="text-[10px] text-slate-450 leading-relaxed font-sans block text-center">
                  * សម្គាល់៖ ការកត់ត្រាវត្តមាននឹងត្រូវរក្សាទុក និងផ្ញើទៅកាន់ផ្នែកគ្រប់គ្រងធនធានមនុស្ស។
                </p>
              </div>
            </div>
          </div>

          {/* Personal attendance logs list */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-6 shadow-sm">
            <h3 className="font-bold text-slate-850 dark:text-slate-100 text-sm font-sans flex items-center gap-1.5 mb-4">
              <CalendarDays className="w-4.5 h-4.5 text-indigo-555" /> ประវត្តិវត្តមានផ្ទាល់ខ្លួន (Personal Attendance Logs)
            </h3>

            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-850 text-slate-500 dark:text-slate-400 text-[10.5px] font-bold font-sans border-b border-slate-100 dark:border-slate-850">
                    <th className="px-4 py-3">កាលបរិច្ឆេទ</th>
                    <th className="px-4 py-3 text-center">ម៉ោងចូល</th>
                    <th className="px-4 py-3 text-center">ម៉ោងចេញ</th>
                    <th className="px-4 py-3 text-center">ស្ថានភាព</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-850 text-slate-700 dark:text-slate-300 font-sans">
                  {myAttendance.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                        មិនទាន់មានប្រវត្តិវត្តមានត្រូវបានកត់ត្រានៅឡើយទេ
                      </td>
                    </tr>
                  ) : (
                    myAttendance.map((rec) => (
                      <tr key={rec.id} className="hover:bg-slate-50/40">
                        <td className="px-4 py-3.5 font-mono text-slate-800 dark:text-slate-205">{rec.date}</td>
                        <td className="px-4 py-3.5 text-center font-mono text-emerald-600 dark:text-emerald-400 font-bold">{rec.clockIn || '--:--'}</td>
                        <td className="px-4 py-3.5 text-center font-mono text-rose-600 dark:text-rose-400 font-bold">{rec.clockOut || '--:--'}</td>
                        <td className="px-4 py-3.5 text-center">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getStatusStyle(rec.status)}`}>
                            {rec.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
