import { useEffect, useState } from 'react';
import { CheckCircle2, Github, Instagram, Linkedin, Mail, MessageSquare, Phone, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Contact({ selectedService }) {
  const { profile, services } = portfolioData;
  const { ref, isVisible } = useScrollReveal();

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    service: selectedService || services[0]?.title || 'Web Development',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  useEffect(() => {
    if (selectedService) {
      setFormState((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    if (!endpoint) {
      const subject = encodeURIComponent(`[Portfolio Inquiry] ${formState.service} — ${formState.name}`);
      const body = encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\nService: ${formState.service}\n\n${formState.message}`
      );
      window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
      setStatus({
        type: 'success',
        text: 'Opening your email client with the pre-filled inquiry. (Set VITE_FORMSPREE_ENDPOINT in .env for instant in-page submissions.)',
      });
      return;
    }

    setStatus({ type: 'submitting', text: 'Sending message...' });

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formState),
      });

      if (!response.ok) throw new Error('Submission failed');

      setStatus({
        type: 'success',
        text: 'Thank you! Your message has been sent. I will get back to you within 24 hours.',
      });
      setFormState((prev) => ({ ...prev, name: '', email: '', message: '' }));
    } catch {
      setStatus({
        type: 'error',
        text: `Could not send via form endpoint. Please email me directly at ${profile.contact.email}.`,
      });
    }
  };

  return (
    <section id="contact" className="pt-6 pb-10 sm:pt-7 sm:pb-12">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-4 sm:px-6 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="mb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C2410C] dark:text-[#E06D44]">
            09 / Contact
          </p>
          <h2 className="mt-1.5 font-display text-[clamp(1.2rem,2.1vw,1.7rem)] font-bold text-[#1C1B18] sm:whitespace-nowrap dark:text-[#F2EFE9]">
            Let&apos;s build or automate something great
          </h2>
          <p className="mt-2 text-sm text-[#636058] dark:text-[#A39E93]">
            Reach out for freelance projects, internships, DevOps consulting, or digital marketing campaigns.
          </p>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <a
              href={`mailto:${profile.contact.email}`}
              className="group spotlight-card flex min-w-0 items-center gap-4 rounded-2xl border border-[#DCD9D0] bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EA4335]/70 hover:shadow-md dark:border-[#33312C] dark:bg-[#1E1D1B] dark:hover:border-[#EA4335]/70"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECEAE4] text-[#EA4335] transition-colors duration-200 group-hover:bg-[#EA4335] group-hover:text-white dark:bg-[#262420] dark:text-[#F87171] dark:group-hover:bg-[#EA4335] dark:group-hover:text-white">
                <Mail className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#636058] dark:text-[#A39E93]">Email</p>
                <p className="break-all text-sm font-semibold text-[#1C1B18] sm:truncate dark:text-[#F2EFE9]">
                  {profile.contact.email}
                </p>
              </div>
            </a>

            <a
              href={profile.contact.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="group spotlight-card flex items-center gap-4 rounded-2xl border border-[#DCD9D0] bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#25D366]/70 hover:shadow-md dark:border-[#33312C] dark:bg-[#1E1D1B] dark:hover:border-[#25D366]/70"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECEAE4] text-[#2D6A4F] transition-colors duration-200 group-hover:bg-[#25D366] group-hover:text-white dark:bg-[#262420] dark:text-[#52B788] dark:group-hover:bg-[#25D366] dark:group-hover:text-white">
                <Phone className="h-5 w-5 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-12" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-[#636058] dark:text-[#A39E93]">Phone / WhatsApp</p>
                <p className="text-sm font-semibold text-[#1C1B18] dark:text-[#F2EFE9]">
                  {profile.contact.phone}
                </p>
              </div>
            </a>

            <div className="rounded-2xl border border-[#DCD9D0] bg-white p-5 shadow-xs dark:border-[#33312C] dark:bg-[#1E1D1B]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1C1B18] dark:text-[#F2EFE9]">
                Connect &amp; Follow Me
              </p>
              <p className="mt-1 text-xs text-[#636058] dark:text-[#A39E93]">
                Follow my projects &amp; updates or connect directly on these handles:
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#0A66C2]/30 bg-[#F6F5F1] px-2 py-2 text-[11px] font-bold text-[#0A66C2] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:shadow-md sm:min-h-[40px] dark:border-[#60A5FA]/30 dark:bg-[#141413] dark:text-[#60A5FA] dark:hover:border-[#0A66C2] dark:hover:bg-[#0A66C2] dark:hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                  <span className="truncate">in/chaitanyasana</span>
                </a>
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#DCD9D0] bg-[#F6F5F1] px-2 py-2 text-[11px] font-bold text-[#1C1B18] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1C1B18] hover:bg-[#1C1B18] hover:text-white hover:shadow-md sm:min-h-[40px] dark:border-[#33312C] dark:bg-[#141413] dark:text-[#F2EFE9] dark:hover:border-[#F2EFE9] dark:hover:bg-[#F2EFE9] dark:hover:text-[#141413]"
                >
                  <Github className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                  <span className="truncate">@chaitanyasana16</span>
                </a>
                <a
                  href={profile.contact.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E1306C]/30 bg-[#F6F5F1] px-2 py-2 text-[11px] font-bold text-[#E1306C] transition-all duration-200 hover:-translate-y-0.5 hover:border-transparent hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:text-white hover:shadow-md sm:min-h-[40px] dark:border-[#F472B6]/30 dark:bg-[#141413] dark:text-[#F472B6] dark:hover:border-transparent dark:hover:text-white"
                >
                  <Instagram className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                  <span className="truncate">@iam.chaitanya18</span>
                </a>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-center rounded-2xl border border-[#DCD9D0] bg-[#ECEAE4]/60 p-5 dark:border-[#33312C] dark:bg-[#191816]">
              <div className="flex items-start gap-2 text-xs font-semibold text-[#1C1B18] sm:items-center dark:text-[#F2EFE9]">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#2D6A4F] sm:mt-0 dark:bg-[#52B788]" aria-hidden="true" />
                <span>{profile.availability}</span>
              </div>
              <p className="mt-1.5 text-xs text-[#636058] dark:text-[#A39E93]">
                Based in {profile.location} · Typically replies within 24 hours.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#DCD9D0] bg-white p-6 shadow-xs lg:col-span-7 dark:border-[#33312C] dark:bg-[#1E1D1B]"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-[#1C1B18] dark:text-[#F2EFE9]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Alex Johnson"
                  className="w-full rounded-xl border border-[#DCD9D0] bg-[#F6F5F1] px-3.5 py-2.5 text-sm text-[#1C1B18] focus:border-[#C2410C] focus:bg-white focus:outline-none dark:border-[#33312C] dark:bg-[#141413] dark:text-[#F2EFE9] dark:focus:border-[#E06D44]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold text-[#1C1B18] dark:text-[#F2EFE9]"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-[#DCD9D0] bg-[#F6F5F1] px-3.5 py-2.5 text-sm text-[#1C1B18] focus:border-[#C2410C] focus:bg-white focus:outline-none dark:border-[#33312C] dark:bg-[#141413] dark:text-[#F2EFE9] dark:focus:border-[#E06D44]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-service"
                className="mb-1.5 block text-xs font-semibold text-[#1C1B18] dark:text-[#F2EFE9]"
              >
                Service Needed
              </label>
              <select
                id="contact-service"
                value={formState.service}
                onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                className="w-full rounded-xl border border-[#DCD9D0] bg-[#F6F5F1] px-3.5 py-2.5 text-sm text-[#1C1B18] focus:border-[#C2410C] focus:bg-white focus:outline-none dark:border-[#33312C] dark:bg-[#141413] dark:text-[#F2EFE9] dark:focus:border-[#E06D44]"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
                {selectedService &&
                  !services.some((s) => s.title === selectedService) && (
                    <option value={selectedService}>{selectedService}</option>
                  )}
                <option value="Full-Time / Internship Role">Full-Time / Internship Role</option>
                <option value="General Inquiry">General Inquiry</option>
              </select>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-[#1C1B18] dark:text-[#F2EFE9]"
              >
                Project Details / Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Tell me about your timeline, goals, or role..."
                className="w-full rounded-xl border border-[#DCD9D0] bg-[#F6F5F1] px-3.5 py-2.5 text-sm text-[#1C1B18] focus:border-[#C2410C] focus:bg-white focus:outline-none dark:border-[#33312C] dark:bg-[#141413] dark:text-[#F2EFE9] dark:focus:border-[#E06D44]"
              />
            </div>

            {status.type !== 'idle' && (
              <div
                role="status"
                className={`mt-4 flex items-start gap-2 rounded-xl p-3 text-xs ${
                  status.type === 'error'
                    ? 'bg-rose-500/10 text-rose-700 dark:text-rose-400'
                    : 'bg-[#2D6A4F]/10 text-[#1B4332] dark:bg-[#52B788]/10 dark:text-[#74C69D]'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <MessageSquare className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status.type === 'submitting'}
              className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9A3412] disabled:opacity-60 dark:bg-[#E06D44] dark:text-[#141413] dark:hover:bg-[#ea805b]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
