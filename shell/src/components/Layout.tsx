import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import SideBarComponent from './SideBarComponent';
import { motion, useAnimation } from 'framer-motion'
import { useLocation } from 'react-router-dom';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const location = useLocation();
  const sidebarControls = useAnimation();

  useEffect(() => {
    sidebarControls.start({
      x: [-120, 0],
      opacity: [0, 1],
      scale: [0.96, 1],
      transition: {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1]
      }
    })
  }, [location.pathname, sidebarControls])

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
      <motion.div animate={sidebarControls}>
        <SideBarComponent sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      </motion.div>

      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: 1,
          y: 0,
          marginLeft: isMobile ? '0' : sidebarOpen ? '14rem' : '3.5rem',
        }}
        className="flex-1 min-h-screen"
        exit={{ opacity: 0, y: -10 }}
        transition={{ type: 'spring', stiffness: 240, damping: 26 }}
        style={{
          marginTop: isMobile ? '1rem' : '0',
          backgroundColor: 'var(--page-bg)',
        }}
      >
        <Outlet />
      </motion.div>
    </div>
  );
}