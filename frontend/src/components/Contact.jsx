import { useRef, useState } from 'react';
import { emailjsConfig, personalInfo } from '../data/portfolioData';

const Contact = () => {
    const formRef = useRef(null);
    const [status, setStatus] = useState('idle');
    const [draftLink, setDraftLink] = useState('');

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (status === 'sending') return;

        setStatus('sending');
        setDraftLink('');
        const form = formRef.current;
        const firstName = form.querySelector('#firstName')?.value || '';
        const email = form.querySelector('#email')?.value || '';
        const message = form.querySelector('#message')?.value || '';

        if (!firstName.trim() || !email.trim() || !message.trim()) {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
            return;
        }

        const isConfigured = emailjsConfig.serviceId &&
            emailjsConfig.serviceId !== 'YOUR_EMAILJS_SERVICE_ID' &&
            emailjsConfig.templateId &&
            emailjsConfig.templateId !== 'YOUR_EMAILJS_TEMPLATE_ID' &&
            emailjsConfig.publicKey &&
            emailjsConfig.publicKey !== 'YOUR_EMAILJS_PUBLIC_KEY';

        if (!isConfigured) {
            const to = personalInfo.emails.primary;
            const subject = `Portfolio contact from ${firstName.trim()}`;
            const body = `From: ${firstName.trim()}\r\nEmail: ${email.trim()}\r\n\r\n${message}`;

            // Open the visitor's Gmail compose window, pre-addressed and pre-filled.
            // (A plain window.open('mailto:...') is often blocked or does nothing when
            // no desktop mail client is configured.)
            const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            const mailtoLink = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            setDraftLink(gmailLink);
            const composeWindow = window.open(gmailLink, '_blank');
            if (composeWindow) {
                composeWindow.opener = null;
            } else {
                // Popup blocked: fall back to the default mail client in the same tab.
                window.location.href = mailtoLink;
            }

            setStatus('success');
            form.reset();
            setTimeout(() => setStatus('idle'), 5000);
            return;
        }

        try {
            const emailjs = await import('@emailjs/browser');
            await emailjs.sendForm(emailjsConfig.serviceId, emailjsConfig.templateId, form, emailjsConfig.publicKey);
            setStatus('success');
            form.reset();
        } catch {
            setStatus('error');
        }

        setTimeout(() => setStatus('idle'), 4000);
    };

    const buttonLabel = { idle: 'Send message', sending: 'Sending...', success: 'Message prepared', error: 'Try again' }[status];

    return (
        <section id="contact" className="w-full bg-[#0a0a0a] px-6 pt-12 pb-24 md:px-12 md:pt-12 md:pb-28">
            <div className="mx-auto max-w-2xl" data-aos="fade-up">
                <div className="mb-10 text-center">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-yellow-400">Get in touch</p>
                    <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white md:text-5xl">Let&apos;s talk.</h2>
                    <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/50">
                        Have a project, opportunity, or idea to share? Send a message and I&apos;ll get back to you.
                    </p>
                    <a href={`mailto:${personalInfo.emails.primary}`} className="mt-4 inline-block text-sm text-white/70 transition-colors hover:text-yellow-400">
                        {personalInfo.emails.primary}
                    </a>
                </div>

                <form ref={formRef} onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <label className="block text-xs font-medium text-white/55">
                            Name
                            <input id="firstName" name="first_name" type="text" required className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-yellow-400" placeholder="Your name" />
                        </label>
                        <label className="block text-xs font-medium text-white/55">
                            Email
                            <input id="email" name="user_email" type="email" required className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-yellow-400" placeholder="you@example.com" />
                        </label>
                    </div>
                    <label className="mt-5 block text-xs font-medium text-white/55">
                        Message
                        <textarea id="message" name="message" required rows="5" className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-yellow-400" placeholder="Write your message..." />
                    </label>
                    <div className="mt-6 flex items-center justify-between gap-4">
                        <span className={`text-xs ${status === 'error' ? 'text-red-400' : status === 'success' ? 'text-emerald-400' : 'text-white/30'}`}>
                            {status === 'error' ? 'Please complete all fields.' : status === 'success' ? (
                                <>
                                    Your email draft is ready.{' '}
                                    {draftLink && (
                                        <a href={draftLink} target="_blank" rel="noreferrer" className="underline hover:text-emerald-300">
                                            Open it
                                        </a>
                                    )}
                                </>
                            ) : 'Usually replies within 1-2 days.'}
                        </span>
                        <button type="submit" disabled={status === 'sending'} className={`shrink-0 rounded-lg px-5 py-3 text-sm font-bold transition-colors ${status === 'success' ? 'bg-emerald-500 text-black' : status === 'error' ? 'bg-red-500 text-white' : 'bg-yellow-400 text-black hover:bg-yellow-300'} disabled:cursor-not-allowed disabled:opacity-50`}>
                            {buttonLabel}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default Contact;