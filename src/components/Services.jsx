import React, { useLayoutEffect, useRef, useState } from "react";
import {
    FaBolt,
    FaTint,
    FaHammer,
    FaTv,
    FaTools,
    FaRegComment,
    FaArrowRight,
    FaWhatsapp,
    FaCalendarAlt,
    FaPaintRoller,
    FaIndustry,
    FaBorderAll,
    FaVideo,
    FaInfoCircle,
} from "react-icons/fa";

const categories = [
    { id: "all", label: "All Services" },
    { id: "electrical", label: "Electrical" },
    { id: "plumbing", label: "Plumbing" },
    { id: "security", label: "CCTV Installation" },
    { id: "carpentry", label: "Carpentry" },
    { id: "painting", label: "Painting" },
    { id: "fabrication", label: "Fabrication & Aluminium" },
    { id: "mounting", label: "Mounting & Drilling" },
    { id: "custom-services", label: "Custom Services" },
];

const services = [
    {
        id: "elec-gen",
        title: "Electrical Services",
        category: "electrical",
        icon: FaBolt,
        description:
            "Same-day electrical repairs, home wiring, safety checks, and emergency electrician services in Shivamogga by certified professionals.",
        message:
            "Hi, I want to book General Electrical Services / Electrician in Shivamogga.",
    },
    {
        id: "plumb-gen",
        title: "Plumbing Services",
        category: "plumbing",
        icon: FaTint,
        description:
            "Water leakage repair, pipe repair, tap fix, and complete bathroom plumbing solutions by experienced plumbers in Shivamogga.",
        message:
            "Hi, I want to book General Plumbing Services / Plumber in Shivamogga.",
    },
    {
        id: "cctv-installation",
        title: "CCTV Installation",
        category: "security",
        icon: FaVideo,
        description:
            "Professional CCTV camera installation for homes and businesses in Shivamogga, with careful camera placement and setup.",
        message: "Hi, I want to book CCTV Installation in Shivamogga.",
    },
    {
        id: "painting-services",
        title: "Painting Services",
        category: "painting",
        icon: FaPaintRoller,
        description:
            "Interior and exterior wall painting, wall putty finish, waterproof primer coatings, texture painting, and touch-up works in Shivamogga.",
        message:
            "Hi, I want to book Painting Services / Painter in Shivamogga.",
    },
    {
        id: "aluminium-work",
        title: "Aluminium Work",
        category: "fabrication",
        icon: FaBorderAll,
        description:
            "Custom aluminium partition fabrication, sliding windows, aluminium doors, section framing, and mosquito mesh installations in Shivamogga.",
        message:
            "Hi, I want to book Aluminium Work / Partition Services in Shivamogga.",
    },
    {
        id: "fabrication-work",
        title: "Fabrication & Welding Work",
        category: "fabrication",
        icon: FaIndustry,
        description:
            "Structural steel fabrication, safety grills, iron main gates, balcony railings, shed fabrication, and on-site welding repairs in Shivamogga.",
        message: "Hi, I want to book Fabrication & Welding Work in Shivamogga.",
    },
    {
        id: "carp-gen",
        title: "Carpentry",
        category: "carpentry",
        icon: FaHammer,
        description:
            "Affordable carpentry in Shivamogga including door repair, cabinet fix, lock repair, and custom woodwork solutions.",
        message:
            "Hi, I want to book Carpentry Services / Carpenter in Shivamogga.",
    },
    {
        id: "tv-mount",
        title: "TV Wall Mount Installation",
        category: "mounting",
        icon: FaTv,
        description:
            "Secure TV wall mount installation for all sizes and brands with clean wire concealment and precise level alignment.",
        message:
            "Hi, I want to book TV Wall Mount / TV Installation in Shivamogga.",
    },
    {
        id: "custom-services",
        title: "Custom Services",
        category: "custom-services",
        icon: FaTools,
        description:
            "Need something not listed? Tell us what service you need and place a custom booking.",
        message:
            "Hi, I need a custom service in Shivamogga. Please let me describe what I need.",
    },
];

const serviceSubcategories = {
    "Electrical Services": [
        {
            name: "Electrical Service Basic",
            price: 299,
            descriptionIntro: "This includes:",
            description: [
                "1 or 2 bulb fitting only",
                "1 or 2 switch / socket / regulator change only",
                "other minor electrical repair work based on your requirements",
            ],
        },
        {
            name: "Electrical Service Standard",
            price: 799,
            descriptionIntro: "This includes:",
            description: [
                "Switch board change",
                "New electrical point (short length wiring)",
                "Other minor electrical repair work based on your requirements",
            ],
        },
        {
            name: "Electrical Service premium",
            price: 1499,
            descriptionIntro: "This includes:",
            description: [
                "One major electrical repair work (new electrical point for long distances, etc.)",
            ],
        },
        {
            name: "LED tube light installation / replacement",
            price: 199,
            descriptionIntro: "This includes:",
            description: ["one LED tube light installation / replacement only"],
        },
        {
            name: "Spot light installation / replacement without drilling",
            price: 99,
            descriptionIntro: "This includes:",
            description: [
                "one spot light installation / replacement only without drilling",
            ],
        },
        {
            name: "Spot light installation / replacement with drilling",
            price: 199,
            descriptionIntro: "This includes:",
            description: [
                "one spot light installation / replacement only with drilling",
            ],
        },
        {
            name: "New Ceiling Fan installation",
            price: 299,
            descriptionIntro: "This includes:",
            description: ["one new ceiling fan installation only"],
        },
        {
            name: "Ceiling Fan replacement",
            price: 349,
            descriptionIntro: "This includes:",
            description: ["one ceiling fan replacement only"],
        },
        {
            name: "Visiting Charge (Not sure which service you need, or need something else)",
            price: 199,
            descriptionIntro: "Please note:",
            description: [
                "Choose this option if you are unsure about the required service or need a service not listed here.",
                "A technician will visit to assess the work and provide an estimated quotation.",
                "The ₹199 visiting charge will be deducted from the final quotation amount if you proceed with the work.",
            ],
        },
    ],
    "Plumbing Services": [
        {
            name: "Tap Change / New Tap Installation",
            price: 149,
            descriptionIntro: "This includes:",
            description: ["one Tap Change / New Tap Installation only"],
        },
        {
            name: "Open damaged pipe and repair / replace",
            price: 199,
            descriptionIntro: "This includes:",
            description: ["one open damaged pipe and repair / replace only"],
        },
        {
            name: "Fitting repair / replace",
            price: 199,
            descriptionIntro: "This includes:",
            description: [
                "one fitting(elbow, bend, Tee, spindle, etc) repair / replace only",
            ],
        },
        {
            name: "Sink / Wash Basin / Urinal Fitting New / Replacement",
            price: 499,
            descriptionIntro: "This includes:",
            description: [
                "one Sink / Wash Basin / Urinal Fitting New / Replacement only",
            ],
        },
        {
            name: "Geyser Fitting New / Replacement",
            price: 299,
            descriptionIntro: "This includes:",
            description: ["one geyser fitting new / replacement only"],
        },
        {
            name: "Visiting Charge (Not sure which service you need, or need something else)",
            price: 199,
            descriptionIntro: "Please note:",
            description: [
                "Choose this option if you are unsure about the required service or need a service not listed here.",
                "A technician will visit to assess the work and provide an estimated quotation.",
                "The ₹199 visiting charge will be deducted from the final quotation amount if you proceed with the work.",
            ],
        },
    ],
    "CCTV Installation": [
        {
            name: "Visiting Charge",
            price: 199,
            descriptionIntro: "Please note:",
            description: [
                "CCTV installation services do not have a fixed price.",
                "Book a site visit to discuss the work with our technician and receive an estimated quotation.",
                "The ₹199 visiting charge will be deducted from the final quotation amount if you proceed with the work.",
            ],
        },
    ],
    "Painting Services": [
        {
            name: "Interior Painting",
            price: 99,
            description: [
                "Prepare interior wall surfaces",
                "Apply paint and finish",
            ],
        },
        {
            name: "Exterior Painting",
            price: 99,
            description: [
                "Prepare exterior wall surfaces",
                "Apply paint and finish",
            ],
        },
        {
            name: "Visiting Charge (Not sure which service you need, or need something else)",
            price: 199,
            descriptionIntro: "Please note:",
            description: [
                "Choose this option if you are unsure about the required service or need a service not listed here.",
                "A technician will visit to assess the work and provide an estimated quotation.",
                "The ₹199 visiting charge will be deducted from the final quotation amount if you proceed with the work.",
            ],
        },
    ],
    "Aluminium Work": [
        {
            name: "Visiting Charge",
            price: 199,
            descriptionIntro: "Please note:",
            description: [
                "Aluminium work services do not have a fixed price.",
                "Book a site visit to discuss the work with our technician and receive an estimated quotation.",
                "The ₹199 visiting charge will be deducted from the final quotation amount if you proceed with the work.",
            ],
        },
    ],
    "Fabrication & Welding Work": [
        {
            name: "Visiting Charge",
            price: 199,
            descriptionIntro: "Please note:",
            description: [
                "Fabrication and welding services do not have a fixed price.",
                "Book a site visit to discuss the work with our technician and receive an estimated quotation.",
                "The ₹199 visiting charge will be deducted from the final quotation amount if you proceed with the work.",
            ],
        },
    ],
    Carpentry: [
        {
            name: "Door Repair",
            price: 99,
            description: [
                "Adjust door alignment",
                "Repair hinges, handles, or related woodwork",
            ],
        },
        {
            name: "Custom Woodwork",
            price: 99,
            description: [
                "Custom carpentry based on your requested design",
                "Use your measurements and requirements",
            ],
        },
        {
            name: "Visiting Charge (Not sure which service you need, or need something else)",
            price: 199,
            descriptionIntro: "Please note:",
            description: [
                "Choose this option if you are unsure about the required service or need a service not listed here.",
                "A technician will visit to assess the work and provide an estimated quotation.",
                "The ₹199 visiting charge will be deducted from the final quotation amount if you proceed with the work.",
            ],
        },
    ],
    "TV Wall Mount Installation": [
        {
            name: "TV Mounting",
            price: 99,
            description: [
                "Mount the TV on the selected wall",
                "Level the TV after installation",
            ],
        },
        {
            name: "Wire Concealment",
            price: 99,
            description: [
                "Conceal TV cables along the wall",
                "Leave a neat cable finish",
            ],
        },
        {
            name: "Visiting Charge (Not sure which service you need, or need something else)",
            price: 199,
            descriptionIntro: "Please note:",
            description: [
                "Choose this option if you are unsure about the required service or need a service not listed here.",
                "A technician will visit to assess the work and provide an estimated quotation.",
                "The ₹199 visiting charge will be deducted from the final quotation amount if you proceed with the work.",
            ],
        },
    ],
    "Custom Services": [
        {
            name: "Visiting Charge",
            price: 199,
            descriptionIntro: "Please note:",
            description: [
                "Custom services do not have a fixed price.",
                "Book a site visit to discuss the work with our technician and receive an estimated quotation.",
                "The ₹199 visiting charge will be deducted from the final quotation amount if you proceed with the work.",
            ],
        },
    ],
};

export default function Services({ authUser, onAuthClick, onWhatsAppEnquiry }) {
    const [activeCategory, setActiveCategory] = useState("all");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isBooking, setIsBooking] = useState(false);
    const [selectedService, setSelectedService] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [customerMobile, setCustomerMobile] = useState("");
    const [serviceSubcategory, setServiceSubcategory] = useState("");
    const [bookingStep, setBookingStep] = useState("details");
    const [bookingItems, setBookingItems] = useState([]);
    const [additionalSubcategory, setAdditionalSubcategory] = useState("");
    const [serviceDetails, setServiceDetails] = useState("");
    const [customerLocation, setCustomerLocation] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [bookingError, setBookingError] = useState("");
    const [createdOrderId, setCreatedOrderId] = useState("");
    const bookingContentRef = useRef(null);

    useLayoutEffect(() => {
        const content = bookingContentRef.current;
        if (!createdOrderId || !content) return undefined;

        let timeoutId;
        const finishTransition = () => {
            content.style.height = "auto";
            content.style.overflow = "";
        };
        const handleTransitionEnd = (event) => {
            if (event.target === content && event.propertyName === "height") {
                window.clearTimeout(timeoutId);
                content.removeEventListener(
                    "transitionend",
                    handleTransitionEnd,
                );
                finishTransition();
            }
        };
        content.addEventListener("transitionend", handleTransitionEnd);
        timeoutId = window.setTimeout(() => {
            content.removeEventListener("transitionend", handleTransitionEnd);
            finishTransition();
        }, 850);

        const frameId = window.requestAnimationFrame(() => {
            const nextHeight =
                content.firstElementChild?.getBoundingClientRect().height;
            content.style.height = `${nextHeight ?? content.scrollHeight}px`;
        });

        return () => {
            window.cancelAnimationFrame(frameId);
            window.clearTimeout(timeoutId);
            content.removeEventListener("transitionend", handleTransitionEnd);
        };
    }, [createdOrderId]);

    const orderApiUrl =
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1"
            ? "/api/orders"
            : "https://quickfixservices.onrender.com/api/orders";

    const filteredServices =
        activeCategory === "all"
            ? services
            : services.filter((service) => service.category === activeCategory);
    const selectedServiceSubcategories =
        serviceSubcategories[selectedService] || [];
    const selectedSubcategoryDetails = selectedServiceSubcategories.find(
        (subcategory) => subcategory.name === serviceSubcategory,
    );
    const availableBookingSubcategories = selectedServiceSubcategories.filter(
        (subcategory) =>
            !bookingItems.some((item) => item.name === subcategory.name),
    );
    const bookingTotal = bookingItems.reduce((total, item) => {
        const subcategory = selectedServiceSubcategories.find(
            (option) => option.name === item.name,
        );
        return total + (subcategory?.price ?? 0) * item.quantity;
    }, 0);

    const handleEnquiryClick = (e, serviceTitle, isCustomService = false) => {
        e.preventDefault();
        if (onWhatsAppEnquiry) {
            onWhatsAppEnquiry(serviceTitle);
            return;
        }
        setIsBooking(false);
        setBookingError("");
        setCreatedOrderId("");
        setSelectedService(serviceTitle);
        setServiceDetails(isCustomService ? "" : serviceTitle);
        if (authUser) {
            setCustomerName(
                [authUser.firstName, authUser.lastName]
                    .filter(Boolean)
                    .join(" "),
            );
            setCustomerMobile(authUser.phone || "");
        }
        setIsModalOpen(true);
    };

    const handleBookClick = (serviceTitle, isCustomService = false) => {
        setIsBooking(true);
        setBookingError("");
        setCreatedOrderId("");
        setSelectedService(serviceTitle);
        setServiceSubcategory("");
        setBookingStep("details");
        setBookingItems([]);
        setAdditionalSubcategory("");
        setServiceDetails(isCustomService ? "" : serviceTitle);
        setCustomerName(
            [authUser.firstName, authUser.lastName].filter(Boolean).join(" "),
        );
        setCustomerMobile(authUser.phone || "");
        setIsModalOpen(true);
    };

    const handlePrimarySubcategoryChange = (subcategoryName) => {
        setServiceSubcategory(subcategoryName);
        setBookingItems((currentItems) => {
            if (currentItems.length === 0) return currentItems;

            return [
                { name: subcategoryName, quantity: 1 },
                ...currentItems
                    .slice(1)
                    .filter((item) => item.name !== subcategoryName),
            ];
        });
    };

    const updateBookingItemQuantity = (subcategoryName, change) => {
        setBookingItems((currentItems) =>
            currentItems.map((item) =>
                item.name === subcategoryName
                    ? {
                          ...item,
                          quantity: Math.max(1, item.quantity + change),
                      }
                    : item,
            ),
        );
    };

    const addBookingSubcategory = () => {
        setBookingItems((currentItems) => [
            ...currentItems,
            { name: additionalSubcategory, quantity: 1 },
        ]);
        setAdditionalSubcategory("");
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();

        if (isBooking && bookingStep === "details") {
            setBookingError("");
            setBookingItems((currentItems) => [
                { name: serviceSubcategory, quantity: 1 },
                ...currentItems
                    .slice(1)
                    .filter((item) => item.name !== serviceSubcategory),
            ]);
            setBookingStep("review");
            return;
        }

        if (isBooking) {
            setBookingError("");
            setIsSubmitting(true);

            try {
                const response = await fetch(orderApiUrl, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("quickfix_token") || ""}`,
                    },
                    body: JSON.stringify({
                        service: [
                            selectedService,
                            ...bookingItems.map((item) => {
                                const subcategory =
                                    selectedServiceSubcategories.find(
                                        (option) => option.name === item.name,
                                    );
                                return `${item.name} x${item.quantity} (₹${subcategory.price * item.quantity})`;
                            }),
                            serviceDetails !== selectedService
                                ? `Details: ${serviceDetails}`
                                : "",
                            `Total: ₹${bookingTotal}`,
                        ]
                            .filter(Boolean)
                            .join(" | "),
                        customerName,
                        customerPhone: customerMobile,
                        location: customerLocation,
                    }),
                });
                const result = await response.json();

                if (!response.ok || !result.success || !result.order?.id) {
                    throw new Error(
                        result.message ||
                            "Unable to place your booking. Please try again.",
                    );
                }

                if (bookingContentRef.current) {
                    const content = bookingContentRef.current;
                    content.style.height = `${content.getBoundingClientRect().height}px`;
                    content.style.overflow = "hidden";
                    content.getBoundingClientRect();
                }
                setCreatedOrderId(result.order.id);
            } catch (error) {
                setBookingError(
                    error instanceof TypeError
                        ? "Unable to connect to the server. Please try again."
                        : error.message,
                );
            } finally {
                setIsSubmitting(false);
            }

            return;
        }

        const messageText = `*New Service ${isBooking ? "Booking" : "Enquiry"}*
• *Customer Name:* ${customerName || "Not specified"}
• *Mobile Number:* ${customerMobile || "Not specified"}
• *Service Needed:* ${serviceDetails || selectedService}
• *Location:* ${customerLocation || "Not specified"}`;

        const waUrl = `https://wa.me/918095867649?text=${encodeURIComponent(messageText)}`;
        window.open(waUrl, "_blank", "noopener,noreferrer");
        setIsModalOpen(false);
        setCustomerName("");
        setCustomerMobile("");
        setCustomerLocation("");
    };

    return (
        <section id="services" className="services-section section-padding">
            {/* Light background grid effect is handled in Components.css */}
            <div className="container">
                {/* Section Header */}
                <div className="services-section-header reveal">
                    <span className="services-header-badge">
                        OUR SERVICES IN SHIVAMOGGA
                    </span>
                    <h2 className="services-header-title">
                        Home Maintenance & Repair Services,
                        <br />
                        <span className="services-header-title-accent">
                            Done Right in Shivamogga
                        </span>
                    </h2>
                    <p className="services-header-text">
                        From emergency electrical repairs to expert plumbing and
                        professional carpentry — our skilled local technicians
                        in Shivamogga handle every job with absolute care and
                        precision.
                    </p>
                    <div className="services-header-line" aria-hidden="true" />
                </div>

                {/* Filter Navigation */}
                <div className="services-filter reveal">
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            className={`filter-btn ${activeCategory === category.id ? "active" : ""}`}
                            onClick={() => setActiveCategory(category.id)}
                        >
                            {category.label}
                        </button>
                    ))}
                </div>

                {/* Services Grid */}
                <div className="services-grid" key={activeCategory}>
                    {filteredServices.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <article
                                key={service.id}
                                className="service-card"
                                style={{ animationDelay: `${index * 30}ms` }}
                            >
                                {/* Icon Badge */}
                                <div className="service-icon-badge">
                                    <Icon className="service-icon-svg" />
                                </div>

                                {/* Content */}
                                <h3 className="service-card-title">
                                    {service.title}
                                </h3>
                                <p className="service-card-description">
                                    {service.description}
                                </p>

                                {/* Footer Action Link */}
                                <div className="service-card-footer">
                                    <button
                                        onClick={(e) =>
                                            handleEnquiryClick(
                                                e,
                                                service.title,
                                                service.id ===
                                                    "custom-services",
                                            )
                                        }
                                        className="service-card-action-link"
                                        aria-label={`Enquire about ${service.title} in Shivamogga`}
                                    >
                                        <FaRegComment className="action-chat-icon" />
                                        <span>Enquire on WhatsApp</span>
                                        <FaArrowRight className="action-arrow-icon" />
                                    </button>
                                    {!authUser && (
                                        <p className="service-card-signin-prompt">
                                            Or{" "}
                                            <button
                                                type="button"
                                                onClick={onAuthClick}
                                            >
                                                sign in
                                            </button>{" "}
                                            to place an order in the
                                            application.
                                        </p>
                                    )}
                                    {authUser && (
                                        <button
                                            type="button"
                                            className="service-card-book-button"
                                            onClick={() =>
                                                handleBookClick(
                                                    service.title,
                                                    service.id ===
                                                        "custom-services",
                                                )
                                            }
                                            aria-label={`Book ${service.title} in Shivamogga`}
                                        >
                                            <FaCalendarAlt />
                                            <span>Book Services</span>
                                        </button>
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>

            {/* Enquiry Form Modal */}
            {isModalOpen && (
                <div
                    className="enquiry-modal-overlay"
                    onClick={() => setIsModalOpen(false)}
                >
                    <div
                        className="enquiry-modal-content glass-panel"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="enquiry-modal-close"
                            onClick={() => setIsModalOpen(false)}
                            aria-label="Close modal"
                        >
                            &times;
                        </button>
                        <div className="enquiry-modal-header">
                            <h3 className="enquiry-modal-title">
                                {isBooking
                                    ? bookingStep === "review"
                                        ? "Review Your Booking"
                                        : "Book a Service"
                                    : "Service Enquiry"}
                            </h3>
                            <p className="enquiry-modal-subtitle">
                                {isBooking && bookingStep === "review"
                                    ? "Check quantities and confirm your service"
                                    : "Quick Fix Services Customer Care"}
                            </p>
                        </div>

                        <div
                            ref={bookingContentRef}
                            className="enquiry-modal-body"
                        >
                            {createdOrderId ? (
                                <div
                                    className="booking-confirmation"
                                    role="status"
                                >
                                    <h4>Booking placed successfully</h4>
                                    <p>
                                        Your booking reference is{" "}
                                        <strong>{createdOrderId}</strong>. We
                                        will contact you to confirm the service.
                                    </p>
                                    <button
                                        type="button"
                                        className="enquiry-submit-btn"
                                        onClick={() => setIsModalOpen(false)}
                                    >
                                        Close
                                    </button>
                                </div>
                            ) : (
                                <form
                                    onSubmit={handleFormSubmit}
                                    className="enquiry-modal-form"
                                >
                                    {bookingError && (
                                        <p
                                            className="booking-error"
                                            role="alert"
                                        >
                                            {bookingError}
                                        </p>
                                    )}
                                    {isBooking && bookingStep === "review" ? (
                                        <div className="booking-review">
                                            <div className="booking-review-items">
                                                {bookingItems.map(
                                                    (item, index) => {
                                                        const subcategory =
                                                            selectedServiceSubcategories.find(
                                                                (option) =>
                                                                    option.name ===
                                                                    item.name,
                                                            );

                                                        return (
                                                            <div
                                                                className="booking-review-item"
                                                                key={item.name}
                                                            >
                                                                <div className="booking-review-item-details">
                                                                    <strong>
                                                                        {
                                                                            item.name
                                                                        }
                                                                    </strong>
                                                                    <span>
                                                                        ₹
                                                                        {
                                                                            subcategory.price
                                                                        }{" "}
                                                                        each
                                                                        {" · "}₹
                                                                        {subcategory.price *
                                                                            item.quantity}{" "}
                                                                        subtotal
                                                                    </span>
                                                                </div>
                                                                <div className="booking-quantity-controls">
                                                                    <button
                                                                        type="button"
                                                                        onClick={() =>
                                                                            updateBookingItemQuantity(
                                                                                item.name,
                                                                                -1,
                                                                            )
                                                                        }
                                                                        disabled={
                                                                            item.quantity ===
                                                                            1
                                                                        }
                                                                        aria-label={`Decrease ${item.name} quantity`}
                                                                    >
                                                                        -
                                                                    </button>
                                                                    <output
                                                                        aria-live="polite"
                                                                        aria-label={`${item.name} quantity`}
                                                                    >
                                                                        {
                                                                            item.quantity
                                                                        }
                                                                    </output>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() =>
                                                                            updateBookingItemQuantity(
                                                                                item.name,
                                                                                1,
                                                                            )
                                                                        }
                                                                        aria-label={`Increase ${item.name} quantity`}
                                                                    >
                                                                        +
                                                                    </button>
                                                                    {index >
                                                                        0 && (
                                                                        <button
                                                                            type="button"
                                                                            className="booking-remove-subcategory"
                                                                            onClick={() =>
                                                                                setBookingItems(
                                                                                    (
                                                                                        currentItems,
                                                                                    ) =>
                                                                                        currentItems.filter(
                                                                                            (
                                                                                                currentItem,
                                                                                            ) =>
                                                                                                currentItem.name !==
                                                                                                item.name,
                                                                                        ),
                                                                                )
                                                                            }
                                                                        >
                                                                            Remove
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        );
                                                    },
                                                )}
                                            </div>

                                            {availableBookingSubcategories.length >
                                                0 && (
                                                <div className="booking-add-subcategory">
                                                    <div className="form-group">
                                                        <label htmlFor="additional-subcategory">
                                                            Add another
                                                            subcategory
                                                        </label>
                                                        <select
                                                            id="additional-subcategory"
                                                            value={
                                                                additionalSubcategory
                                                            }
                                                            onChange={(event) =>
                                                                setAdditionalSubcategory(
                                                                    event.target
                                                                        .value,
                                                                )
                                                            }
                                                        >
                                                            <option value="">
                                                                Select a
                                                                subcategory
                                                            </option>
                                                            {availableBookingSubcategories.map(
                                                                (
                                                                    subcategory,
                                                                ) => (
                                                                    <option
                                                                        key={
                                                                            subcategory.name
                                                                        }
                                                                        value={
                                                                            subcategory.name
                                                                        }
                                                                    >
                                                                        {
                                                                            subcategory.name
                                                                        }{" "}
                                                                        - ₹
                                                                        {
                                                                            subcategory.price
                                                                        }
                                                                    </option>
                                                                ),
                                                            )}
                                                        </select>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        className="booking-add-subcategory-button"
                                                        onClick={
                                                            addBookingSubcategory
                                                        }
                                                        disabled={
                                                            !additionalSubcategory
                                                        }
                                                    >
                                                        Add
                                                    </button>
                                                </div>
                                            )}

                                            {serviceDetails &&
                                                serviceDetails !==
                                                    selectedService && (
                                                    <p className="booking-review-extra-details">
                                                        <strong>
                                                            Additional details:
                                                        </strong>{" "}
                                                        {serviceDetails}
                                                    </p>
                                                )}

                                            <div className="booking-review-total">
                                                <span>Total</span>
                                                <strong>₹{bookingTotal}</strong>
                                            </div>
                                            <div className="booking-review-actions">
                                                <button
                                                    type="button"
                                                    className="booking-back-button"
                                                    onClick={() => {
                                                        setBookingError("");
                                                        setBookingStep(
                                                            "details",
                                                        );
                                                    }}
                                                >
                                                    Back
                                                </button>
                                                <button
                                                    type="submit"
                                                    className="enquiry-submit-btn"
                                                    disabled={isSubmitting}
                                                >
                                                    {isSubmitting
                                                        ? "Confirming..."
                                                        : "Confirm Booking"}
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="form-group">
                                                <label htmlFor="customer-name">
                                                    Your Name
                                                </label>
                                                <input
                                                    type="text"
                                                    id="customer-name"
                                                    value={customerName}
                                                    onChange={(e) =>
                                                        setCustomerName(
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="Enter your name"
                                                    required
                                                />
                                            </div>

                                            <div className="form-group">
                                                <label htmlFor="customer-mobile">
                                                    Mobile Number
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="customer-mobile"
                                                    value={customerMobile}
                                                    onChange={(e) =>
                                                        setCustomerMobile(
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="Enter 10-digit mobile number"
                                                    pattern="[0-9]{10}"
                                                    title="Please enter a valid 10-digit mobile number"
                                                    required
                                                />
                                            </div>

                                            {isBooking && (
                                                <div className="form-group">
                                                    <label htmlFor="service-subcategory">
                                                        Service Subcategory
                                                    </label>
                                                    <select
                                                        id="service-subcategory"
                                                        value={
                                                            serviceSubcategory
                                                        }
                                                        onChange={(e) =>
                                                            handlePrimarySubcategoryChange(
                                                                e.target.value,
                                                            )
                                                        }
                                                        required
                                                    >
                                                        <option value="">
                                                            Select a subcategory
                                                        </option>
                                                        {serviceSubcategories[
                                                            selectedService
                                                        ].map((subcategory) => (
                                                            <option
                                                                key={
                                                                    subcategory.name
                                                                }
                                                                value={
                                                                    subcategory.name
                                                                }
                                                            >
                                                                {
                                                                    subcategory.name
                                                                }{" "}
                                                                - ₹{subcategory.price}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            )}
                                            {isBooking &&
                                                selectedSubcategoryDetails && (
                                                    <div
                                                        className="service-subcategory-description"
                                                        role="status"
                                                    >
                                                        <span className="service-subcategory-description-label">
                                                            Description
                                                        </span>
                                                        {selectedSubcategoryDetails.descriptionIntro && (
                                                            <span
                                                                style={{
                                                                    fontSize:
                                                                        "12px",
                                                                }}
                                                            >
                                                                {
                                                                    selectedSubcategoryDetails.descriptionIntro
                                                                }
                                                            </span>
                                                        )}
                                                        <ul>
                                                            {selectedSubcategoryDetails.description.map(
                                                                (item) => (
                                                                    <li
                                                                        key={
                                                                            item
                                                                        }
                                                                    >
                                                                        {item}
                                                                    </li>
                                                                ),
                                                            )}
                                                        </ul>
                                                    </div>
                                                )}
                                            {isBooking &&
                                                selectedSubcategoryDetails && (
                                                    <div className="form-group">
                                                        <label htmlFor="service-price">
                                                            Price
                                                        </label>
                                                        <div className="service-price-input-wrapper">
                                                            <input
                                                                type="text"
                                                                id="service-price"
                                                                className="service-price-value"
                                                                value={`₹${selectedSubcategoryDetails.price}`}
                                                                readOnly
                                                                aria-readonly="true"
                                                            />
                                                            <button
                                                                type="button"
                                                                className="service-price-info"
                                                                aria-label="Price information"
                                                            >
                                                                <FaInfoCircle aria-hidden="true" />
                                                                <span
                                                                    className="service-price-tooltip"
                                                                    role="tooltip"
                                                                >
                                                                    Price shown
                                                                    applies to
                                                                    this service
                                                                    subcategory.
                                                                </span>
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}
                                            <div className="form-group">
                                                <label htmlFor="service-needed">
                                                    Service Needed
                                                </label>
                                                <input
                                                    type="text"
                                                    id="service-needed"
                                                    value={serviceDetails}
                                                    onChange={(e) =>
                                                        setServiceDetails(
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="What service are you looking for?"
                                                    maxLength={
                                                        isBooking ? 60 : 120
                                                    }
                                                    required
                                                />
                                            </div>

                                            <div className="form-group">
                                                <label htmlFor="customer-location">
                                                    Your Location / Address
                                                </label>
                                                <input
                                                    type="text"
                                                    id="customer-location"
                                                    value={customerLocation}
                                                    onChange={(e) =>
                                                        setCustomerLocation(
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="Enter your area in Shivamogga"
                                                    required
                                                />
                                            </div>

                                            <button
                                                type="submit"
                                                className="enquiry-submit-btn"
                                                disabled={isSubmitting}
                                            >
                                                {isBooking ? (
                                                    <FaArrowRight size={18} />
                                                ) : (
                                                    <FaWhatsapp size={18} />
                                                )}
                                                <span>
                                                    {isBooking
                                                        ? "Review Booking"
                                                        : "Send Enquiry via WhatsApp"}
                                                </span>
                                            </button>
                                        </>
                                    )}
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
