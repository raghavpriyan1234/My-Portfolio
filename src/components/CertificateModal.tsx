import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CertificateItem } from '../data/portfolio';

interface CertificateModalProps {
  isOpen: boolean;
  editingCertificate: CertificateItem | null;
  onClose: () => void;
  onSave: (certificate: CertificateItem) => void;
}

export function CertificateModal({
  isOpen,
  editingCertificate,
  onClose,
  onSave,
}: CertificateModalProps) {
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [date, setDate] = useState('');
  const [credentialId, setCredentialId] = useState('');
  const [credentialUrl, setCredentialUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (editingCertificate) {
      setTitle(editingCertificate.title);
      setIssuer(editingCertificate.issuer);
      setDate(editingCertificate.date);
      setCredentialId(editingCertificate.credentialId ?? '');
      setCredentialUrl(editingCertificate.credentialUrl ?? '');
    } else {
      setTitle('');
      setIssuer('');
      setDate(String(new Date().getFullYear()));
      setCredentialId('');
      setCredentialUrl('');
    }
    setError('');
  }, [isOpen, editingCertificate]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isSafeUrl = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return true;
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !issuer.trim()) {
      setError('Please enter both a certificate title and issuing organization.');
      return;
    }
    if (!isSafeUrl(credentialUrl)) {
      setError('Credential URL must start with https:// or http://');
      return;
    }

    onSave({
      id: editingCertificate?.id ?? `cert-${Date.now()}`,
      title: title.trim(),
      issuer: issuer.trim(),
      date: date.trim() || String(new Date().getFullYear()),
      credentialId: credentialId.trim() || undefined,
      credentialUrl: credentialUrl.trim() || undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-lg rounded-2xl border p-7 sm:p-8 shadow-2xl"
        style={{
          backgroundColor: 'var(--panel)',
          borderColor: 'var(--line)',
          color: 'var(--ink)',
        }}
      >
        <div className="flex items-center justify-between gap-4 mb-6">
          <h3
            id="certificate-modal-title"
            className="font-serif text-3xl sm:text-4xl font-semibold tracking-[-0.02em]"
          >
            {editingCertificate ? 'Update certificate' : 'Add a certificate'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full p-2 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              borderColor: 'var(--line)',
              color: 'var(--muted)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className="block text-xs font-medium mb-1.5"
              style={{ color: 'var(--muted)' }}
            >
              Certificate Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Python for Everybody Specialization"
              className="w-full rounded-xl px-3.5 py-2.5 text-sm border bg-transparent focus:outline-none"
              style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label
                className="block text-xs font-medium mb-1.5"
                style={{ color: 'var(--muted)' }}
              >
                Issuing Organization *
              </label>
              <input
                type="text"
                value={issuer}
                onChange={(e) => setIssuer(e.target.value)}
                placeholder="e.g. Coursera / NPTEL / IBM"
                className="w-full rounded-xl px-3.5 py-2.5 text-sm border bg-transparent focus:outline-none"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                required
              />
            </div>
            <div>
              <label
                className="block text-xs font-medium mb-1.5"
                style={{ color: 'var(--muted)' }}
              >
                Date / Year
              </label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="2026"
                className="w-full rounded-xl px-3.5 py-2.5 text-sm border bg-transparent focus:outline-none font-mono tabular-nums"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                className="block text-xs font-medium mb-1.5"
                style={{ color: 'var(--muted)' }}
              >
                Credential ID
              </label>
              <input
                type="text"
                value={credentialId}
                onChange={(e) => setCredentialId(e.target.value)}
                placeholder="Optional ID"
                className="w-full rounded-xl px-3.5 py-2.5 text-sm border bg-transparent focus:outline-none font-mono"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              />
            </div>
            <div>
              <label
                className="block text-xs font-medium mb-1.5"
                style={{ color: 'var(--muted)' }}
              >
                Verification URL
              </label>
              <input
                type="url"
                value={credentialUrl}
                onChange={(e) => setCredentialUrl(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-xl px-3.5 py-2.5 text-sm border bg-transparent focus:outline-none"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-rose-400" role="alert">
              {error}
            </p>
          )}

          <div
            className="flex items-center justify-end gap-3 pt-4 border-t"
            style={{ borderColor: 'var(--line)' }}
          >
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-5 py-2.5 text-xs font-medium border transition-colors cursor-pointer"
              style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="vermora-cta rounded-full px-6 py-2.5 text-xs font-semibold transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              {editingCertificate ? 'Save changes' : 'Add certificate'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
