import useStore from '../store/useStore';
import SideBarFooter from './SideBarFooter';
import SideBarHeader from './SideBarHeader';
import SideBarMainMenu from './SideBarMainMenu';
import { SideBarToggleButton } from './SideBarToggleButton';

const NAV_ITEMS = [
    {
        label: 'Dashboard', path: '/dashboard',
        icon: <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
    },
    {
        label: 'Patients', path: '/patients',
        icon: <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
    },
    {
        label: 'Analytics', path: '/analytics',
        icon: <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
    },
];

export default function SideBarComponent() {
    const user = useStore((s) => s.user);
    const sidebarOpen = useStore((s) => s.sidebarOpen);
    const toggleSidebar = useStore((s) => s.toggleSidebar);
    const setSidebarOpen = useStore((s) => s.setSidebarOpen);

    const handleNavClick = () => {
        if (window.innerWidth < 768) setSidebarOpen(false);
    };

    return (
        <>
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-20 bg-black/40 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside className={`
                fixed md:relative inset-y-0 left-0 z-30
                flex flex-col shrink-0 h-full
                dark:bg-[#0f172a] bg-white
                border-r border-gray-200 dark:border-gray-800
                transition-all duration-300 ease-in-out
                ${sidebarOpen
                    ? 'w-56 translate-x-0'
                    : '-translate-x-full md:translate-x-0 w-0 md:w-14'
                }
                overflow-visible
            `}>

                <SideBarToggleButton sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

                {/* Inner content — needs overflow-hidden so content clips correctly */}
                <div className="flex flex-col h-full overflow-hidden">

                    {/* Header */}
                    <SideBarHeader sidebarOpen={sidebarOpen} />
                    {/* Nav */}
                    <SideBarMainMenu sidebarOpen={sidebarOpen} NAV_ITEMS={NAV_ITEMS} handleNavClick={handleNavClick} />
                    {/* Bottom */}
                    <SideBarFooter sidebarOpen={sidebarOpen} user={user} />

                </div>
            </aside>
        </>
    );
}