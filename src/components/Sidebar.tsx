// src/components/Sidebar.tsx
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  ClipboardCheck, 
  Factory, 
  Box, 
  Cpu, 
  Truck, 
  ShoppingCart, 
  FileText,
  LogOut,
  X,
  Upload
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleLogout?: () => void;
  logoUrl: string;
  setLogoUrl: (url: string) => void;
}

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  isOpen, 
  setIsOpen, 
  handleLogout,
  logoUrl,
  setLogoUrl 
}: SidebarProps) {

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const newLogo = event.target?.result as string;
      setLogoUrl(newLogo);
      localStorage.setItem('appLogo', newLogo);
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setIsOpen(false)} />
      )}

      <aside className={`fixed lg:static top-0 bottom-0 left-0 z-50 w-72 bg-slate-900 text-slate-100 flex flex-col border-r border-slate-800 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>

        {/* Header with Logo Upload */}
        <div className="h-20 flex items-center px-6 border-b border-slate-800 relative group">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img 
                src={logoUrl || "/default-logo.png"} 
                alt="Logo" 
                className="w-10 h-10 object-contain rounded-2xl bg-white p-1"
                onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/40?text=ល"; }}
              />
              {/* Upload Button Overlay */}
              <label className="absolute -bottom-1 -right-1 bg-emerald-600 hover:bg-emerald-500 text-white p-1 rounded-full cursor-pointer shadow-md opacity-0 group-hover:opacity-100 transition-all">
                <Upload className="w-3.5 h-3.5" />
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleLogoUpload} 
                  className="hidden" 
                />
              </label>
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tight text-white">លេខា អេឡិចត្រូនិក</h1>
              <p className="text-xs text-slate-400">Factory Management</p>
            </div>
          </div>
        </div>

        {/* Menu */}
        <nav className="flex-1 px-3 py-6 overflow-y-auto">
          {[
            { id: 'dashboard', name: 'ផ្ទាំងគ្រប់គ្រង', icon: LayoutDashboard },
            { id: 'employees', name: 'បុគ្គលិក', icon: Users },
            { id: 'attendance', name: 'វត្តមាន', icon: ClipboardCheck },
            { id: 'production', name: 'ផលិតកម្ម', icon: Factory },
            { id: 'stock', name: 'ស្តុក', icon: Box },
            { id: 'machines', name: 'ម៉ាស៊ីន', icon: Cpu },
            { id: 'suppliers', name: 'អ្នកផ្គត់ផ្គង់', icon: Truck },
            { id: 'orders', name: 'ការបញ្ជាទិញ', icon: ShoppingCart },
            { id: 'reports', name: 'របាយការណ៍', icon: FileText },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setIsOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl mb-1 text-sm font-medium transition-all ${
                  isActive ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        {handleLogout && (
          <div className="p-4 border-t border-slate-800 mt-auto">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-rose-400 hover:bg-rose-950/30 rounded-2xl transition-all text-sm font-medium"
            >
              <LogOut className="w-5 h-5" />
              <span>ចាកចេញពីប្រព័ន្ធ</span>
            </button>
          </div>
        )}
      </aside>
    </>
  );
}