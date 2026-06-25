/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Employee {
  id: string;
  name: string;
  gender: 'ប្រុស' | 'ស្រី';
  position: string;
  department: string;
  phone: string;
  salary: number;
  joinDate: string;
  status: 'កំពុងធ្វើការ' | 'ព្យួរការងារ' | 'ឈប់ធ្វើការ';
}

export interface Attendance {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  date: string;
  clockIn?: string;
  clockOut?: string;
  status: 'វត្តមាន' | 'ច្បាប់' | 'អវត្តមាន' | 'យឺត';
  notes?: string;
}

export interface ProductionPlan {
  id: string;
  productName: string;
  targetQuantity: number;
  producedQuantity: number;
  startDate: string;
  endDate: string;
  status: 'រៀបចំ' | 'កំពុងផលិត' | 'បានបញ្ចប់' | 'ផ្អាក';
  responsibleEmployee: string;
}

export interface StockItem {
  id: string;
  name: string;
  type: 'សម្ភារៈដើម' | 'ផលិតផលសម្រេច';
  quantity: number;
  unit: string;
  minAlertQuantity: number; // For low stock alert
  location: string;
  lastUpdated: string;
}

export interface StockTransaction {
  id: string;
  itemId: string;
  itemName: string;
  type: 'ចូលស្តុក' | 'ចេញស្តុក';
  quantity: number;
  date: string;
  operator: string;
  description: string;
}

export interface Machine {
  id: string;
  name: string;
  code: string;
  status: 'ដំណើរការ' | 'ឈប់សម្រាក' | 'កំពុងជួសជុល' | 'ខូច';
  lastMaintenance: string;
  nextMaintenance: string;
  operator: string;
  repairHistory: RepairRecord[];
}

export interface RepairRecord {
  id: string;
  date: string;
  issue: string;
  solution: string;
  cost: number;
  technician: string;
}

export interface Supplier {
  id: string;
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  address: string;
  suppliedItems: string[];
}

export interface SupplyOrder {
  id: string;
  supplierId: string;
  supplierName: string;
  itemName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  orderDate: string;
  deliveryDate?: string;
  status: 'រង់ចាំ' | 'កំពុងដំណើរការ' | 'ដឹកជញ្ជូន' | 'បានទទួល';
}

export interface AlertNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'info' | 'warning' | 'success' | 'danger';
  read: boolean;
}
