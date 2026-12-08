import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  Search,
  ChevronDown,
  MessageCircle,
} from 'lucide-react';
import {
  BRAND_INFO,
  FAQS,
  MELBOURNE_SUBURBS,
  SYDNEY_SUBURBS,
} from '../data/content';
import { FadeIn, PageTransition } from '../components/MotionPrimitives';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [suburbQuery, setSuburbQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    enquiryType: 'Wholesale / Supermarket Quote',
    message: '',
  });

  const q = suburbQuery.trim().toLowerCase();
  const matchedMel = MELBOURNE_SUBURBS.filter((s) => s.toLowerCase().includes(q));
  const matchedSyd = SYDNEY_SUBURBS.filter((s) => s.toLowerCase().includes(q));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageTransition>
      {/* Banner */}
      <section className="bg-[#018340] text-[#F2FAF5] py-14 border-b-4 border-[#CFEAD9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B8F2D2]">
            Bayswater Mill · Wholesale & Home Delivery
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold mt-2">
            Contact & Wholesale Enquiries
          </h1>
          <p className="text-sm text-[#F2FAF5]/80 mt-3 max-w-xl">
            Reach out for home delivery questions, supermarket stocking, bulk catering orders, or international export partnerships.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-16 bg-[#F8FBF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Info Cards */}
          <FadeIn className="lg:col-span-5 space-y-5">
            <div className="p-7 rounded-3xl bg-white border border-[#CFEAD9]/35 space-y-5">
              <h2 className="font-serif text-2xl font-bold text-[#111C16]">
                Direct Contact
              </h2>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#018340]/10 text-[#018340]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-[#4A5D52]">
                    Milling Facility & Office
                  </p>
                  <p className="text-sm font-semibold text-[#111C16] mt-0.5">
                    {BRAND_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#018340]/10 text-[#018340]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-[#4A5D52]">
                    Phone & WhatsApp
                  </p>
                  <p className="text-sm font-semibold text-[#111C16] mt-0.5">
                    {BRAND_INFO.phonePrimary} · {BRAND_INFO.phoneSecondary}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#018340]/10 text-[#018340]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-[#4A5D52]">
                    Email
                  </p>
                  <p className="text-sm font-semibold text-[#111C16] mt-0.5">
                    {BRAND_INFO.email}
                  </p>
                </div>
              </div>

              <a
                href={`https://api.whatsapp.com/send?phone=${BRAND_INFO.whatsappNumber}&text=Hi%20Aus%20Pure%20Foods!`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-5 rounded-full bg-[#018340] hover:bg-[#006B34] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </FadeIn>

          {/* Right Quote Form */}
          <FadeIn delay={0.1} className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-white border border-[#CFEAD9]/35 shadow-xs">
              <h2 className="font-serif text-2xl font-bold text-[#111C16]">
                Get a Wholesale or Delivery Quote
              </h2>
              <p className="text-sm text-[#4A5D52] mt-1">
                Tell us what you need and our Bayswater team will respond promptly.
              </p>

              {submitted ? (
                <div className="mt-8 p-8 rounded-2xl bg-[#E7F5EC] border border-[#018340]/30 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#018340] mx-auto" />
                  <h3 className="font-serif text-xl font-bold text-[#111C16]">
                    Thank You, {formData.name || 'Friend'}!
                  </h3>
                  <p className="text-sm text-[#4A5D52]">
                    Your enquiry has been recorded for our demo preview. For immediate service, reach us on{' '}
                    <strong>{BRAND_INFO.phonePrimary}</strong>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-5 py-2 rounded-full bg-[#018340] text-white text-xs font-bold cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#4A5D52] mb-1.5">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="e.g. Aarav Patel"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FBF9] border border-[#CFEAD9]/40 text-sm focus:outline-none focus:border-[#018340]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#4A5D52] mb-1.5">
                        Phone Number
                      </label>
                      <input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+61 4XX XXX XXX"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FBF9] border border-[#CFEAD9]/40 text-sm focus:outline-none focus:border-[#018340]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#4A5D52] mb-1.5">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="you@example.com.au"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FBF9] border border-[#CFEAD9]/40 text-sm focus:outline-none focus:border-[#018340]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#4A5D52] mb-1.5">
                        Enquiry Type
                      </label>
                      <select
                        value={formData.enquiryType}
                        onChange={(e) =>
                          setFormData({ ...formData, enquiryType: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FBF9] border border-[#CFEAD9]/40 text-sm focus:outline-none focus:border-[#018340]"
                      >
                        <option>Wholesale / Supermarket Quote</option>
                        <option>Home Delivery Order</option>
                        <option>Restaurant / Catering Supply</option>
                        <option>International Export</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-[#4A5D52] mb-1.5">
                      Message & Products of Interest
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell us your suburb, quantities, or products..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F8FBF9] border border-[#CFEAD9]/40 text-sm focus:outline-none focus:border-[#018340]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#018340] hover:bg-[#006B34] text-white font-semibold text-sm shadow-md transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Suburb Delivery Checker */}
      <section id="suburbs" className="py-16 bg-[#E7F5EC] border-y border-[#CFEAD9]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#018340]">
                Local Delivery Network
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#111C16] mt-1">
                Suburbs We Proudly Serve
              </h2>
            </div>
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#4A5D52] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={suburbQuery}
                onChange={(e) => setSuburbQuery(e.target.value)}
                placeholder="Search suburb or postcode..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#CFEAD9]/50 text-sm focus:outline-none focus:border-[#018340]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-3xl bg-white border border-[#CFEAD9]/30">
              <h3 className="font-serif text-lg font-bold text-[#018340] mb-3">
                Melbourne & Victoria ({matchedMel.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {matchedMel.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 rounded-full bg-[#F8FBF9] border border-[#CFEAD9]/35 text-xs font-medium text-[#111C16]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-[#CFEAD9]/30">
              <h3 className="font-serif text-lg font-bold text-[#018340] mb-3">
                Sydney & NSW ({matchedSyd.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {matchedSyd.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 rounded-full bg-[#F8FBF9] border border-[#CFEAD9]/35 text-xs font-medium text-[#111C16]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-[#F8FBF9]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif text-3xl font-bold text-[#111C16] text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-white border border-[#CFEAD9]/30 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-serif font-semibold text-[#111C16] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#018340] transition-transform shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#4A5D52] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
