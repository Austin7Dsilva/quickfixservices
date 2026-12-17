import React from 'react';
import { FaWhatsapp, FaExclamationTriangle, FaArrowLeft, FaSignInAlt } from 'react-icons/fa';
import './WhatsAppNoticeModal.css';

export default function WhatsAppNoticeModal({
    isOpen,
    isSignedIn,
    onClose,
    onSignIn,
    onGoToWebsite,
    onContinue,
}) {
    if (!isOpen) return null;

    return (
        <div className="whatsapp-notice-backdrop" role="presentation" onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
        }}>
            <div className="whatsapp-notice-modal" role="dialog" aria-modal="true" aria-labelledby="whatsapp-notice-title">
                <div className="whatsapp-notice-icon" aria-hidden="true">
                    <FaExclamationTriangle />
                </div>
                <p className="whatsapp-notice-label">Alert</p>
                <h2 id="whatsapp-notice-title">
                    {isSignedIn ? 'Book through the website for smoother tracking' : 'Please sign in before continuing'}
                </h2>
                <p className="whatsapp-notice-description">
                    {isSignedIn
                        ? 'Services requested through WhatsApp cannot be tracked reliably. Please book on the website for a smooth, trackable process.'
                        : 'To continue and keep your enquiry connected to your account, please sign in first.'}
                </p>

                {isSignedIn ? (
                    <div className="whatsapp-notice-actions">
                        <button type="button" className="whatsapp-notice-primary" onClick={onGoToWebsite}>
                            <FaArrowLeft /> Go to website and book services
                        </button>
                        <button type="button" className="whatsapp-notice-secondary" onClick={onContinue}>
                            <FaWhatsapp /> Continue on WhatsApp
                        </button>
                    </div>
                ) : (
                    <div className="whatsapp-notice-actions">
                        <button type="button" className="whatsapp-notice-primary" onClick={onSignIn}>
                            <FaSignInAlt /> Sign in first
                        </button>
                        <button type="button" className="whatsapp-notice-secondary" onClick={onClose}>
                            <FaArrowLeft /> Go back
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
