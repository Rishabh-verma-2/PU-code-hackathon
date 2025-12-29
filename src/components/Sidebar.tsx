"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
    isCollapsed: boolean;
    toggleSidebar: () => void;
}

export default function Sidebar({ isCollapsed, toggleSidebar }: SidebarProps) {
    const pathname = usePathname();

    const isActive = (path: string) => {
        if (path === '/dashboard') {
            return pathname === path;
        }
        return pathname.startsWith(path);
    };

    const menuItems = [
        { href: "/dashboard", label: "Home", icon: "🏠" },
        { href: "/dashboard/listings", label: "My Listings", icon: "📋" },
        { href: "/dashboard/news", label: "Agri News", icon: "📰" },
        { href: "/dashboard/profile", label: "Profile", icon: "👤" },
    ];

    return (
        <aside className={`hidden md:flex flex-col fixed top-20 left-0 bottom-0 bg-white border-r border-gray-100 z-40 transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'}`}>

            {/* Collapse Toggle */}
            <button
                onClick={toggleSidebar}
                className="absolute top-4 -right-3 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:text-green-600 shadow-md z-50 cursor-pointer"
            >
                {isCollapsed ? (
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                ) : (
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                )}
            </button>

            {/* Scrollable Content Wrapper */}
            <div className={`flex-1 overflow-y-auto py-8 ${isCollapsed ? 'px-2' : 'px-4'}`}>
                <div className="space-y-2">
                    {!isCollapsed && <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 animate-fade-in">Menu</p>}

                    {menuItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            title={isCollapsed ? item.label : ''}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all whitespace-nowrap overflow-hidden ${isActive(item.href)
                                    ? 'bg-green-50 text-green-700 shadow-sm'
                                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                } ${isCollapsed ? 'justify-center px-0' : ''}`}
                        >
                            <span className="text-xl flex-shrink-0">{item.icon}</span>
                            {!isCollapsed && <span className="transition-opacity duration-300">{item.label}</span>}
                        </Link>
                    ))}
                </div>

                <div className="mt-8 border-t border-gray-100 pt-8">
                    {!isCollapsed ? (
                        <div className="bg-blue-50 rounded-xl p-4">
                            <h3 className="font-bold text-blue-800 text-sm mb-1">Need Help?</h3>
                            <p className="text-xs text-blue-600 mb-3">Contact our support team.</p>
                            <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-colors">
                                Contact
                            </button>
                        </div>
                    ) : (
                        <div className="flex justify-center">
                            <button className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 hover:bg-blue-100 transition-colors" title="Contact Support">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </aside>
    );
}
