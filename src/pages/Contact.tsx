import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONTACT_INFO, PRACTICE_AREAS } from '../content';
import { Letterhead } from '../components/Letterhead';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    contactInfo: '',
    subject: 'Constitutional Law',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required.';
    if (!formData.contactInfo.trim()) tempErrors.contactInfo = 'Contact info is required.';
    if (!formData.message.trim()) tempErrors.message = 'Message is required.';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
    }
  };

  const getTodayDate = () => {
    const date = new Date();
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-IN', options);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-paper text-charcoal pt-24 pb-16"
    >
      {/* Header Block */}
      <Letterhead title="Contact" eyebrow="GET IN TOUCH" />

      {/* Main Form and Info Layout */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 mt-12 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Details in Generous Type */}
          <div className="md:col-span-5 flex flex-col gap-8 text-left">
            <div className="flex flex-col gap-2">
              <span className="font-ui text-xs font-semibold tracking-[0.18em] text-brass uppercase">
                Advisory & Consultations
              </span>
              <p className="font-body text-base text-slate leading-relaxed">
                {CONTACT_INFO.availability}
              </p>
            </div>

            {/* Click to Call / WhatsApp */}
            <div className="flex flex-col gap-3">
              <span className="font-ui text-xs font-semibold tracking-[0.18em] text-brass uppercase">
                Communication Channels
              </span>
              
              {/* WhatsApp Link */}
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-2xl font-medium text-charcoal hover:text-brass transition-colors duration-200 block"
              >
                {CONTACT_INFO.phone}
              </a>
              
              <div className="flex gap-4">
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="font-ui text-xs font-semibold tracking-wider text-brass uppercase hover:underline"
                >
                  Direct Call
                </a>
                <span className="text-hairline">|</span>
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-ui text-xs font-semibold tracking-wider text-brass uppercase hover:underline"
                >
                  WhatsApp Msg
                </a>
                <span className="text-hairline">|</span>
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-ui text-xs font-semibold tracking-wider text-brass uppercase hover:underline"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Jurisdiction / Location */}
            <div className="flex flex-col gap-2 border-t border-hairline pt-6">
              <span className="font-ui text-xs font-semibold tracking-[0.18em] text-brass uppercase">
                Jurisdiction
              </span>
              <p className="font-body text-lg text-charcoal">
                {CONTACT_INFO.location}
              </p>
              <p className="font-body text-xs text-slate">
                Appearing regularly before the Supreme Court of India, Delhi High Court, Appellate Tribunals (PMLA), and trial courts.
              </p>
            </div>
          </div>

          {/* Right Column: elegant contact form */}
          <div className="md:col-span-7">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6 text-left border border-hairline p-8 bg-paper shadow-sm"
                  noValidate
                >
                  <h3 className="font-display text-xl font-semibold text-charcoal border-b border-hairline pb-3 uppercase tracking-wider">
                    Submit Enquiry
                  </h3>

                  {/* Name Input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="font-ui text-xs font-semibold text-slate uppercase tracking-wider">
                      Client / Representative Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="font-body text-base px-4 py-3 bg-paper border border-hairline focus:border-brass text-charcoal w-full transition-colors duration-200"
                      placeholder="e.g. Advocate Ashok Kumar"
                    />
                    {errors.name && <span className="font-ui text-[11px] text-red-600 mt-1">{errors.name}</span>}
                  </div>

                  {/* Phone/Email Input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contactInfo" className="font-ui text-xs font-semibold text-slate uppercase tracking-wider">
                      Phone Number / Email Address
                    </label>
                    <input
                      type="text"
                      id="contactInfo"
                      value={formData.contactInfo}
                      onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
                      className="font-body text-base px-4 py-3 bg-paper border border-hairline focus:border-brass text-charcoal w-full transition-colors duration-200"
                      placeholder="e.g. ashok@example.com or +91 99999 99999"
                    />
                    {errors.contactInfo && (
                      <span className="font-ui text-[11px] text-red-600 mt-1">{errors.contactInfo}</span>
                    )}
                  </div>

                  {/* Subject Dropdown */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="subject" className="font-ui text-xs font-semibold text-slate uppercase tracking-wider">
                      Nature of Matter
                    </label>
                    <select
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="font-ui text-xs font-semibold px-4 py-3 bg-paper border border-hairline focus:border-brass text-charcoal w-full transition-colors duration-200 cursor-pointer uppercase tracking-wider"
                    >
                      {PRACTICE_AREAS.map((area) => (
                        <option key={area.id} value={area.title}>
                          {area.title}
                        </option>
                      ))}
                      <option value="General Consultation">General Consultation</option>
                      <option value="Other Legal Matter">Other Legal Matter</option>
                    </select>
                  </div>

                  {/* Message Input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="font-ui text-xs font-semibold text-slate uppercase tracking-wider">
                      Matter Brief / Summary
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="font-body text-base px-4 py-3 bg-paper border border-hairline focus:border-brass text-charcoal w-full transition-colors duration-200 resize-y"
                      placeholder="Please provide a brief, factual description of your matter."
                    />
                    {errors.message && <span className="font-ui text-[11px] text-red-600 mt-1">{errors.message}</span>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full mt-2 py-3.5 bg-brass border border-brass text-ink font-ui text-xs font-semibold uppercase tracking-[0.18em] hover:bg-transparent hover:text-brass transition-all duration-300 text-center cursor-pointer"
                  >
                    File Submission
                  </button>
                </motion.form>
              ) : (
                /* Filed Acknowledgment State (Styled like a Court order confirmation receipt) */
                <motion.div
                  key="success-receipt"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="border-2 border-double border-brass p-8 bg-paper text-left flex flex-col gap-6 shadow-sm select-none"
                >
                  <div className="text-center border-b border-hairline pb-4 flex flex-col gap-1">
                    <h3 className="font-display text-sm font-semibold tracking-[0.2em] text-brass uppercase">
                      Office of Faraz Khan, Advocate
                    </h3>
                    <span className="font-ui text-[10px] text-slate tracking-widest uppercase">
                      Supreme Court of India, New Delhi
                    </span>
                  </div>

                  <div className="flex flex-col gap-4 text-sm font-body text-charcoal">
                    <div className="border-b border-hairline border-dashed pb-4 flex flex-col gap-2">
                      <h4 className="font-ui text-[11px] font-semibold text-brass uppercase tracking-wider">
                        ACKNOWLEDGEMENT OF RECORD
                      </h4>
                      <div className="grid grid-cols-3 gap-2">
                        <span className="font-ui text-xs text-slate">Client:</span>
                        <span className="col-span-2 font-display font-medium text-xs uppercase">{formData.name}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <span className="font-ui text-xs text-slate">Subject Matter:</span>
                        <span className="col-span-2 font-display font-medium text-xs uppercase">{formData.subject}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <span className="font-ui text-xs text-slate">Filed Date:</span>
                        <span className="col-span-2 font-mono text-xs text-slate">{getTodayDate()}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <span className="font-ui text-xs text-slate">Status:</span>
                        <span className="col-span-2 font-mono text-xs text-brass font-semibold uppercase">ACKNOWLEDGEMENT FILED</span>
                      </div>
                    </div>

                    <p className="font-body text-base text-slate leading-relaxed pt-2">
                      Your query has been received. Counsel will respond shortly.
                    </p>
                  </div>

                  <div className="border-t border-hairline pt-4 text-center mt-2">
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', contactInfo: '', subject: 'Constitutional Law', message: '' });
                      }}
                      className="font-ui text-xs font-semibold tracking-wider text-brass uppercase hover:underline cursor-pointer"
                    >
                      File Another Query
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* Repeating Letterhead Motif to Close the Site visually */}
      <div className="mt-8 select-none">
        <Letterhead title="EVERY MATTER DESERVES A FAIR HEARING" eyebrow="CONCLUDING RECORD" className="border-none opacity-50" />
      </div>
    </motion.div>
  );
};
