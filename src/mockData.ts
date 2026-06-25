/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Employee, Attendance, ProductionPlan, StockItem, StockTransaction, Machine, Supplier, SupplyOrder, AlertNotification } from './types';

export const initialEmployees: Employee[] = [
  {
    id: 'EMP-001',
    name: 'សុខ ជា',
    gender: 'ប្រុស',
    position: 'ប្រធានរោងចក្រ',
    department: 'ផ្នែករដ្ឋបាល',
    phone: '012 345 678',
    salary: 1200,
    joinDate: '2023-01-15',
    status: 'កំពុងធ្វើការ'
  },
  {
    id: 'EMP-002',
    name: 'ចាន់ ធីដា',
    gender: 'ស្រី',
    position: 'ប្រធានបច្ចេកទេស',
    department: 'ផ្នែកថែទាំម៉ាស៊ីន',
    phone: '098 765 432',
    salary: 850,
    joinDate: '2023-05-10',
    status: 'កំពុងធ្វើការ'
  },
  {
    id: 'EMP-003',
    name: 'សេង ហុង',
    gender: 'ប្រុស',
    position: 'អ្នកត្រួតពិនិត្យគុណភាព (QA)',
    department: 'ផ្នែកបញ្ជាគុណភាព QA',
    phone: '085 222 333',
    salary: 600,
    joinDate: '2024-02-01',
    status: 'កំពុងធ្វើការ'
  },
  {
    id: 'EMP-004',
    name: 'លី ម៉ាឡែន',
    gender: 'ស្រី',
    position: 'បុគ្គលិកផ្នែកផលិត',
    department: 'ផ្នែកផលិតកម្ម',
    phone: '077 444 555',
    salary: 350,
    joinDate: '2024-06-12',
    status: 'កំពុងធ្វើការ'
  },
  {
    id: 'EMP-005',
    name: 'កែវ សុភ័ក្ត្រ',
    gender: 'ប្រុស',
    position: 'បុគ្គលិកផ្នែកផលិត',
    department: 'ផ្នែកផលិតកម្ម',
    phone: '093 888 999',
    salary: 350,        
    joinDate: '2024-08-20',
    status: 'កំពុងធ្វើការ'
  },
  {
    id: 'EMP-006',
    name: 'សម សម្បត្តិ',
    gender: 'ប្រុស',
    position: 'បុគ្គលិកផ្នែកផលិត',
    department: 'ផ្នែកផលិតកម្ម',
    phone: '015 666 777',
    salary: 350,
    joinDate: '2024-09-01',
    status: 'កំពុងធ្វើការ'
  },
  {
    id: 'EMP-007',
    name: 'ស៊ិន សូនី',
    gender: 'ស្រី',
    position: 'បុគ្គលិកវេចខ្ចប់',
    department: 'ផ្នែកវេចខ្ចប់',
    phone: '099 111 222',
    salary: 320,
    joinDate: '2024-10-05',
    status: 'កំពុងធ្វើការ'
  },
  {
    id: 'EMP-008',
    name: 'អ៊ុំ សុវណ្ណ',
    gender: 'ប្រុស',
    position: 'អ្នកគ្រប់គ្រងឃ្លាំង',
    department: 'ផ្នែកឃ្លាំងស្ដុក',
    phone: '088 555 111',
    salary: 500,
    joinDate: '2023-03-24',
    status: 'កំពុងធ្វើការ'
  },
  {
    id: 'EMP-009',
    name: 'មាស ចាន់ធូ',
    gender: 'ស្រី',
    position: 'បុគ្គលិកវេចខ្ចប់',
    department: 'ផ្នែកវេចខ្ចប់',
    phone: '010 999 000',
    salary: 320,
    joinDate: '2025-01-11',
    status: 'កំពុងធ្វើការ'
  },
  {
    id: 'EMP-010',
    name: 'ប៉ុល វិបុល',
    gender: 'ប្រុស',
    position: 'បុគ្គលិកផ្នែកផលិត',
    department: 'ផ្នែកផលិតកម្ម',
    phone: '092 333 444',
    salary: 350,
    joinDate: '2024-11-22',
    status: 'ព្យួរការងារ'
  }
];

export const initialAttendanceToday: Attendance[] = [
  {
    id: 'ATT-20260622-01',
    employeeId: 'EMP-001',
    employeeName: 'សុខ ជា',
    department: 'ផ្នែករដ្ឋបាល',
    date: '2026-06-22',
    clockIn: '07:45',
    clockOut: '17:05',
    status: 'វត្តមាន',
    notes: 'មកទាន់ពេលសម្របសម្រួលមន្ត្រីទស្សនកិច្ច'
  },
  {
    id: 'ATT-20260622-02',
    employeeId: 'EMP-002',
    employeeName: 'ចាន់ ធីដា',
    department: 'ផ្នែកថែទាំម៉ាស៊ីន',
    date: '2026-06-22',
    clockIn: '07:50',
    clockOut: '17:15',
    status: 'វត្តមាន'
  },
  {
    id: 'ATT-20260622-03',
    employeeId: 'EMP-003',
    employeeName: 'សេង ហុង',
    department: 'ផ្នែកបញ្ជាគុណភាព QA',
    date: '2026-06-22',
    clockIn: '08:15', // Late
    status: 'យឺត',
    notes: 'កកស្ទះចរាចរណ៍លើផ្លូវជាតិ'
  },
  {
    id: 'ATT-20260622-04',
    employeeId: 'EMP-004',
    employeeName: 'លី ម៉ាឡែន',
    department: 'ផ្នែកផលិតកម្ម',
    date: '2026-06-22',
    clockIn: '07:35',
    clockOut: '17:00',
    status: 'វត្តមាន'
  },
  {
    id: 'ATT-20260622-05',
    employeeId: 'EMP-005',
    employeeName: 'កែវ សុភ័ក្ត្រ',
    department: 'ផ្នែកផលិតកម្ម',
    date: '2026-06-22',
    clockIn: '07:38',
    clockOut: '17:00',
    status: 'វត្តមាន'
  },
  {
    id: 'ATT-20260622-06',
    employeeId: 'EMP-006',
    employeeName: 'សម សម្បត្តិ',
    department: 'ផ្នែកផលិតកម្ម',
    date: '2026-06-22',
    clockIn: '07:43',
    status: 'វត្តមាន'
  },
  {
    id: 'ATT-20260622-07',
    employeeId: 'EMP-007',
    employeeName: 'ស៊ិន សូនី',
    department: 'ផ្នែកវេចខ្ចប់',
    date: '2026-06-22',
    status: 'ច្បាប់',
    notes: 'គ្រុនក្តៅ (សុំសម្រាកព្យាបាល)'
  },
  {
    id: 'ATT-20260622-08',
    employeeId: 'EMP-008',
    employeeName: 'អ៊ុំ សុវណ្ណ',
    department: 'ផ្នែកឃ្លាំងស្ដុក',
    date: '2026-06-22',
    clockIn: '07:40',
    clockOut: '17:00',
    status: 'វត្តមាន'
  },
  {
    id: 'ATT-20260622-09',
    employeeId: 'EMP-009',
    employeeName: 'មាស ចាន់ធូ',
    department: 'ផ្នែកវេចខ្ចប់',
    date: '2026-06-22',
    clockIn: '07:55',
    status: 'វត្តមាន'
  },
  {
    id: 'ATT-20260622-10',
    employeeId: 'EMP-010',
    employeeName: 'ប៉ុល វិបុល',
    department: 'ផ្នែកផលិតកម្ម',
    date: '2026-06-22',
    status: 'អវត្តមាន' // Suspended / absent without leave
  }
];

export const initialProductionPlans: ProductionPlan[] = [
  {
    id: 'PLAN-001',
    productName: 'ដបជ័រទឹកបរិសុទ្ធ 500ml',
    targetQuantity: 10000,
    producedQuantity: 8500,
    startDate: '2026-06-20',
    endDate: '2026-06-25',
    status: 'កំពុងផលិត',
    responsibleEmployee: 'កែវ សុភ័ក្ត្រ'
  },
  {
    id: 'PLAN-002',
    productName: 'ប្រអប់ជ័រចំណីអាហារ',
    targetQuantity: 5000,
    producedQuantity: 5200,
    startDate: '2026-06-15',
    endDate: '2026-06-21',
    status: 'បានបញ្ចប់',
    responsibleEmployee: 'លី ម៉ាឡែន'
  },
  {
    id: 'PLAN-003',
    productName: 'ថង់វេចខ្ចប់ផលិតផលខ្នាតតូច',
    targetQuantity: 20000,
    producedQuantity: 4500,
    startDate: '2026-06-22',
    endDate: '2026-06-28',
    status: 'កំពុងផលិត',
    responsibleEmployee: 'សម សម្បត្តិ'
  },
  {
    id: 'PLAN-004',
    productName: 'ដបជ័រចំណុះ 1500ml',
    targetQuantity: 8000,
    producedQuantity: 0,
    startDate: '2026-06-26',
    endDate: '2026-07-01',
    status: 'រៀបចំ',
    responsibleEmployee: 'លី ម៉ាឡែន'
  }
];

export const initialStockItems: StockItem[] = [
  {
    id: 'STK-001',
    name: 'គ្រាប់ជ័រផ្លាស្ទិក PP ធម្មជាតិ',
    type: 'សម្ភារៈដើម',
    quantity: 4500,
    unit: 'គីឡូក្រាម',
    minAlertQuantity: 1000,
    location: 'តំបន់ A-01',
    lastUpdated: '2026-06-21 15:30'
  },
  {
    id: 'STK-002',
    name: 'គ្រាប់ជ័រផ្លាស្ទិក PET ថ្លា',
    type: 'សម្ភារៈដើម',
    quantity: 800, // Trigger alert
    unit: 'គីឡូក្រាម',
    minAlertQuantity: 1500,
    location: 'តំបន់ A-02',
    lastUpdated: '2026-06-22 09:15'
  },
  {
    id: 'STK-003',
    name: 'ថ្នាំពណ៌បៃតងគ្រាប់ជ័រ',
    type: 'សម្ភារៈដើម',
    quantity: 350,
    unit: 'គីឡូក្រាម',
    minAlertQuantity: 100,
    location: 'តំបន់ B-04',
    lastUpdated: '2026-06-18 10:00'
  },
  {
    id: 'STK-004',
    name: 'ដបជ័រទឹកបរិសុទ្ធ 500ml',
    type: 'ផលិតផលសម្រេច',
    quantity: 25000,
    unit: 'ដប',
    minAlertQuantity: 5000,
    location: 'តំបន់ C-01',
    lastUpdated: '2026-06-22 11:30'
  },
  {
    id: 'STK-005',
    name: 'ប្រអប់ជ័រចំណីអាហារ',
    type: 'ផលិតផលសម្រេច',
    quantity: 12000,
    unit: 'ប្រអប់',
    minAlertQuantity: 3000,
    location: 'តំបន់ C-02',
    lastUpdated: '2026-06-21 16:45'
  },
  {
    id: 'STK-006',
    name: 'ថង់វេចខ្ចប់ខ្នាតតូច',
    type: 'ផលិតផលសម្រេច',
    quantity: 4800, // Trigger alert
    unit: 'ថង់',
    minAlertQuantity: 5000,
    location: 'តំបន់ C-03',
    lastUpdated: '2026-06-22 10:20'
  }
];

export const initialStockTransactions: StockTransaction[] = [
  {
    id: 'TXN-001',
    itemId: 'STK-001',
    itemName: 'គ្រាប់ជ័រផ្លាស្ទិក PP ធម្មជាតិ',
    type: 'ចូលស្តុក',
    quantity: 2000,
    date: '2026-06-20 09:00',
    operator: 'អ៊ុំ សុវណ្ណ',
    description: 'ទិញចូលពីក្រុមហ៊ុន ភ្នំពេញ រ៉ម៉ាធៀរៀល'
  },
  {
    id: 'TXN-002',
    itemId: 'STK-004',
    itemName: 'ដបជ័រទឹកបរិសុទ្ធ 500ml',
    type: 'ចូលស្តុក',
    quantity: 8500,
    date: '2026-06-21 17:00',
    operator: 'សម សម្បត្តិ',
    description: 'បញ្ចូលដែលផលិតបានពីខ្សែសង្វាក់ផលិតកម្ម PLAN-001'
  },
  {
    id: 'TXN-003',
    itemId: 'STK-002',
    itemName: 'គ្រាប់ជ័រផ្លាស្ទិក PET ថ្លា',
    type: 'ចេញស្តុក',
    quantity: 1200,
    date: '2026-06-22 08:30',
    operator: 'អ៊ុំ សុវណ្ណ',
    description: 'បើកចេញយកទៅប្រើសម្រាប់ការផលិតដបជ័រ'
  }
];

export const initialMachines: Machine[] = [
  {
    id: 'MAC-001',
    name: 'ម៉ាស៊ីនចាក់ពុម្ពដបជ័រ Hydraulic',
    code: 'M-INJECT-01',
    status: 'ដំណើរការ',
    lastMaintenance: '2026-06-05',
    nextMaintenance: '2026-07-05',
    operator: 'កែវ សុភ័ក្ត្រ',
    repairHistory: [
      {
        id: 'REP-001',
        date: '2026-05-12',
        issue: 'កំដៅក្បាលចាក់ (Heating Cylinder) មិនឡើង',
        solution: 'ផ្លាស់ប្តូររបុំកំដៅក្បាលចាក់ថ្មី និងសម្អាតធូលីដី',
        cost: 250,
        technician: 'ចាន់ ធីដា'
      }
    ]
  },
  {
    id: 'MAC-002',
    name: 'ម៉ាស៊ីនផ្លុំដប Stretch Blow Molding',
    code: 'M-BLOW-02',
    status: 'ដំណើរការ',
    lastMaintenance: '2026-06-10',
    nextMaintenance: '2026-07-10',
    operator: 'លី ម៉ាឡែន',
    repairHistory: []
  },
  {
    id: 'MAC-003',
    name: 'ម៉ាស៊ីនកាត់គែមជ័រ និងកែច្នៃ Trim Unit',
    code: 'M-TRIM-03',
    status: 'កំពុងជួសជុល',
    lastMaintenance: '2026-05-20',
    nextMaintenance: '2026-06-20',
    operator: 'ចាន់ ធីដា',
    repairHistory: [
      {
        id: 'REP-002',
        date: '2026-06-22',
        issue: 'ធ្មេញកាំបិតកាត់ស្ទះ បណ្តាលអោយម៉ូទ័រឡើងកំដៅខ្លាំង',
        solution: 'កំពុងរុះរើសម្អាត និងរៀបចំតម្រែតម្រង់ផ្លុំកាំបិតឡើងវិញ',
        cost: 80,
        technician: 'ចាន់ ធីដា'
      }
    ]
  },
  {
    id: 'MAC-004',
    name: 'ម៉ាស៊ីនវេចខ្ចប់ស្វ័យប្រវត្ត Roll-Packaging',
    code: 'M-PACK-04',
    status: 'ដំណើរការ',
    lastMaintenance: '2024-06-15',
    nextMaintenance: '2026-07-15',
    operator: 'ស៊ិន សូនី',
    repairHistory: []
  },
  {
    id: 'MAC-005',
    name: 'ម៉ាស៊ីនលាយពណ៌សារធាតុគ្រាប់ជ័រ',
    code: 'M-MIX-05',
    status: 'ឈប់សម្រាក',
    lastMaintenance: '2026-06-01',
    nextMaintenance: '2026-07-01',
    operator: 'សម សម្បត្តិ',
    repairHistory: []
  }
];

export const initialSuppliers: Supplier[] = [
  {
    id: 'SUP-001',
    companyName: 'ក្រុមហ៊ុន ភ្នំពេញ រ៉ម៉ាធៀរៀល ឯ.ក',
    contactName: 'លោក ស៊ន សាលីម',
    phone: '012 999 888',
    email: 'contact@pp-rawmaterial.com',
    address: 'ដីឡូត៍លេខ 45, ផ្លូវជាតិលេខ 4, សង្កាត់ចោមចៅ, រាជធានីភ្នំពេញ',
    suppliedItems: ['គ្រាប់ជ័រផ្លាស្ទិក PP ធម្មជាតិ', 'គ្រាប់ជ័រផ្លាស្ទិក PET ថ្លា']
  },
  {
    id: 'SUP-002',
    companyName: 'សហគ្រាស ខ្មែរខេមីខល ឯ.ក',
    contactName: 'អ្នកស្រី ជា សុជាតា',
    phone: '098 333 444',
    email: 'info@khmerchemical.com',
    address: 'ផ្លូវ 217, សង្កាត់ស្ទឹងមានជ័យ, ខណ្ឌមានជ័យ, ភ្នំពេញ',
    suppliedItems: ['ថ្នាំពណ៌បៃតងគ្រាប់ជ័រ', 'ថ្នាំពណ៌ក្រហមគ្រាប់ជ័រ', 'សារធាតុញែកជ័រ']
  },
  {
    id: 'SUP-003',
    companyName: 'ហាងលក់គ្រឿងបន្លាស់ម៉ាស៊ីន និងប្រេងរំអិល ទាន់ចិត្ត',
    contactName: 'លោក កាំង គឹមហុង',
    phone: '015 888 777',
    email: 'orders@tuanchit-spareparts.com',
    address: 'ផ្ទះលេខ 124, ផ្លូវជាស៊ីម, ខណ្ឌសែនសុខ, ភ្នំពេញ',
    suppliedItems: ['ប្រេងរំអិលម៉ាស៊ីន', 'របុំកំដៅក្បាលចាក់ថ្មី', 'ផ្លុំកាំបិតកាត់']
  }
];

export const initialSupplyOrders: SupplyOrder[] = [
  {
    id: 'ORD-001',
    supplierId: 'SUP-001',
    supplierName: 'ក្រុមហ៊ុន ភ្នំពេញ រ៉ម៉ាធៀរៀល ឯ.ក',
    itemName: 'គ្រាប់ជ័រផ្លាស្ទិក PET ថ្លា',
    quantity: 3000,
    unitPrice: 1.8,
    totalPrice: 5400,
    orderDate: '2026-06-21',
    status: 'ដឹកជញ្ជូន',
    deliveryDate: '2026-06-23'
  },
  {
    id: 'ORD-002',
    supplierId: 'SUP-002',
    supplierName: 'សហគ្រាស ខ្មែរខេមីខល ឯ.ក',
    itemName: 'ថ្នាំពណ៌បៃតងគ្រាប់ជ័រ',
    quantity: 100,
    unitPrice: 3.5,
    totalPrice: 350,
    orderDate: '2026-06-22',
    status: 'កំពុងដំណើរការ'
  },
  {
    id: 'ORD-003',
    supplierId: 'SUP-003',
    supplierName: 'ហាងលក់គ្រឿងបន្លាស់ម៉ាស៊ីន និងប្រេងរំអិល ទាន់ចិត្ត',
    itemName: 'ប្រេងរំអិលម៉ាស៊ីន',
    quantity: 50,
    unitPrice: 5.0,
    totalPrice: 250,
    orderDate: '2026-06-18',
    deliveryDate: '2026-06-20',
    status: 'បានទទួល'
  }
];

export const initialAlertNotifications: AlertNotification[] = [
  {
    id: 'ALR-001',
    title: 'ស្តុកទាបសញ្ញាប្រុងប្រយ័ត្ន',
    message: 'គ្រាប់ជ័រផ្លាស្ទិក PET ថ្លា នៅសល់ត្រឹមតែ 800 គីឡូក្រាមប៉ុណ្ណោះក្នុងឃ្លាំង (កម្រិតអប្បបរមាគឺ 1500 គីឡូក្រាម)។',
    time: 'ថ្ងៃនេះ, 09:15',
    type: 'warning',
    read: false
  },
  {
    id: 'ALR-002',
    title: 'ម៉ាស៊ីនត្រូវការជួសជុលបន្ទាន់',
    message: 'ម៉ាស៊ីនកាត់គែមជ័រ និងកែច្នៃ Trim Unit (M-TRIM-03) កំពុងជួសជុលដោយសារកកស្ទះធ្មេញកាំបិត។',
    time: 'ថ្ងៃនេះ, 08:30',
    type: 'danger',
    read: false
  },
  {
    id: 'ALR-003',
    title: 'ការបញ្ជាទិញបានដឹកជញ្ជូន',
    message: 'គ្រាប់ជ័រផ្លាស្ទិក PET ថ្លា ចំនួន 3000 គីឡូក្រាម កំពុងដឹកជញ្ជូនមកដល់នៅថ្ងៃស្អែក។',
    time: 'ម្សិលមិញ, 16:45',
    type: 'success',
    read: true
  }
];

// Production stats for charts
export const productionDailyStats = [
  { name: 'ច័ន្ទ', គោលដៅ: 10000, ផលិតបាន: 9200, កាកសំណល់: 120 },
  { name: 'អង្គារ', គោលដៅ: 10000, ផលិតបាន: 10100, កាកសំណល់: 80 },
  { name: 'ពុធ', គោលដៅ: 10000, ផលិតបាន: 9800, កាកសំណល់: 150 },
  { name: 'ព្រហស្បតិ៍', គោលដៅ: 12000, ផលិតបាន: 11500, កាកសំណល់: 90 },
  { name: 'សុក្រ', គោលដៅ: 12000, ផលិតបាន: 12300, កាកសំណល់: 110 },
  { name: 'សៅរ៍', គោលដៅ: 8000, ផលិតបាន: 7900, កាកសំណល់: 60 },
  { name: 'អាទិត្យ', គោលដៅ: 4000, ផលិតបាន: 4100, កាកសំណល់: 30 }
];

export const productionMonthlyStats = [
  { month: 'មករា', ផលិតផលសម្រេច: 220000, ចំណាយវត្ថុធាតុ: 140000, ប្រាក់ចំណូល: 320000 },
  { month: 'កុម្ភៈ', ផលិតផលសម្រេច: 240000, ចំណាយវត្ថុធាតុ: 155000, ប្រាក់ចំណូល: 360000 },
  { month: 'មីនា', ផលិតផលសម្រេច: 280000, ចំណាយវត្ថុធាតុ: 170000, ប្រាក់ចំណូល: 410000 },
  { month: 'មេសា', ផលិតផលសម្រេច: 190000, ចំណាយវត្ថុធាតុ: 110000, ប្រាក់ចំណូល: 280000 },
  { month: 'ឧសភា', ផលិតផលសម្រេច: 260000, ចំណាយវត្ថុធាតុ: 160000, ប្រាក់ចំណូល: 390000 },
  { month: 'មិថុនា', ផលិតផលសម្រេច: 310000, ចំណាយវត្ថុធាតុ: 190000, ប្រាក់ចំណូល: 450000 }
];
