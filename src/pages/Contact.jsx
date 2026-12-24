import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Instagram, Facebook, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs uppercase tracking-[0.25em] text-[#C5A46D] font-semibold mb-2">
          Concierge
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#40312D] mb-3">
          Get in Touch
        </h1>
        <p className="text-sm text-[#40312D]/75">
          Book a private bridal styling session, inquire about custom sizing, or reach out to our boutique concierge.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Info */}
        <div className="lg:col-span-5 space-y-6 bg-[#E8DCCB]/30 border border-[#E8DCCB] rounded-2xl p-8">
          <h2 className="font-serif text-2xl text-[#40312D]">Boutique Flagship</h2>

          <div className="space-y-4 text-sm text-[#40312D]/85">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#40312D]">Address</p>
                <p>42 Rosewater Lane, Bandra West, Mumbai 400050</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#40312D]">Phone</p>
                <p>+91 98200 12345</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#40312D]">Email</p>
                <p>concierge@zariaboutique.com</p>
              </div>
            </div>
          </div>

          <a
            href="https://wa.me/919820012345"
            target="_blank"
            rel="noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#40312D] text-[#FFF9F3] py-3.5 px-6 rounded-full text-xs uppercase tracking-[0.18em] hover:bg-[#C5A46D] hover:text-[#40312D] transition-colors"
          >
            <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
          </a>

          <div className="pt-4 border-t border-[#E8DCCB] flex items-center gap-4">
            <span className="text-xs uppercase tracking-wider text-[#40312D]/60">
              Follow:
            </span>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-[#40312D] hover:text-[#C5A46D]">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-[#40312D] hover:text-[#C5A46D]">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7 bg-[#FFF9F3] border border-[#E8DCCB] rounded-2xl p-8">
          {submitted ? (
            <div className="py-14 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#C5A46D] mx-auto" />
              <h3 className="font-serif text-2xl text-[#40312D]">Message Received</h3>
              <p className="text-sm text-[#40312D]/75 max-w-md mx-auto">
                Thank you for contacting ZARIA BOUTIQUE. Our styling concierge will respond within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 text-xs uppercase tracking-widest text-[#C5A46D] hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#40312D]/70 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FFF9F3] border border-[#E8DCCB] text-sm focus:outline-none focus:border-[#C5A46D]"
                    placeholder="Your name"
                  />
                  {errors.name && <p className="text-xs text-[#C28A8A] mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#40312D]/70 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FFF9F3] border border-[#E8DCCB] text-sm focus:outline-none focus:border-[#C5A46D]"
                    placeholder="you@example.com"
                  />
                  {errors.email && <p className="text-xs text-[#C28A8A] mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#40312D]/70 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#FFF9F3] border border-[#E8DCCB] text-sm focus:outline-none focus:border-[#C5A46D]"
                  placeholder="Custom sizing, bridal styling, order inquiry..."
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#40312D]/70 mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#FFF9F3] border border-[#E8DCCB] text-sm focus:outline-none focus:border-[#C5A46D]"
                  placeholder="How may we assist you?"
                />
                {errors.message && <p className="text-xs text-[#C28A8A] mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="bg-[#40312D] text-[#FFF9F3] px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#C5A46D] hover:text-[#40312D] transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
