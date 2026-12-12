import React, { useEffect, useState } from "react";
import { FaClipboardList } from "react-icons/fa";

const ordersApiUrl =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"
        ? "/api/orders"
        : "https://quickfixservices.onrender.com/api/orders";

export default function OrdersModal() {
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const loadOrders = async () => {
            try {
                const token = localStorage.getItem("quickfix_token");
                if (!token) {
                    throw new Error("Please sign in again to view your orders.");
                }

                const response = await fetch(ordersApiUrl, {
                    headers: { Authorization: `Bearer ${token}` },
                    signal: controller.signal,
                });
                const result = await response.json();

                if (!response.ok || !result.success || !Array.isArray(result.orders)) {
                    throw new Error(result.message || "Unable to load your orders.");
                }

                setOrders(result.orders);
            } catch (requestError) {
                if (requestError.name !== "AbortError") {
                    setError(
                        requestError instanceof TypeError
                            ? "Unable to connect to the server. Please try again."
                            : requestError.message,
                    );
                }
            } finally {
                if (!controller.signal.aborted) setIsLoading(false);
            }
        };

        loadOrders();
        return () => controller.abort();
    }, []);

    const formatDate = (date) =>
        new Date(date).toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
        });

    const parseOrderService = (service) => {
        const parts = String(service || "")
            .split("|")
            .map((part) => part.trim())
            .filter(Boolean);

        const parentCategory = parts.shift() || "Service";
        const subcategories = [];
        let details = "";
        let total = "";

        parts.forEach((part) => {
            if (part.startsWith("Details:")) {
                details = part.replace("Details:", "").trim();
            } else if (part.startsWith("Total:")) {
                total = part.replace("Total:", "").trim();
            } else {
                const match = part.match(/^(.+?)\s+x(\d+)\s+\(₹([\d,]+)\)$/);
                if (match) {
                    subcategories.push({
                        name: match[1].trim(),
                        quantity: Number(match[2]),
                        subtotal: match[3],
                        unitPrice: Math.round(
                            Number(match[3].replace(/,/g, "")) /
                                Number(match[2]),
                        ),
                    });
                } else {
                    subcategories.push({ name: part, quantity: 1 });
                }
            }
        });

        return { parentCategory, subcategories, details, total };
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <section className="orders-page" aria-labelledby="orders-page-title">
            <div className="orders-page-container">
                <header className="orders-page-header">
                    <span className="orders-modal-eyebrow">
                        QUICK FIX SERVICES
                    </span>
                    <h1 id="orders-page-title">Your orders</h1>
                    <p>View and track all your service bookings.</p>
                </header>

                <div className="orders-page-content" aria-live="polite">
                    {isLoading ? (
                        <p className="orders-message">Loading your orders...</p>
                    ) : error ? (
                        <p className="orders-message orders-error" role="alert">
                            {error}
                        </p>
                    ) : orders.length === 0 ? (
                        <div className="orders-empty">
                            <FaClipboardList />
                            <h3>No orders yet</h3>
                            <p>Your service bookings will appear here.</p>
                        </div>
                    ) : (
                        <ul className="orders-list">
                            {orders.map((order) => {
                                const orderDetails = parseOrderService(order.service);

                                return (
                                    <li className="orders-card" key={order.id}>
                                        <div className="orders-card-heading">
                                            <div>
                                                <h3>
                                                    {orderDetails.parentCategory}
                                                </h3>
                                                {orderDetails.subcategories.length > 0 && (
                                                    <p className="orders-card-subcategory-title">
                                                        {orderDetails.subcategories[0]?.name ||
                                                            "Service booking"}
                                                    </p>
                                                )}
                                            </div>
                                            <span
                                                className={`order-status order-status-${order.status}`}
                                            >
                                                {order.status}
                                            </span>
                                        </div>

                                        {orderDetails.subcategories.length > 1 && (
                                            <div className="orders-card-subcategories">
                                                {orderDetails.subcategories.map(
                                                    (subcategory, index) => (
                                                        index === 0 ? null :
                                                        <span
                                                            key={`${subcategory.name}-${index}`}
                                                        >
                                                            {subcategory.name}
                                                        </span>
                                                    ),
                                                )}
                                            </div>
                                        )}

                                        <div className="orders-card-pricing">
                                            {orderDetails.subcategories.map(
                                                (subcategory, index) => (
                                                    <div
                                                        className="orders-card-price-row"
                                                        key={`${subcategory.name}-${index}`}
                                                    >
                                                        <div>
                                                            <strong>
                                                                {subcategory.name}
                                                            </strong>
                                                            <span>
                                                                Qty {subcategory.quantity}
                                                            </span>
                                                        </div>
                                                        <div className="orders-card-price">
                                                            {subcategory.unitPrice && (
                                                                <span>
                                                                    ₹
                                                                    {subcategory.unitPrice}{" "}
                                                                    each
                                                                </span>
                                                            )}
                                                            {subcategory.subtotal && (
                                                                <strong>
                                                                    ₹
                                                                    {subcategory.subtotal}
                                                                </strong>
                                                            )}
                                                        </div>
                                                    </div>
                                                ),
                                            )}
                                            {orderDetails.total && (
                                                <div className="orders-card-total">
                                                    <span>Total</span>
                                                    <strong>
                                                        {orderDetails.total}
                                                    </strong>
                                                </div>
                                            )}
                                        </div>

                                        {orderDetails.details && (
                                            <p className="orders-card-extra">
                                                <strong>Additional details:</strong>{" "}
                                                {orderDetails.details}
                                            </p>
                                        )}

                                        <p className="orders-card-date">
                                            Booked {formatDate(order.createdAt)}
                                        </p>
                                        <p className="orders-card-reference">
                                            Order #{order.id}
                                        </p>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>
            </div>
        </section>
    );
}
