import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';

const NAME_REGEX = /^[A-Za-z ]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'success'; text: string }
  | { type: 'error'; text: string };

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const filtered = raw.replace(/[^A-Za-z ]/g, '');
    setName(filtered);

    if (raw !== filtered) {
      setErrors((prev) => ({
        ...prev,
        name: 'Only English letters (A–Z, a–z) and spaces are allowed.',
      }));
    } else if (filtered.trim().length > 0 && !NAME_REGEX.test(filtered.trim())) {
      setErrors((prev) => ({
        ...prev,
        name: 'Name must contain only English letters (A–Z, a–z) and spaces.',
      }));
    } else {
      setErrors((prev) => ({ ...prev, name: undefined }));
    }
  };

  const handleNameKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.length === 1 && !/^[A-Za-z ]$/.test(e.key)) {
      e.preventDefault();
      setErrors((prev) => ({
        ...prev,
        name: 'Only English letters (A–Z, a–z) and spaces are allowed.',
      }));
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    if (errors.email && EMAIL_REGEX.test(value.trim())) {
      setErrors((prev) => ({ ...prev, email: undefined }));
    }
  };

  const handleSubjectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSubject(value);
    if (errors.subject && value.trim().length >= 2) {
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
  };

  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setMessage(value);
    if (errors.message && value.trim().length >= 5) {
      setErrors((prev) => ({ ...prev, message: undefined }));
    }
  };

  const validateAll = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    } else if (!NAME_REGEX.test(trimmedName)) {
      nextErrors.name =
        'Name must contain only English letters (A–Z, a–z) and spaces.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters long.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address (e.g. name@example.com).';
    }

    if (!trimmedSubject) {
      nextErrors.subject = 'Please enter a subject.';
    } else if (trimmedSubject.length < 2) {
      nextErrors.subject = 'Subject must be at least 2 characters long.';
    }

    if (!trimmedMessage) {
      nextErrors.message = 'Please enter your message.';
    } else if (trimmedMessage.length < 5) {
      nextErrors.message = 'Message must be at least 5 characters long.';
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setStatus({ type: 'idle' });
    const validationErrors = validateAll();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    const trimmedPayload = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(trimmedPayload),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        message?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        throw new Error(
          data?.error ||
            'Failed to send your message. Please verify your EmailJS configuration or try again later.',
        );
      }

      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setErrors({});
      setStatus({
        type: 'success',
        text:
          data.message ||
          'Your message has been sent directly to Raghavpriyan. Thank you for reaching out!',
      });
    } catch (err) {
      const messageText =
        err instanceof Error && err.message
          ? err.message
          : 'Unable to send message right now. Please try again later.';
      setStatus({
        type: 'error',
        text: messageText,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border p-6 sm:p-7 space-y-4"
      style={{
        borderColor: 'var(--line)',
        backgroundColor: 'var(--panel)',
      }}
      aria-label="Contact message form"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-medium mb-1.5"
            style={{ color: 'var(--muted)' }}
          >
            Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={handleNameChange}
            onKeyDown={handleNameKeyDown}
            disabled={isSubmitting}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className="w-full rounded-xl px-4 py-2.5 text-sm border bg-transparent transition-colors focus:outline-none disabled:opacity-60"
            style={{
              borderColor: errors.name ? '#f87171' : 'var(--line)',
              color: 'var(--ink)',
            }}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 text-xs text-rose-400"
            >
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium mb-1.5"
            style={{ color: 'var(--muted)' }}
          >
            Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={handleEmailChange}
            disabled={isSubmitting}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className="w-full rounded-xl px-4 py-2.5 text-sm border bg-transparent transition-colors focus:outline-none disabled:opacity-60"
            style={{
              borderColor: errors.email ? '#f87171' : 'var(--line)',
              color: 'var(--ink)',
            }}
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 text-xs text-rose-400"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Subject */}
      <div>
        <label
          htmlFor="contact-subject"
          className="block text-xs font-medium mb-1.5"
          style={{ color: 'var(--muted)' }}
        >
          Subject *
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={subject}
          onChange={handleSubjectChange}
          disabled={isSubmitting}
          placeholder="Internship, collaboration, or project idea"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
          className="w-full rounded-xl px-4 py-2.5 text-sm border bg-transparent transition-colors focus:outline-none disabled:opacity-60"
          style={{
            borderColor: errors.subject ? '#f87171' : 'var(--line)',
            color: 'var(--ink)',
          }}
        />
        {errors.subject && (
          <p
            id="contact-subject-error"
            role="alert"
            className="mt-1.5 text-xs text-rose-400"
          >
            {errors.subject}
          </p>
        )}
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-medium mb-1.5"
          style={{ color: 'var(--muted)' }}
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={message}
          onChange={handleMessageChange}
          disabled={isSubmitting}
          placeholder="Write your message here..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className="w-full rounded-xl px-4 py-2.5 text-sm border bg-transparent transition-colors focus:outline-none resize-y disabled:opacity-60"
          style={{
            borderColor: errors.message ? '#f87171' : 'var(--line)',
            color: 'var(--ink)',
          }}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-1.5 text-xs text-rose-400"
          >
            {errors.message}
          </p>
        )}
      </div>

      {/* Submission feedback banner */}
      {status.type === 'success' && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed"
          style={{
            borderColor: 'rgba(52, 211, 153, 0.45)',
            backgroundColor: 'rgba(16, 185, 129, 0.08)',
            color: 'var(--ink)',
          }}
        >
          <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-emerald-400" />
          <span>{status.text}</span>
        </div>
      )}

      {status.type === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed"
          style={{
            borderColor: 'rgba(248, 113, 113, 0.45)',
            backgroundColor: 'rgba(239, 68, 68, 0.08)',
            color: 'var(--ink)',
          }}
        >
          <AlertCircle size={16} className="shrink-0 mt-0.5 text-rose-400" />
          <span>{status.text}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="vermora-cta w-full inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={15} className="animate-spin" />
            Sending Message...
          </>
        ) : (
          <>
            Send Message
            <Send size={14} />
          </>
        )}
      </button>
    </form>
  );
}
