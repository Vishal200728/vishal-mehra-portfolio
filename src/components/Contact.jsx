import React, { useState } from 'react';
import { ArrowUpRight, Clock, Mail, MessageCircle, Phone, Send } from 'lucide-react';

export default function Contact({ onCopy, onToast }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formError, setFormError] = useState('');

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.message.trim()) {
      setFormError('Please enter your name and project details.');
      return;
    }
    setFormError('');
    const lines = [
      `Hi Vishal, my name is ${formState.name.trim()}.`,
      formState.email.trim() ? `Email: ${formState.email.trim()}` : '',
      formState.subject.trim() ? `Subject: ${formState.subject.trim()}` : '',
      `Message: ${formState.message.trim()}`,
    ].filter(Boolean);
    const url = `https://wa.me/918219376871?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    if (onToast) onToast('Opening WhatsApp with your message...');
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t border-[#C7E6F5] py-14">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#008F85]">Contact</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0A1F44] sm:text-3xl">
          Let's Build Something Extraordinary
        </h2>
        <p className="mt-2 text-sm text-[#334E68] sm:text-base">
          Have a project or role in mind? Send a message directly via WhatsApp or copy my contact
          details below.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleWhatsAppSubmit}
          className="rounded-xl border border-[#C7E6F5] bg-white p-6 shadow-sm lg:col-span-7"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold text-[#0A1F44]">
                Your Name *
              </label>
              <input
                id="contact-name"
                type="text"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="Your Name"
                className="mt-1.5 w-full rounded-lg border border-[#C7E6F5] bg-[#F4FAFF] px-3.5 py-2.5 text-sm text-[#0A1F44] placeholder:text-[#334E68]/50 focus:border-[#1579E6] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-[#0A1F44]">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="your.email@example.com"
                className="mt-1.5 w-full rounded-lg border border-[#C7E6F5] bg-[#F4FAFF] px-3.5 py-2.5 text-sm text-[#0A1F44] placeholder:text-[#334E68]/50 focus:border-[#1579E6] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#0A1F44]">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={formState.subject}
              onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
              placeholder="Subject"
              className="mt-1.5 w-full rounded-lg border border-[#C7E6F5] bg-[#F4FAFF] px-3.5 py-2.5 text-sm text-[#0A1F44] placeholder:text-[#334E68]/50 focus:border-[#1579E6] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between">
              <label htmlFor="contact-message" className="block text-xs font-semibold text-[#0A1F44]">
                Message *
              </label>
              <span className="text-xs text-[#334E68]">{formState.message.length} / 500</span>
            </div>
            <textarea
              id="contact-message"
              rows={4}
              maxLength={500}
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              placeholder="Tell me about your project..."
              className="mt-1.5 w-full resize-none rounded-lg border border-[#C7E6F5] bg-[#F4FAFF] px-3.5 py-2.5 text-sm text-[#0A1F44] placeholder:text-[#334E68]/50 focus:border-[#1579E6] focus:bg-white focus:outline-none"
            />
          </div>

          {formError && <p className="mt-3 text-xs font-medium text-red-600">{formError}</p>}

          <button
            type="submit"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#1579E6] to-[#00B3A6] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 sm:w-auto"
          >
            <Send className="h-4 w-4" />
            Send via WhatsApp
          </button>
        </form>

        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-[#C7E6F5] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E6F9F7] text-[#00B3A6]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#334E68]">Email</p>
                  <p className="text-sm font-bold text-[#0A1F44]">godedit178@gmail.com</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onCopy('godedit178@gmail.com', 'Email')}
                className="rounded-lg border border-[#C7E6F5] px-3 py-1.5 text-xs font-semibold text-[#0D3E7C] hover:bg-[#EAF6FF]"
              >
                Copy
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-[#C7E6F5] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E6F9F7] text-[#00B3A6]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#334E68]">Phone / WhatsApp</p>
                  <p className="text-sm font-bold text-[#0A1F44]">+91 8219376871</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onCopy('+91 8219376871', 'Phone')}
                className="rounded-lg border border-[#C7E6F5] px-3 py-1.5 text-xs font-semibold text-[#0D3E7C] hover:bg-[#EAF6FF]"
              >
                Copy
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-[#C7E6F5] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF6FF] text-[#1579E6]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#334E68]">Working Hours</p>
                  <p className="text-sm font-bold text-[#0A1F44]">Mon–Fri: 9:00 AM – 6:00 PM IST</p>
                  <p className="text-xs text-[#334E68]">Weekend available on request</p>
                </div>
              </div>
            </div>
          </div>

          <a
            href="https://wa.me/918219376871"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl bg-gradient-to-r from-[#0A1F44] to-[#0D3E7C] p-5 text-white transition-opacity hover:opacity-95"
          >
            <div className="flex items-center gap-3">
              <MessageCircle className="h-5 w-5 text-[#34DCC7]" />
              <div>
                <p className="text-sm font-bold">Open WhatsApp Chat</p>
                <p className="text-xs text-[#C7E6F5]">Direct chat during IST working hours</p>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-[#34DCC7]" />
          </a>
        </div>
      </div>
    </section>
  );
}