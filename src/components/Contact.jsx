import React, { useState } from 'react';
import { ArrowUpRight, Clock, Mail, MessageCircle, Phone, Send } from 'lucide-react';

export default function Contact({ onCopy }) {
  const [messageLength, setMessageLength] = useState(0);

  return (
    <section id="contact" className="scroll-mt-20 border-t border-[#C7E6F5] py-14">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#008F85]">Contact</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0A1F44] sm:text-3xl">
          Let's Build Something Extraordinary
        </h2>
        <p className="mt-2 text-sm text-[#334E68] sm:text-base">
          Have a project or role in mind? Send me a message directly to my inbox or reach out via
          WhatsApp.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <form
          action="https://formsubmit.co/godedit178@gmail.com"
          method="POST"
          className="rounded-xl border border-[#C7E6F5] bg-white p-6 shadow-sm lg:col-span-7"
        >
          <input type="hidden" name="_subject" value="New Portfolio Inquiry!" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          <input
            type="hidden"
            name="_next"
            value="https://vishal-mehra-portfolio.vercel.app/#contact"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold text-[#0A1F44]">
                Your Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                placeholder="Your Name"
                className="mt-1.5 w-full rounded-lg border border-[#C7E6F5] bg-[#F4FAFF] px-3.5 py-2.5 text-sm text-[#0A1F44] placeholder:text-[#334E68]/50 focus:border-[#1579E6] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-[#0A1F44]">
                Email Address *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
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
              name="subject"
              type="text"
              placeholder="Subject"
              className="mt-1.5 w-full rounded-lg border border-[#C7E6F5] bg-[#F4FAFF] px-3.5 py-2.5 text-sm text-[#0A1F44] placeholder:text-[#334E68]/50 focus:border-[#1579E6] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between">
              <label htmlFor="contact-message" className="block text-xs font-semibold text-[#0A1F44]">
                Message *
              </label>
              <span className="text-xs text-[#334E68]">{messageLength} / 500</span>
            </div>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              maxLength={500}
              required
              onChange={(e) => setMessageLength(e.target.value.length)}
              placeholder="Tell me about your project..."
              className="mt-1.5 w-full resize-none rounded-lg border border-[#C7E6F5] bg-[#F4FAFF] px-3.5 py-2.5 text-sm text-[#0A1F44] placeholder:text-[#334E68]/50 focus:border-[#1579E6] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#1579E6] to-[#00B3A6] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 sm:w-auto"
          >
            <Send className="h-4 w-4" />
            Send Message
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