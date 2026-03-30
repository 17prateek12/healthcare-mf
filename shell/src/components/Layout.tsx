import { Outlet } from 'react-router-dom';
import SideBarComponent from './SideBarComponent';

export default function Layout() {
    return (
        <div className="flex h-screen overflow-hidden">
            <SideBarComponent />
            <main className="flex-1 overflow-auto pt-4">
                <Outlet />
            </main>
        </div>
    );
}