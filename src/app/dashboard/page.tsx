import { DollarSign, Package, ShoppingBag, Users } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-white tracking-tight">Overview</h2>
                <p className="text-gray-400 text-sm">Welcome back, Admin.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-6 rounded-xl bg-neutral-900 border border-neutral-800">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-medium text-gray-400">Total Revenue</h3>
                        <DollarSign size={16} className="text-[var(--color-neon-green)]" />
                    </div>
                    <div className="text-2xl font-bold text-white">54,200 EGP</div>
                    <p className="text-xs text-[var(--color-neon-green)] mt-1">+12% from last month</p>
                </div>
                <div className="p-6 rounded-xl bg-neutral-900 border border-neutral-800">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-medium text-gray-400">Active Orders</h3>
                        <ShoppingBag size={16} className="text-blue-500" />
                    </div>
                    <div className="text-2xl font-bold text-white">12</div>
                    <p className="text-xs text-gray-500 mt-1">Pending fulfillment</p>
                </div>
                <div className="p-6 rounded-xl bg-neutral-900 border border-neutral-800">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-medium text-gray-400">Products</h3>
                        <Package size={16} className="text-purple-500" />
                    </div>
                    <div className="text-2xl font-bold text-white">24</div>
                    <p className="text-xs text-gray-500 mt-1">4 Sold Out</p>
                </div>
                <div className="p-6 rounded-xl bg-neutral-900 border border-neutral-800">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-medium text-gray-400">Total Views</h3>
                        <Users size={16} className="text-orange-500" />
                    </div>
                    <div className="text-2xl font-bold text-white">1,234</div>
                    <p className="text-xs text-[var(--color-neon-green)] mt-1">+8% today</p>
                </div>
            </div>

            {/* Recent Orders Section */}
            <div className="rounded-xl bg-neutral-900 border border-neutral-800 overflow-hidden">
                <div className="p-6 border-b border-neutral-800 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-white">Recent Inquiries</h3>
                    <button className="text-xs bg-white text-black px-3 py-1 rounded font-bold hover:bg-gray-200">View All</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-neutral-800 text-gray-400 uppercase text-xs">
                            <tr>
                                <th className="px-6 py-3">Customer</th>
                                <th className="px-6 py-3">Product</th>
                                <th className="px-6 py-3">Total</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-800">
                            {[
                                { user: "Ahmed Ali", product: "Air Force 1 Low", price: "1,499 EGP", status: "Pending", date: "Today" },
                                { user: "Sara M.", product: "Nike Dunk Panda", price: "1,499 EGP", status: "Completed", date: "Yesterday" },
                                { user: "Mohamed K.", product: "Jordan 4 Retro", price: "1,499 EGP", status: "Processing", date: "Yesterday" },
                                { user: "Karim S.", product: "Yeezy Slide", price: "1,499 EGP", status: "Pending", date: "2 days ago" },
                                { user: "Youssef A.", product: "New Balance 550", price: "1,499 EGP", status: "Cancelled", date: "2 days ago" },
                            ].map((order, i) => (
                                <tr key={i} className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 font-medium text-white">{order.user}</td>
                                    <td className="px-6 py-4 text-gray-300">{order.product}</td>
                                    <td className="px-6 py-4 text-gray-300">{order.price}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-[10px] uppercase font-bold tracking-wide 
                                            ${order.status === 'Completed' ? 'bg-green-500/20 text-green-500' :
                                                order.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-500' :
                                                    order.status === 'Processing' ? 'bg-blue-500/20 text-blue-500' :
                                                        'bg-red-500/20 text-red-500'}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">{order.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
