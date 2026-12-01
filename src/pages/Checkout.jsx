
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  Check,
  AlertCircle
} from 'lucide-react';

import { useCart } from '../context/CartContext';
import { PACKAGING_TYPES } from '../data/brandData.js';
import './Checkout.css';
import googlePayQr from '../assets/google-pay-qr.jpeg';

const BUSINESS_PHONE = '918397968430';
const CONTACT_NUMBER = '+91 83979 68430';
const UPI_ID = 'dimplesharma2600@okaxis';

function pkgLabel(id) {
  if (id === 'combo') return 'Combo Pack';
  return PACKAGING_TYPES[id]?.label ?? id;
}

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
};

function validateForm(f) {
  const errors = {};

  if (!f.name.trim()) errors.name = 'Name is required';

  if (!/^[6-9]\d{9}$/.test(f.phone)) {
    errors.phone = 'Enter a valid 10-digit mobile number';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
    errors.email = 'Enter a valid email';
  }

  if (!f.address.trim() || f.address.trim().length < 10) {
    errors.address = 'Enter your full delivery address';
  }

  if (!f.city.trim()) errors.city = 'City is required';
  if (!f.state.trim()) errors.state = 'State is required';

  if (!/^\d{6}$/.test(f.pincode)) {
    errors.pincode = 'Enter a valid 6-digit pincode';
  }

  return errors;
}

export default function Checkout() {
  const {
    cartItems,
    subtotal,
    itemCount,
    updateQuantity,
    removeFromCart
  } = useCart();

  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [transactionId, setTransactionId] = useState('');

  const handleChange = (e) => {
    setForm(f => ({
      ...f,
      [e.target.name]: e.target.value
    }));

    setErrors(err => ({
      ...err,
      [e.target.name]: undefined
    }));
  };

  const orderOnWhatsApp = () => {
    const formErrors = validateForm(form);

    if (Object.keys(formErrors).length) {
      setErrors(formErrors);
      return;
    }

    const message = `
Hello NUTRICO! I want to place an order.

Customer Details:
Name: ${form.name}
Mobile: ${form.phone}
Email: ${form.email}

Delivery Address:
${form.address}, ${form.city}, ${form.state} - ${form.pincode}

Order Details:
${cartItems.map(item =>
      `${item.name} (${pkgLabel(item.packagingId)}) x ${item.quantity} = ₹${item.price * item.quantity}`
    ).join('\n')}

Total Amount: ₹${subtotal}

UPI ID: ${UPI_ID}
UPI Transaction ID: ${transactionId || 'Will share after payment'}

Please confirm my order. Thank you!
`;

    const whatsappURL =
      `https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, '_blank');
  };

  if (cartItems.length === 0) {
    return (
      <main className="checkout-page">
        <div className="container">
          <div className="checkout-empty">
            <ShoppingBag size={48} className="empty-icon" />
            <h2>Your cart is empty</h2>
            <p>Add some NUTRICO products before checking out.</p>

            <Link
              to="/shop"
              className="btn-primary"
              style={{ marginTop: 16 }}
            >
              Browse Products
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="container">

        <button
          className="back-link"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={16} /> Back
        </button>

        <h1 className="checkout-title">Checkout</h1>

        <div className="checkout-layout">

          {/* Delivery Details */}
          <div className="checkout-form-col">
            <h2 className="co-section-title">
              Delivery Details
            </h2>

            <div className="co-form">

              <div className="co-row">

                <div className="co-field">
                  <label htmlFor="co-name">Full Name *</label>

                  <input
                    id="co-name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={errors.name ? 'error' : ''}
                  />

                  {errors.name && (
                    <p className="field-error">
                      <AlertCircle size={12} /> {errors.name}
                    </p>
                  )}
                </div>

                <div className="co-field">
                  <label htmlFor="co-phone">
                    Mobile Number *
                  </label>

                  <div className="phone-input">
                    <span className="phone-prefix">+91</span>

                    <input
                      id="co-phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="9876543210"
                      maxLength={10}
                      className={errors.phone ? 'error' : ''}
                    />
                  </div>

                  {errors.phone && (
                    <p className="field-error">
                      <AlertCircle size={12} /> {errors.phone}
                    </p>
                  )}
                </div>

              </div>

              <div className="co-field">
                <label htmlFor="co-email">
                  Email Address *
                </label>

                <input
                  id="co-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={errors.email ? 'error' : ''}
                />

                {errors.email && (
                  <p className="field-error">
                    <AlertCircle size={12} /> {errors.email}
                  </p>
                )}
              </div>

              <div className="co-field">
                <label htmlFor="co-address">
                  Delivery Address *
                </label>

                <textarea
                  id="co-address"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  rows={3}
                  placeholder="House/Flat, Street, Landmark"
                  className={errors.address ? 'error' : ''}
                />

                {errors.address && (
                  <p className="field-error">
                    <AlertCircle size={12} /> {errors.address}
                  </p>
                )}
              </div>

              <div className="co-row co-row-3">

                <div className="co-field">
                  <label htmlFor="co-city">City *</label>

                  <input
                    id="co-city"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="City"
                    className={errors.city ? 'error' : ''}
                  />

                  {errors.city && (
                    <p className="field-error">
                      <AlertCircle size={12} /> {errors.city}
                    </p>
                  )}
                </div>

                <div className="co-field">
                  <label htmlFor="co-state">State *</label>

                  <input
                    id="co-state"
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    placeholder="State"
                    className={errors.state ? 'error' : ''}
                  />

                  {errors.state && (
                    <p className="field-error">
                      <AlertCircle size={12} /> {errors.state}
                    </p>
                  )}
                </div>

                <div className="co-field">
                  <label htmlFor="co-pincode">Pincode *</label>

                  <input
                    id="co-pincode"
                    name="pincode"
                    value={form.pincode}
                    onChange={handleChange}
                    placeholder="6-digit pincode"
                    maxLength={6}
                    className={errors.pincode ? 'error' : ''}
                  />

                  {errors.pincode && (
                    <p className="field-error">
                      <AlertCircle size={12} /> {errors.pincode}
                    </p>
                  )}
                </div>

              </div>
            </div>
          </div>

          {/* Order Summary and Payment */}
          <div className="checkout-summary-col">
            <div className="summary-card">

              <h2 className="co-section-title">
                Order Summary
              </h2>

              <div className="summary-items">

                {cartItems.map(item => (
                  <div key={item.key} className="summary-item">

                    <div className="summary-item-top">
                      <span className="si-emoji">
                        {item.emoji}
                      </span>

                      <div className="si-info">
                        <p className="si-name">{item.name}</p>
                        <p className="si-pkg">
                          {pkgLabel(item.packagingId)}
                        </p>
                      </div>

                      <button
                        className="si-remove"
                        onClick={() => removeFromCart(item.key)}
                        aria-label="Remove"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>

                    <div className="summary-item-bottom">

                      <div className="si-qty">
                        <button
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                        >
                          <Minus size={12} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <p className="si-total">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </p>

                    </div>
                  </div>
                ))}

              </div>

              {/* Price Details */}
              <div className="summary-totals">

                <div className="st-row">
                  <span>
                    Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})
                  </span>

                  <span>
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="st-row">
                  <span>Shipping</span>
                  <span className="st-tbd">
                    Calculated after confirmation
                  </span>
                </div>

                <div className="st-row st-total">
                  <span>Total</span>
                  <span>
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>

              </div>

              {/* Google Pay QR Payment */}
              <div className="upi-payment-box">

                <h3>Pay with Google Pay</h3>

                <p>
                  Scan this QR code using any UPI payment app.
                </p>

                <img
                  src={googlePayQr}
                  alt="Google Pay QR Code"
                  style={{
                    width: '100%',
                    maxWidth: '280px',
                    display: 'block',
                    margin: '20px auto',
                    borderRadius: '12px'
                  }}
                />

                <p>
                  <strong>Recipient:</strong> Dimple Sharma
                </p>

                <p>
                  <strong>UPI ID:</strong> {UPI_ID}
                </p>

                <p>
                  <strong>Amount to Pay:</strong>{' '}
                  ₹{subtotal.toLocaleString('en-IN')}
                </p>

                <p>
                  <strong>Contact:</strong> {CONTACT_NUMBER}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(UPI_ID);
                    alert('UPI ID copied!');
                  }}
                >
                  Copy UPI ID
                </button>

              </div>

              {/* Transaction ID */}
              <div className="co-field" style={{ marginTop: '20px' }}>
                <label htmlFor="transactionId">
                  UPI Transaction ID (after payment)
                </label>

                <input
                  id="transactionId"
                  type="text"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="Enter your UPI transaction ID"
                />
              </div>

              {/* WhatsApp Order */}
              <button
                type="button"
                className="pay-btn"
                style={{
                  backgroundColor: '#25D366',
                  marginTop: '16px'
                }}
                onClick={orderOnWhatsApp}
              >
                Order via WhatsApp
              </button>

              <p className="checkout-disclaimer">
                After completing your payment, submit your order
                through WhatsApp. Our team will confirm your order.
              </p>

            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
