'use client';

import { useState } from 'react';
import { FiCopy } from 'react-icons/fi';

export function CopyButton({ label, value }: { label: string; value: string }) {
  const [message, setMessage] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setMessage(label === 'Copy DOI' ? 'DOI copied.' : 'Citation copied.');
    } catch {
      setMessage('Clipboard unavailable. Select and copy the text below.');
    }
  }

  return <span className="copy-action">
    <button type="button" className="text-link" onClick={copy}><FiCopy aria-hidden="true" /> {label}</button>
    <span role="status" className={message.startsWith('Clipboard') ? 'copy-message' : 'sr-only'}>{message}</span>
    {message.startsWith('Clipboard') && <span className="copy-message" tabIndex={0}>{value}</span>}
  </span>;
}
