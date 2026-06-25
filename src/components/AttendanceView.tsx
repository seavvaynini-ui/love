/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  MapPin, 
  Clock, 
  UserCheck, 
  UserX, 
  Calendar,
  Plus, 
  FileText,
  AlertCircle
} from 'lucide-react';
import { Attendance, Employee } from '../types';

interface AttendanceViewProps {
  attendanceList: Attendance[];
  setAttendanceList: React.Dispatch<React.SetStateAction<Attendance[]>>;
  employees: Employee[];
}

export default function AttendanceView({ attendanceList, setAttendanceList, employees }: AttendanceViewProps) {
  // Input fields for recording attendance
  const [selectedEmpId, setSelectedEmpId] = useState('');
  const [status, setStatus] = useState<'វត្តមាន' | 'ច្បាប់' | 'អវត្តមាន' | 'យឺត'>('វត្តមាន');
  const [clockIn, setClockIn] = useState('08:00');
  const [clockOut, setClockOut] = useState('17:00');
  const [notes, setNotes] = useState('');

  // Save attendance log
  const handleSaveAttendance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmpId) {
      alert('សូមជ្រើសរើសបុគ្គលិកម្នាក់!');
      return;
    }

    const matchedEmp = employees.find(emp => emp.id === selectedEmpId);
    if (!matchedEmp) return;

    // Check if employee already has attendance today. If yes, overwrite or edit it.
    const todayDate = new Date().toISOString().split('T')[0];
    const exists = attendanceList.find(a => a.employeeId === selectedEmpId && a.date === todayDate);

    if (exists) {
      // Update
      setAttendanceList(prev => prev.map(item => item.id === exists.id ? {
        ...item,
        status,
        clockIn: status === 'វត្តមាន' || status === 'យឺត' ? clockIn : undefined,
        clockOut: (status === 'វត្តមាន' || status === 'យឺត') && clockOut ? clockOut : undefined,
        notes: notes || undefined
      } : item));
    } else {
      // Create new
      const newAttendance: Attendance = {
        id: `ATT-20260622-${attendanceList.length + 1}`,
        employeeId: selectedEmpId,
        employeeName: matchedEmp.name,
        department: matchedEmp.department,
        date: todayDate,
        clockIn: status === 'វត្តមាន' || status === 'យឺត' ? clockIn : undefined,
        clockOut: (status === 'វត្តមាន' || status === 'យឺត') && clockOut ? clockOut : undefined,
        status,
        notes: notes || undefined
      };
      setAttendanceList(prev => [newAttendance, ...prev]);
    }

    // Reset fields
    setSelectedEmpId('');
    setStatus('វត្តមាន');
    setClockIn('08:00');
    setClockOut('17:00');
    setNotes('');
  };

  // Quick stats calculations
  const presentCount = attendanceList.filter(a => a.status === 'វត្តមាន').length;
  const lateCount = attendanceList.filter(a => a.status === 'យឺត').length;
  const excusedCount = attendanceList.filter(a => a.status === 'ច្បាប់').length;
  const absentCount = attendanceList.filter(a => a.status === 'អវត្តមាន').length;

  const totalLogCount = presentCount + lateCount + excusedCount + absentCount;

  // List of absentees today (either absent or on leave)
  const absenteeList = attendanceList.filter(a => a.status === 'អវត្តមាន' || a.status === 'ច្បាប់');

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 font-sans tracking-wide">
          ការគ្រប់គ្រងវត្តមានការងារ (Attendance Registry)
        </h2>
        <p className="text-xs text-slate-500 font-sans mt-0.5">
          កត់ត្រាម៉ោងបញ្ជូល-ម៉ោងចេញការងារប្រចាំថ្ងៃ វត្តមាន យឺតយ៉ាវ និងឈប់សម្រាកមានច្បាប់របស់បុគ្គលិកទាំងអស់
        </p>
      </div>

      {/* Grid of stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 p-4 rounded-2xl flex items-center gap-3">
          <div className="p-2.5 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 rounded-xl">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-sans block">វត្តមានទាន់ពេល</span>
            <span className="text-lg font-bold text-slate-800 dark:text-slate-100 font-mono">{presentCount} នាក់</span>
          </div>
        </div>

        <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40 p-4 rounded-2xl flex items-center gap-3">
          <div className="p-2.5 bg-amber-500/15 text-amber-600 dark:text-amber-405 rounded-xl">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-sans block">យឺតយ៉ាវ</span>
            <span className="text-lg font-bold text-slate-800 dark:text-slate-100 font-mono">{lateCount} នាក់</span>
          </div>
        </div>

        <div className="bg-sky-50 dark:bg-sky-950/20 border border-sky-100 dark:border-sky-900/40 p-4 rounded-2xl flex items-center gap-3">
          <div className="p-2.5 bg-sky-500/15 text-sky-600 dark:text-sky-450 rounded-xl">
            <ClipboardCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-sans block">សុំច្បាប់សម្រាក</span>
            <span className="text-lg font-bold text-slate-800 dark:text-slate-100 font-mono">{excusedCount} នាក់</span>
          </div>
        </div>

        <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 p-4 rounded-2xl flex items-center gap-3">
          <div className="p-2.5 bg-rose-500/15 text-rose-600 dark:text-rose-455 rounded-xl">
            <UserX className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-sans block">អវត្តមានអត់ច្បាប់</span>
            <span className="text-lg font-bold text-slate-800 dark:text-slate-100 font-mono">{absentCount} នាក់</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left column: Clock-in/out Formulator */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base font-sans pb-3 border-b border-slate-50 dark:border-slate-800 mb-4 flex items-center gap-1.5">
              <Clock className="w-5 h-5 text-emerald-555" /> កត់ត្រាវត្តមានថ្មី ប្រចាំថ្ងៃ
            </h3>

            <form onSubmit={handleSaveAttendance} className="space-y-4 font-sans text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5">ជ្រើសរើសបុគ្គលិក <span className="text-rose-500">*</span></label>
                <select
                  id="att-emp-select"
                  value={selectedEmpId}
                  onChange={(e) => setSelectedEmpId(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-550 transition-all cursor-pointer"
                >
                  <option value="">-- សូមជ្រើសរើសបុគ្គលិក --</option>
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.position} - {emp.department})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5">ស្ថានភាពវត្តមាន <span className="text-rose-500">*</span></label>
                <div className="grid grid-cols-2 gap-2">
                  {(['វត្តមាន', 'យឺត', 'ច្បាប់', 'អវត្តមាន'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      id={`att-status-btn-${st}`}
                      onClick={() => setStatus(st)}
                      className={`p-2.5 rounded-xl font-semibold border text-center transition-all cursor-pointer ${
                        status === st 
                          ? 'bg-emerald-600 text-white border-transparent shadow-sm' 
                          : 'bg-slate-50/50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {(status === 'វត្តមាន' || status === 'យឺត') && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5">ម៉ោងចូលការងារ <span className="text-slate-400 text-[10px]">(08:00 ព្រឹក)</span></label>
                    <input
                      id="att-clockin"
                      type="text"
                      placeholder="ឧទាហរណ៍: 07:45"
                      value={clockIn}
                      onChange={(e) => setClockIn(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-555 transition-all text-center font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5">ម៉ោងចេញការងារ <span className="text-slate-400 text-[10px]">(17:00 ល្ងាច)</span></label>
                    <input
                      id="att-clockout"
                      type="text"
                      placeholder="ឧទាហរណ៍: 17:05"
                      value={clockOut}
                      onChange={(e) => setClockOut(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-555 transition-all text-center font-mono"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-semibold mb-1.5">កំណត់សម្គាល់ (បើមាន)</label>
                <textarea
                  id="att-notes"
                  placeholder="មូលហេតុការឈប់សម្រាកឬការយឺតយ៉ាវ..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-150 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-emerald-555 transition-all"
                />
              </div>

              <button
                id="att-submit-btn"
                type="submit"
                className="w-full px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-xs sm:text-sm cursor-pointer shadow-md transition-all text-center mt-2"
              >
                កត់ត្រា និងរក្សាទុកជាផ្លូវការ
              </button>
            </form>
          </div>
        </div>

        {/* Right column: Presence list & absence list tables */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm xl:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-50 dark:border-slate-800 mb-4 ">
              <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base font-sans flex items-center gap-1.5">
                <ClipboardCheck className="w-5 h-5 text-emerald-555" /> របាយការណ៍វត្តមានថ្ងៃនេះ
              </h3>
              <span className="text-[11px] text-slate-400 font-sans">កត់ត្រាសរុប: {totalLogCount} / {employees.length} នាក់</span>
            </div>

            <div className="space-y-4">
              {/* Daily attendance table list */}
              <div className="overflow-y-auto max-h-76 pr-1">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-slate-500 dark:text-slate-400 text-[11px] font-bold font-sans border-b border-slate-100 dark:border-slate-850 pb-2">
                      <th className="pb-2">ឈ្មោះបុគ្គលិក</th>
                      <th className="pb-2">ផ្នែកការងារ</th>
                      <th className="pb-2 text-center">ម៉ោងចូល/ចេញ</th>
                      <th className="pb-2 text-center">ស្ថានភាព</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-850 text-xs text-slate-700 dark:text-slate-300">
                    {attendanceList.map((a) => (
                      <tr key={a.id} className="hover:bg-slate-50/50">
                        <td className="py-2.5 font-sans font-semibold text-slate-900 dark:text-slate-100">{a.employeeName}</td>
                        <td className="py-2.5 font-sans text-slate-500">{a.department}</td>
                        <td className="py-2.5 text-center font-mono font-bold text-[11px]">
                          {a.status === 'វត្តមាន' || a.status === 'យឺត' ? (
                            <span>{a.clockIn || '--:--'} / {a.clockOut || '--:--'}</span>
                          ) : (
                            <span className="text-slate-400">សូន្យ</span>
                          )}
                        </td>
                        <td className="py-2.5 text-center">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold font-sans ${
                            a.status === 'វត្តមាន' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400' :
                            a.status === 'យឺត' ? 'bg-amber-100 text-amber-805 dark:bg-amber-950/40 dark:text-amber-400' :
                            a.status === 'ច្បាប់' ? 'bg-sky-100 text-sky-800 dark:bg-sky-950/40 dark:text-sky-400' :
                            'bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-450'
                          }`}>
                            {a.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Absentee section widget */}
              <div className="border-t border-slate-100 dark:border-slate-800 pt-4 mt-2">
                <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs font-sans mb-3 flex items-center gap-1.5 text-rose-600">
                  <UserX className="w-4 h-4" /> បញ្ជីអវត្តមាន និងសុំច្បាប់ថ្ងៃនេះ ({absenteeList.length})
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-40 overflow-y-auto pr-1">
                  {absenteeList.length === 0 ? (
                    <div className="p-3 text-slate-400 text-center border border-dashed border-slate-200 dark:border-slate-805 rounded-xl col-span-2 text-xs font-sans">
                      មិនមានបុគ្គលិកអវត្តមាន ឬសុំច្បាប់ទេថ្ងៃនេះ
                    </div>
                  ) : (
                    absenteeList.map((a) => (
                      <div key={a.id} className="p-2.5 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-805 text-left text-xs">
                        <div className="flex items-center justify-between">
                          <strong className="text-slate-800 dark:text-slate-100 font-sans">{a.employeeName}</strong>
                          <span className={`text-[9.5px] px-1.5 py-0.5 rounded font-semibold font-sans ${
                            a.status === 'ច្បាប់' ? 'bg-sky-50 text-sky-700' : 'bg-rose-50 text-rose-700'
                          }`}>
                            {a.status}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-1 font-sans font-medium">ផ្នែក: {a.department}</p>
                        {a.notes && (
                          <p className="text-[10px] text-slate-500 italic mt-0.5 font-sans leading-snug">ហេតុផល: {a.notes}</p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
