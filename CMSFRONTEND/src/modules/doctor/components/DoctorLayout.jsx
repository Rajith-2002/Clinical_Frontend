import React, { useState, useEffect } from "react";
import DoctorSidebar from "./DoctorSidebar";

const DoctorLayout = ({ children, title }) => {
  const [collapsed, setCollapsed] = useState(
    typeof window !== "undefined" ? window.innerWidth < 1024 : true
  );

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setCollapsed(true);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex min-h-screen bg-[#060d1a] text-white overflow-x-hidden">
      {/* Overlay for mobile when sidebar is open */}
      {!collapsed && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          onClick={() => setCollapsed(true)}
        />
      )}

      <DoctorSidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((p) => !p)}
      />

      <main
        className={`flex-1 transition-all duration-300 w-full min-w-0 ${
          collapsed ? "lg:ml-16" : "lg:ml-64"
        }`}
      >
        <header className="sticky top-0 z-30 bg-[#060d1a]/80 backdrop-blur border-b border-[#1e2d4a] px-4 lg:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              className="lg:hidden p-1.5 rounded-lg text-white/70 hover:bg-[#1e2d4a] hover:text-white transition"
              onClick={() => setCollapsed(!collapsed)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="text-xl font-semibold text-white tracking-tight">
              {title}
            </h1>
          </div>
          <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
        </header>

        <div className="p-4 lg:p-6 w-full max-w-full overflow-hidden">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DoctorLayout;
