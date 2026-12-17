import React, { useEffect, useState } from "react";
import {
    FaCalendarAlt,
    FaCheckCircle,
    FaClipboardList,
    FaFileDownload,
    FaPhoneAlt,
    FaShieldAlt,
    FaTimesCircle,
} from "react-icons/fa";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import logo from "../assets/logo.png";

const ordersApiUrl =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"
        ? "/api/orders"
        : "https://quickfixservices.onrender.com/api/orders";

export default function OrdersModal() {
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [downloadOrderId, setDownloadOrderId] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);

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

    const getStatusStep = (status) => {
        if (status === "confirmed") return 1;
        if (status === "completed") return 2;
        return 0;
    };

    const getStatusDate = (order, status) => {
        const historyEntry = order.statusHistory?.find(
            (entry) => entry.status === status,
        );
        const statusRank = {
            pending: 0,
            confirmed: 1,
            completed: 2,
            cancelled: 3,
        };
        const currentRank = statusRank[order.status] ?? 0;
        const reachedStatus =
            status === "cancelled"
                ? order.status === "cancelled"
                : statusRank[status] <= currentRank &&
                  order.status !== "cancelled";
        const date =
            historyEntry?.updatedAt ||
            (status === "pending"
                ? order.createdAt
                : reachedStatus
                  ? order.updatedAt || order.createdAt
                  : null);

        return date
            ? new Date(date).toLocaleDateString(undefined, {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
              })
            : "";
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        if (!downloadOrderId) return;

        const generateInvoice = async () => {
            setIsGenerating(true);
            await new Promise((resolve) => setTimeout(resolve, 300));

            const originalElement = document.getElementById(
                `order-invoice-${downloadOrderId}`,
            );
            if (!originalElement) {
                setDownloadOrderId("");
                setIsGenerating(false);
                return;
            }

            const tempContainer = document.createElement("div");
            tempContainer.style.position = "absolute";
            tempContainer.style.left = "-9999px";
            tempContainer.style.top = "0";
            tempContainer.style.width = "794px";
            tempContainer.style.backgroundColor = "#ffffff";

            const clonedElement = originalElement.cloneNode(true);
            clonedElement.style.position = "relative";
            clonedElement.style.left = "0";
            clonedElement.style.top = "0";
            clonedElement.style.transform = "none";
            clonedElement.style.width = "794px";
            clonedElement.style.minHeight = "1123px";
            clonedElement.style.margin = "0";
            clonedElement.style.boxShadow = "none";
            clonedElement.style.borderRadius = "0";
            tempContainer.appendChild(clonedElement);
            document.body.appendChild(tempContainer);

            try {
                const canvas = await html2canvas(clonedElement, {
                    scale: 2,
                    useCORS: true,
                    allowTaint: true,
                    backgroundColor: "#ffffff",
                    logging: false,
                });
                const pdfWidth = 210;
                const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
                const pdf =
                    pdfHeight > 297
                        ? new jsPDF("p", "mm", [pdfWidth, pdfHeight + 12])
                        : new jsPDF("p", "mm", "a4");
                pdf.addImage(
                    canvas.toDataURL("image/png"),
                    "PNG",
                    0,
                    0,
                    pdfWidth,
                    pdfHeight,
                );
                pdf.save(`invoice_order_${downloadOrderId}.pdf`);
            } catch (downloadError) {
                console.error("Error generating order invoice:", downloadError);
                alert("An error occurred while generating the invoice. Please try again.");
            } finally {
                document.body.removeChild(tempContainer);
                setDownloadOrderId("");
                setIsGenerating(false);
            }
        };

        generateInvoice();
    }, [downloadOrderId]);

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
                                const statusStep = getStatusStep(order.status);
                                const isCancelled = order.status === "cancelled";
                                const statusSteps = [
                                    "Pending",
                                    "Confirmed",
                                    "Completed",
                                ];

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
                                            <button
                                                type="button"
                                                className="orders-download-invoice"
                                                onClick={() => setDownloadOrderId(order.id)}
                                                disabled={isGenerating}
                                            >
                                                <FaFileDownload />
                                                {isGenerating && downloadOrderId === order.id
                                                    ? "Generating..."
                                                    : "Download Invoice"}
                                            </button>
                                        </div>

                                        {downloadOrderId === order.id && (
                                            <div
                                                className="invoice-paper"
                                                id={`order-invoice-${order.id}`}
                                                style={{ position: "absolute", left: "-9999px", top: 0 }}
                                            >
                                                <div className="invoice-header-row">
                                                    <div className="invoice-header-left">
                                                        <img src={logo} alt="Quick Fix Services Logo" className="invoice-logo-img" />
                                                        <div className="invoice-header-divider" />
                                                        <div className="invoice-company-details">
                                                            <div className="invoice-company-title">QUICK FIX</div>
                                                            <div className="invoice-company-subtitle">SERVICES</div>
                                                            <div className="invoice-phone-row">
                                                                <FaPhoneAlt className="invoice-phone-icon" />
                                                                <span>8095867649</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="invoice-header-right">
                                                        <div className="invoice-title-text">INVOICE</div>
                                                        <div className="invoice-date-container">
                                                            <FaCalendarAlt className="invoice-date-icon" />
                                                            <span>Date: {formatDate(order.createdAt)}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="invoice-billed-card">
                                                    <div className="invoice-billed-label">Billed To</div>
                                                    <div className="invoice-billed-name">
                                                        {order.customerName || "—"}
                                                    </div>
                                                </div>

                                                <div className="invoice-table-wrapper">
                                                    <table className="invoice-table">
                                                        <thead>
                                                            <tr>
                                                                <th className="invoice-th-desc">Description</th>
                                                                <th className="invoice-th-qty" style={{ width: "60px", textAlign: "center" }}>Qty</th>
                                                                <th className="invoice-th-rate" style={{ width: "120px", textAlign: "right" }}>Rate (₹)</th>
                                                                <th className="invoice-th-amount" style={{ width: "140px", textAlign: "right" }}>Amount (₹)</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {orderDetails.subcategories.map((subcategory, index) => {
                                                                const amount = subcategory.subtotal
                                                                    ? subcategory.subtotal
                                                                    : subcategory.unitPrice
                                                                      ? subcategory.unitPrice * subcategory.quantity
                                                                      : "";
                                                                return (
                                                                    <tr key={`${subcategory.name}-${index}`}>
                                                                        <td className="invoice-cell-desc">
                                                                            <div className="invoice-cell-desc-container">
                                                                                <div className="invoice-cell-desc-title">{subcategory.name}</div>
                                                                            </div>
                                                                        </td>
                                                                        <td className="invoice-cell-qty" style={{ textAlign: "center" }}>{subcategory.quantity}</td>
                                                                        <td className="invoice-cell-rate" style={{ textAlign: "right" }}>{subcategory.unitPrice ? subcategory.unitPrice : "—"}</td>
                                                                        <td className="invoice-cell-amount" style={{ textAlign: "right" }}>{amount}</td>
                                                                    </tr>
                                                                );
                                                            })}
                                                        </tbody>
                                                    </table>
                                                </div>

                                                <div className="invoice-total-container">
                                                    <div className="invoice-total-box">
                                                        <div className="invoice-total-label">Total</div>
                                                        <div className="invoice-total-value">
                                                            {orderDetails.total || "—"}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="invoice-guarantee-box">
                                                    <div className="invoice-guarantee-badge">
                                                        <FaShieldAlt className="invoice-guarantee-badge-icon" />
                                                    </div>
                                                    <div className="invoice-guarantee-content">
                                                        <div className="invoice-guarantee-title">3-Month Workmanship Guarantee</div>
                                                        <div className="invoice-guarantee-text">
                                                            We provide a 3-Month Workmanship Guarantee on the services performed.
                                                            If any issue arises due to our workmanship within <strong>3 months</strong> from the invoice date,
                                                            Quick Fix Services will rectify the workmanship <strong>free of charge</strong>.
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="invoice-thanks-block">
                                                    <div className="invoice-thanks-title-row">
                                                        <div className="invoice-thanks-line" />
                                                        <span className="invoice-thanks-title">Thank You!</span>
                                                        <div className="invoice-thanks-line" />
                                                    </div>
                                                    <div className="invoice-thanks-subtitle">
                                                        Thank you for choosing <strong>Quick Fix Services</strong>.
                                                    </div>
                                                </div>

                                                <div className="invoice-footer-bar">
                                                    <div className="invoice-footer-title">Quick Fix Services</div>
                                                    <div className="invoice-footer-phone-row">
                                                        <FaPhoneAlt className="invoice-footer-phone-icon" />
                                                        <span>8095867649</span>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {isCancelled ? (
                                            <div
                                                className="orders-timeline orders-timeline-cancelled"
                                                role="status"
                                                aria-label="Order cancelled"
                                            >
                                                <div className="orders-timeline-step is-complete">
                                                    <span className="orders-timeline-icon">
                                                        <FaCheckCircle />
                                                    </span>
                                                    <span>Pending</span>
                                                    <small>
                                                        {getStatusDate(order, "pending")}
                                                    </small>
                                                </div>
                                                <div className="orders-timeline-line is-complete" />
                                                <div className="orders-timeline-step is-cancelled">
                                                    <span className="orders-timeline-icon">
                                                        <FaTimesCircle />
                                                    </span>
                                                    <span>Cancelled</span>
                                                    <small>
                                                        {getStatusDate(order, "cancelled")}
                                                    </small>
                                                </div>
                                            </div>
                                        ) : (
                                            <div
                                                className="orders-timeline"
                                                role="status"
                                                aria-label={`Order status: ${statusSteps[statusStep]}`}
                                            >
                                                {statusSteps.map((step, index) => (
                                                    <React.Fragment
                                                        key={step}
                                                    >
                                                        {index > 0 && (
                                                            <div
                                                                className={`orders-timeline-line ${
                                                                    index <= statusStep
                                                                        ? "is-complete"
                                                                        : ""
                                                                }`}
                                                            />
                                                        )}
                                                        <div
                                                            className={`orders-timeline-step ${
                                                                index <= statusStep
                                                                    ? "is-complete"
                                                                    : ""
                                                            } ${
                                                                index === statusStep
                                                                    ? "is-current"
                                                                    : ""
                                                            }`}
                                                        >
                                                            <span className="orders-timeline-icon">
                                                                {index <= statusStep ? (
                                                                    <FaCheckCircle />
                                                                ) : (
                                                                    <span />
                                                                )}
                                                            </span>
                                                            <span>{step}</span>
                                                            {index <= statusStep && (
                                                                <small>
                                                                    {getStatusDate(
                                                                        order,
                                                                        step.toLowerCase(),
                                                                    )}
                                                                </small>
                                                            )}
                                                        </div>
                                                    </React.Fragment>
                                                ))}
                                            </div>
                                        )}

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
