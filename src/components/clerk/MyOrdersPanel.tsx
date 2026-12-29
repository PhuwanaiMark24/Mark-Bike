"use client";

import { useEffect, useState } from "react";

type Order = {
  id: number;
  total: number;
  trackingNumber: string;
  status: string;
  createdAt: string;
};

export function MyOrdersPanel() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/orders")
        .then((res) => res.json())
        .then((data) => setOrders(data.orders ?? []))
        .finally(() => setLoading(false));
    }, []);

    if (loading) return <p className="text-xl text-neutral-500">Loading orders...</p>;
    if (orders.length === 0) return <p className="text-xl text-neutral-500">No orders yet.</p>;

    return (
        <div className="space-y-3">
        <h2 className="text-xl font-bold">My Orders</h2>
        {orders.map((order) => (
            <div key={order.id} className="rounded-xl border border-neutral-200 p-4">
            <div className="flex items-center justify-between">
                <a
                    href={`https://www.ups.com/track?tracknum=${encodeURIComponent(order.trackingNumber)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xl font-semibold text-blue-600 hover:underline"
                >
                    {order.trackingNumber} ↗
                </a>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xl font-medium text-emerald-700">
                {order.status}
                </span>
            </div>
            <div className="mt-2 flex justify-between text-xl text-neutral-600">
                <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                <span className="font-semibold text-neutral-900">${order.total.toLocaleString()}</span>
            </div>
            </div>
        ))}
        </div>
    );
}