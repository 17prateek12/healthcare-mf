import { Outlet } from 'react-router-dom';
import SideBarComponent from './SideBarComponent';

export default function Layout() {
  return (
    <div
      style={{ backgroundColor: 'var(--page-bg)' }}
      className="flex h-screen overflow-hidden"
    >
      <SideBarComponent />
      <main
        style={{ backgroundColor: 'var(--page-bg)' }}
        className="flex-1 overflow-auto pt-14"
      >
        <Outlet />
      </main>
    </div>
  )
}