export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-black text-white font-sans">
            {/* Sidebar */}
            <aside className="w-64 border-r border-gray-800 bg-black flex-shrink-0 hidden md:block">
                <div className="p-6 border-b border-gray-800">
                    <h1 className="text-xl font-bold tracking-tighter text-white">PROTOCOL 23 <span className="text-[var(--color-neon-green)] text-xs align-top">ADMIN</span></h1>
                </div>
                <nav className="p-4 space-y-2">
                    <a href="/dashboard" className="block px-4 py-2 rounded hover:bg-white/10 text-sm font-medium transition-colors">Overview</a>
                    <a href="#" className="block px-4 py-2 rounded hover:bg-white/10 text-sm font-medium text-gray-400 transition-colors">Orders</a>
                    <a href="#" className="block px-4 py-2 rounded hover:bg-white/10 text-sm font-medium text-gray-400 transition-colors">Products</a>
                    <a href="#" className="block px-4 py-2 rounded hover:bg-white/10 text-sm font-medium text-gray-400 transition-colors">Customers</a>
                    <a href="#" className="block px-4 py-2 rounded hover:bg-white/10 text-sm font-medium text-gray-400 transition-colors">Settings</a>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                {/* Mobile Header */}
                <header className="md:hidden p-4 border-b border-gray-800 flex justify-between items-center bg-black">
                    <h1 className="text-xl font-bold tracking-tighter text-white">PROTOCOL 23</h1>
                    <button className="text-gray-400">Menu</button>
                </header>

                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
