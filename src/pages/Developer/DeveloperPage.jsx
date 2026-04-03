import { useMemo, useState } from 'react';

const developerProfile = {
  name: 'Diptodeep Biswas',
  email: 'diptodeepbiswas1@gmail.com',
  github: 'https://github.com/dipto-kainin',
  linkedin: 'https://www.linkedin.com/in/kaininop-diptodeep/',
};

export default function DeveloperPage() {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('Hello from FinFlow');
  const [message, setMessage] = useState(
    'Hi Diptodeep,\n\nI was exploring FinFlow and wanted to connect with you.',
  );

  const gmailComposeUrl = useMemo(() => {
    const emailBody = [
      message,
      '',
      senderName ? `Sender Name: ${senderName}` : null,
      senderEmail ? `Sender Email: ${senderEmail}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      developerProfile.email,
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
  }, [message, senderEmail, senderName, subject]);

  const handleCompose = (event) => {
    event.preventDefault();
    window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="card shadow-sm overflow-hidden" aria-labelledby="developer-page-title">
      <div
        className="p-5 sm:p-6"
        style={{
          background:
            'linear-gradient(145deg, color-mix(in srgb, var(--color-primary) 10%, transparent), transparent 62%)',
        }}
      >
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)]">
            Contact Developer
          </p>
          <h2 id="developer-page-title" className="mt-2 text-2xl sm:text-3xl font-bold">
            Message {developerProfile.name}
          </h2>
          <p className="mt-2 text-sm sm:text-base" style={{ color: 'var(--color-text-muted)' }}>
            Write your email below and open it directly in Gmail with everything pre-filled.
          </p>

          <form onSubmit={handleCompose} className="mt-6 space-y-4">
            <div className="card p-4 sm:p-5 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-[72px_1fr] items-center gap-2 sm:gap-3">
                <label className="text-sm font-semibold" style={{ color: 'var(--color-text-muted)' }}>
                  To
                </label>
                <input
                  type="text"
                  className="input-base"
                  value={`${developerProfile.name} <${developerProfile.email}>`}
                  readOnly
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[72px_1fr] items-center gap-2 sm:gap-3">
                <label
                  htmlFor="sender-name"
                  className="text-sm font-semibold"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  From
                </label>
                <input
                  id="sender-name"
                  type="text"
                  className="input-base"
                  placeholder="Your name"
                  value={senderName}
                  onChange={(event) => setSenderName(event.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[72px_1fr] items-center gap-2 sm:gap-3">
                <label
                  htmlFor="sender-email"
                  className="text-sm font-semibold"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  Reply
                </label>
                <input
                  id="sender-email"
                  type="email"
                  className="input-base"
                  placeholder="your-email@example.com"
                  value={senderEmail}
                  onChange={(event) => setSenderEmail(event.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[72px_1fr] items-center gap-2 sm:gap-3">
                <label
                  htmlFor="subject"
                  className="text-sm font-semibold"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  className="input-base"
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  required
                />
              </div>

              <div className="pt-2">
                <textarea
                  className="input-base"
                  placeholder="Write your message"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                  rows={10}
                  style={{ resize: 'vertical', minHeight: 240, lineHeight: 1.6 }}
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button type="submit" className="btn-primary justify-center">
                <MailIcon />
                Send via Gmail
              </button>
              <a
                href={developerProfile.github}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost justify-center"
              >
                <GitHubIcon />
                GitHub
              </a>
              <a
                href={developerProfile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost justify-center"
              >
                <LinkedInIcon />
                LinkedIn
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function MailIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <polyline points="3 7 12 13 21 7" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12.3c0 5.22 3.38 9.64 8.07 11.2.6.1.82-.27.82-.58v-2.04c-3.28.73-3.97-1.63-3.97-1.63-.53-1.4-1.3-1.77-1.3-1.77-1.07-.76.08-.74.08-.74 1.18.08 1.8 1.25 1.8 1.25 1.05 1.86 2.76 1.33 3.43 1.02.1-.78.41-1.33.74-1.63-2.62-.31-5.37-1.36-5.37-6.03 0-1.34.46-2.43 1.22-3.29-.12-.31-.53-1.56.12-3.24 0 0 1-.33 3.3 1.25a11.2 11.2 0 0 1 6 0c2.3-1.58 3.3-1.25 3.3-1.25.65 1.68.24 2.93.12 3.24.76.86 1.22 1.95 1.22 3.3 0 4.68-2.76 5.71-5.39 6.02.42.37.8 1.1.8 2.22v3.3c0 .32.21.69.82.58A11.8 11.8 0 0 0 23.5 12.3 11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9h4v12H3V9Zm7 0h3.83v1.7h.05c.53-1 1.84-2.06 3.8-2.06 4.06 0 4.82 2.75 4.82 6.32V21h-4v-5.14c0-1.23-.02-2.8-1.66-2.8-1.67 0-1.93 1.34-1.93 2.72V21h-4V9Z" />
    </svg>
  );
}
