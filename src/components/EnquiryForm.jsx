import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, AlertCircle, Info, ExternalLink } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/categories';
import { buildEnquiryFormWhatsAppUrl } from '../utils/whatsapp';

const INITIAL_FORM = {
  customerName: '',
  mobileNumber: '',
  productName: '',
  category: PRODUCT_CATEGORIES[0].name,
  additionalMessage: '',
};

/**
 * Section 12: Customer Enquiry Section
 * Validates enquiry fields and opens a properly URL-encoded WhatsApp conversation.
 * Strictly avoids fake form submissions, false success messages, prescription uploads,
 * or requesting sensitive medical information.
 */
export function EnquiryForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.customerName.trim() || form.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your name.';
    }

    const digitsOnly = form.mobileNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }

    if (!form.productName.trim()) {
      nextErrors.productName = 'Please enter the product or category you are enquiring about.';
    }

    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedWhatsAppUrl('');
      return;
    }

    const url = buildEnquiryFormWhatsAppUrl(form);
    setPreparedWhatsAppUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="section-padding bg-primary-dark text-white relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-0 right-0 w-96 h-96 rounded-full bg-primary-emerald/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="section-container relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Guidance */}
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-200 bg-white/10 px-3.5 py-1.5 rounded-full">
              Customer Enquiry
            </span>
            <h2
              id="enquiry-heading"
              className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight"
            >
              Need Help Finding a Product?
            </h2>
            <p className="text-emerald-100/90 text-base sm:text-lg leading-relaxed">
              Contact Veeranjaneya Medical &amp; Fancy to enquire about medicines, medical
              equipment, baby care products, skincare essentials or first aid supplies.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/[0.07] border border-white/10 text-sm text-emerald-100">
                <Info className="w-5 h-5 text-primary-emerald shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  Submitting this form opens a pre-filled WhatsApp message directly with our store.{' '}
                  <strong className="text-white font-semibold">
                    Enquiries do not constitute online orders
                  </strong>{' '}
                  and are not stored on this website.
                </p>
              </div>
              <p className="text-xs text-emerald-200/80 leading-relaxed">
                Note: Please avoid sharing sensitive personal medical records or confidential health
                information in this enquiry form.
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white text-ink rounded-3xl p-6 sm:p-8 shadow-elevated space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="customerName"
                    className="block text-sm font-semibold text-ink mb-1.5"
                  >
                    Customer Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="customerName"
                    name="customerName"
                    type="text"
                    required
                    value={form.customerName}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    aria-invalid={Boolean(errors.customerName)}
                    aria-describedby={errors.customerName ? 'customerName-error' : undefined}
                    className="w-full px-4 py-3 rounded-xl border border-borderc bg-surface-off text-sm text-ink focus:bg-white focus:border-primary focus:outline-none transition-colors"
                  />
                  {errors.customerName && (
                    <p
                      id="customerName-error"
                      className="mt-1.5 text-xs text-red-600 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.customerName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="mobileNumber"
                    className="block text-sm font-semibold text-ink mb-1.5"
                  >
                    Mobile Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="mobileNumber"
                    name="mobileNumber"
                    type="tel"
                    required
                    value={form.mobileNumber}
                    onChange={handleChange}
                    placeholder="e.g. 9848118105"
                    aria-invalid={Boolean(errors.mobileNumber)}
                    aria-describedby={errors.mobileNumber ? 'mobileNumber-error' : undefined}
                    className="w-full px-4 py-3 rounded-xl border border-borderc bg-surface-off text-sm text-ink focus:bg-white focus:border-primary focus:outline-none transition-colors"
                  />
                  {errors.mobileNumber && (
                    <p
                      id="mobileNumber-error"
                      className="mt-1.5 text-xs text-red-600 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.mobileNumber}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="productName"
                    className="block text-sm font-semibold text-ink mb-1.5"
                  >
                    Product Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="productName"
                    name="productName"
                    type="text"
                    required
                    value={form.productName}
                    onChange={handleChange}
                    placeholder="e.g. Digital Blood Pressure Monitor"
                    aria-invalid={Boolean(errors.productName)}
                    aria-describedby={errors.productName ? 'productName-error' : undefined}
                    className="w-full px-4 py-3 rounded-xl border border-borderc bg-surface-off text-sm text-ink focus:bg-white focus:border-primary focus:outline-none transition-colors"
                  />
                  {errors.productName && (
                    <p
                      id="productName-error"
                      className="mt-1.5 text-xs text-red-600 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.productName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="category"
                    className="block text-sm font-semibold text-ink mb-1.5"
                  >
                    Product Category
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-borderc bg-surface-off text-sm text-ink focus:bg-white focus:border-primary focus:outline-none transition-colors"
                  >
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                    <option value="Other / General Store Enquiry">
                      Other / General Store Enquiry
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="additionalMessage"
                  className="block text-sm font-semibold text-ink mb-1.5"
                >
                  Additional Message <span className="text-ink-secondary font-normal">(Optional)</span>
                </label>
                <textarea
                  id="additionalMessage"
                  name="additionalMessage"
                  rows={3}
                  value={form.additionalMessage}
                  onChange={handleChange}
                  placeholder="Share any general availability question (please do not enter sensitive medical information)..."
                  className="w-full px-4 py-3 rounded-xl border border-borderc bg-surface-off text-sm text-ink focus:bg-white focus:border-primary focus:outline-none transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold text-base shadow-card transition-colors"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Send Enquiry on WhatsApp</span>
              </button>

              {preparedWhatsAppUrl && (
                <p className="text-xs text-ink-secondary text-center">
                  WhatsApp window opened? If your browser blocked the popup,{' '}
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-primary underline"
                  >
                    <span>click here to open WhatsApp</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                  .
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
