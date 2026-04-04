import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import SideBarComponent from './SideBarComponent';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setSidebarOpen(!mobile);
    };
    setSidebarOpen(window.innerWidth >= 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div className="relative min-h-screen md:flex" style={{ backgroundColor: 'var(--page-bg)' }}>
      <SideBarComponent sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div
        style={{
          marginLeft: isMobile ? '0' : sidebarOpen ? '14rem' : '3.5rem',
          marginTop: isMobile ? '1rem' : '0',
          backgroundColor: 'var(--page-bg)',
        }}
        className="flex-1 min-h-screen transition-all duration-300 ease-in-out"
      >
        <Outlet />
      </div>
    </div>
  );
}