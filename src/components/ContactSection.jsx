import { useEffect, useState } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  PackageCheck,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE, RevealSection, SectionHeader } from './MotionPrimitives';
import { CONTACT_HIGHLIGHTS, FURNITURE_CATEGORIES } from '../data/furnitureData';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  category: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
  }
  if (!values.category) {
    errors.category = 'Please select a furniture category.';
  }
  if (!values.message.trim() || values.message.trim().length < 12) {
    errors.message = 'Please share brief project details (at least 12 characters).';
  }
  return errors;
}

export function ContactSection({ preselectedInquiry }) {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (!preselectedInquiry) return;
    setSubmittedData(null);
    setSubmitError('');
    setFormData((prev) => ({
      ...prev,
      category: preselectedInquiry.category || prev.category,
      message: preselectedInquiry.productName
        ? `I would like to enquire about the ${preselectedInquiry.productName} (${preselectedInquiry.category}${preselectedInquiry.price ? ` — ${preselectedInquiry.price}` : ''}). Please share finish options, bespoke sizing availability, and lead times.`
        : prev.message,
    }));
    setErrors((prev) => ({
      ...prev,
      category: undefined,
      message: preselectedInquiry.productName ? undefined : prev.message,
    }));
  }, [preselectedInquiry]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitError) setSubmitError('');
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          productName: preselectedInquiry?.productName || '',
          productPrice: preselectedInquiry?.price || '',
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || 'Could not send enquiry right now. Please try again.');
      }

      setSubmittedData({ ...formData });
      setErrors({});
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit enquiry right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setSubmitError('');
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 lg:py-32 bg-[#E8DFD1]/70 border-t border-[#30271F]/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Enquiry Channels & Demonstration Studio Info */}
          <div className="lg:col-span-5 min-w-0 space-y-10">
            <SectionHeader
              eyebrow="Consultations & Inquiries"
              title="Begin Your Space Conversation"
              description="Whether commissioning a single signature table or outfitting a complete residential or commercial interior, our atelier specialists prepare tailored material boards and architectural specifications."
            />

            <RevealSection delay={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="bg-[#F5F1E9] border border-[#30271F]/10 p-6">
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-sm bg-[#E8DFD1] text-[#353B25] flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#30271F]">
                      {CONTACT_HIGHLIGHTS.custom.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#30271F]/75">
                      {CONTACT_HIGHLIGHTS.custom.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#F5F1E9] border border-[#30271F]/10 p-6">
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-sm bg-[#E8DFD1] text-[#353B25] flex items-center justify-center shrink-0">
                    <PackageCheck className="w-5 h-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#30271F]">
                      {CONTACT_HIGHLIGHTS.bulk.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#30271F]/75">
                      {CONTACT_HIGHLIGHTS.bulk.description}
                    </p>
                  </div>
                </div>
              </div>
            </RevealSection>

            <RevealSection
              delay={0.16}
              className="pt-6 border-t border-[#30271F]/12 space-y-5 text-sm"
            >
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#76563E] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#76563E] font-medium">
                    Showroom Location
                  </p>
                  <p className="text-[#30271F] mt-0.5">
                    {CONTACT_HIGHLIGHTS.showroom.label}
                  </p>
                  <p className="text-[#30271F]/70 text-xs mt-0.5">
                    {CONTACT_HIGHLIGHTS.showroom.note}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#76563E] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#76563E] font-medium">
                    Contact Details
                  </p>
                  <p className="text-[#30271F] mt-0.5">
                    {CONTACT_HIGHLIGHTS.contact.emailLabel}
                  </p>
                  <div className="flex items-center gap-2 text-[#30271F]/75 text-xs mt-1">
                    <Phone className="w-3.5 h-3.5 text-[#76563E]" />
                    <span>{CONTACT_HIGHLIGHTS.contact.phoneLabel}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#30271F]/70 text-xs mt-1">
                    <Clock className="w-3.5 h-3.5 text-[#76563E]" />
                    <span>{CONTACT_HIGHLIGHTS.contact.hoursLabel}</span>
                  </div>
                </div>
              </div>
            </RevealSection>
          </div>

          {/* Right Column: Interactive Validated Enquiry Form */}
          <RevealSection delay={0.12} className="lg:col-span-7 min-w-0">
            <div className="bg-[#FFFFFF] border border-[#30271F]/10 p-7 sm:p-10 lg:p-12 shadow-[0_24px_60px_-32px_rgba(48,39,31,0.18)]">
              <AnimatePresence mode="wait">
                {submittedData ? (
                  <motion.div
                    key="success"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: LUXURY_EASE }}
                    role="status"
                    aria-live="polite"
                    className="py-10 text-center space-y-6"
                  >
                    <div className="w-14 h-14 mx-auto rounded-full bg-[#353B25]/10 text-[#353B25] flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7" strokeWidth={1.6} />
                    </div>
                    <div className="space-y-2 max-w-md mx-auto">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-[#76563E] font-medium">
                        Enquiry Received
                      </p>
                      <h3 className="font-serif text-3xl font-medium text-[#30271F]">
                        Thank you, {submittedData.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#30271F]/75">
                        Your enquiry for{' '}
                        <span className="font-medium text-[#30271F]">
                          {submittedData.category}
                        </span>{' '}
                        has been received and sent to our atelier desk. A confirmation summary is displayed below.
                      </p>
                    </div>

                    <div className="max-w-md mx-auto bg-[#F5F1E9] border border-[#30271F]/10 p-5 text-left text-xs space-y-2 text-[#30271F]/80">
                      <div className="flex justify-between gap-4">
                        <span className="text-[#76563E] uppercase tracking-wider">Email</span>
                        <span className="font-medium text-[#30271F]">{submittedData.email}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#76563E] uppercase tracking-wider">Phone</span>
                        <span className="font-medium text-[#30271F]">{submittedData.phone}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#76563E] uppercase tracking-wider">Category</span>
                        <span className="font-medium text-[#30271F]">{submittedData.category}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-[0.18em] font-medium border border-[#30271F]/25 text-[#30271F] hover:border-[#353B25] hover:bg-[#F5F1E9] transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    <div className="border-b border-[#30271F]/10 pb-5">
                      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#30271F]">
                        Project &amp; Product Enquiry
                      </h3>
                      <p className="text-xs text-[#76563E] mt-1 tracking-wide">
                        Share your project specifications to receive personalized confirmation and studio guidance.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="customer-name"
                          className="block text-xs uppercase tracking-[0.16em] text-[#30271F]/80 font-medium mb-2"
                        >
                          Customer Name <span className="text-[#76563E]">*</span>
                        </label>
                        <input
                          id="customer-name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Elena Vance"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'error-name' : undefined}
                          className={`w-full bg-[#F5F1E9]/60 border px-4 py-3 text-sm text-[#30271F] placeholder:text-[#30271F]/40 focus:bg-white transition-colors ${
                            errors.name
                              ? 'border-red-700/70'
                              : 'border-[#30271F]/15 focus:border-[#353B25]'
                          }`}
                        />
                        {errors.name && (
                          <p id="error-name" className="mt-1.5 text-xs text-red-800">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="customer-email"
                          className="block text-xs uppercase tracking-[0.16em] text-[#30271F]/80 font-medium mb-2"
                        >
                          Email Address <span className="text-[#76563E]">*</span>
                        </label>
                        <input
                          id="customer-email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@example.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'error-email' : undefined}
                          className={`w-full bg-[#F5F1E9]/60 border px-4 py-3 text-sm text-[#30271F] placeholder:text-[#30271F]/40 focus:bg-white transition-colors ${
                            errors.email
                              ? 'border-red-700/70'
                              : 'border-[#30271F]/15 focus:border-[#353B25]'
                          }`}
                        />
                        {errors.email && (
                          <p id="error-email" className="mt-1.5 text-xs text-red-800">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="customer-phone"
                          className="block text-xs uppercase tracking-[0.16em] text-[#30271F]/80 font-medium mb-2"
                        >
                          Phone Number <span className="text-[#76563E]">*</span>
                        </label>
                        <input
                          id="customer-phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'error-phone' : undefined}
                          className={`w-full bg-[#F5F1E9]/60 border px-4 py-3 text-sm text-[#30271F] placeholder:text-[#30271F]/40 focus:bg-white transition-colors ${
                            errors.phone
                              ? 'border-red-700/70'
                              : 'border-[#30271F]/15 focus:border-[#353B25]'
                          }`}
                        />
                        {errors.phone ? (
                          <p id="error-phone" className="mt-1.5 text-xs text-red-800">
                            {errors.phone}
                          </p>
                        ) : (
                          <p className="mt-1.5 text-[11px] text-[#30271F]/55">
                            Include country code (e.g. +91 or +1) for SMS / WhatsApp confirmation.
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="furniture-category"
                          className="block text-xs uppercase tracking-[0.16em] text-[#30271F]/80 font-medium mb-2"
                        >
                          Furniture Category <span className="text-[#76563E]">*</span>
                        </label>
                        <select
                          id="furniture-category"
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.category)}
                          aria-describedby={errors.category ? 'error-category' : undefined}
                          className={`w-full bg-[#F5F1E9]/60 border px-4 py-3 text-sm text-[#30271F] focus:bg-white transition-colors cursor-pointer ${
                            errors.category
                              ? 'border-red-700/70'
                              : 'border-[#30271F]/15 focus:border-[#353B25]'
                          }`}
                        >
                          <option value="">Select a category</option>
                          {FURNITURE_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                          <option value="Bulk / Commercial Orders">Bulk / Commercial Orders</option>
                        </select>
                        {errors.category && (
                          <p id="error-category" className="mt-1.5 text-xs text-red-800">
                            {errors.category}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-message"
                        className="block text-xs uppercase tracking-[0.16em] text-[#30271F]/80 font-medium mb-2"
                      >
                        Enquiry Message <span className="text-[#76563E]">*</span>
                      </label>
                      <textarea
                        id="enquiry-message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share room dimensions, preferred wood finishes, quantities, or custom specifications..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'error-message' : undefined}
                        className={`w-full bg-[#F5F1E9]/60 border px-4 py-3 text-sm text-[#30271F] placeholder:text-[#30271F]/40 focus:bg-white transition-colors resize-y ${
                          errors.message
                            ? 'border-red-700/70'
                            : 'border-[#30271F]/15 focus:border-[#353B25]'
                        }`}
                      />
                      {errors.message && (
                        <p id="error-message" className="mt-1.5 text-xs text-red-800">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 border border-red-800/30 bg-red-50/70 px-4 py-3 text-xs text-red-900"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <p className="text-xs text-[#30271F]/60">
                        All bespoke and bulk enquiries receive tailored specifications.
                      </p>
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={prefersReducedMotion || isSubmitting ? undefined : { y: -1 }}
                        whileTap={prefersReducedMotion || isSubmitting ? undefined : { scale: 0.99 }}
                        className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#353B25] hover:bg-[#272C1B] disabled:opacity-70 disabled:cursor-not-allowed text-white text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer shrink-0"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Enquiry</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
