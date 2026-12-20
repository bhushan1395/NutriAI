
import React, { useState, useEffect, useRef } from 'react';
import { X, Copy, Share2, MessageCircle } from 'lucide-react';

export default function ShareTipModal({ tip, onClose }) {
  const dialogRef = useRef(null);

  const [copied, setCopied] = useState('');
  const [error, setError] = useState('');
  const [manualText, setManualText] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const shareUrl = new URL(
    '/daily-tips',
    window.location.origin
  ).toString();

  const tipText = [
    '\u{1F33F} NutriAI | Daily Nutrition Tip',
    '',
    tip.title,
    '',
    tip.text,
    '',
    '\u{2705} Action Step:',
    tip.actionableStep
  ].join('\n');

  const shareText = [
    tipText,
    '',
    '\u{1F517} Explore More Nutrition Tips:',
    shareUrl,
    '',
    'Shared via NutriAI'
  ].join('\n');

  const handleCopy = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);

      setCopied(type);
      setError('');
      setManualText('');
    } catch {
      setCopied('');
      setError('Please select and copy the text manually.');
      setManualText(text);
    }
  };

  const handleWhatsApp = () => {
    const whatsappUrl =
      `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;

    window.open(
      whatsappUrl,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleNativeShare = async () => {
    if (!navigator.share) {
      await handleCopy(shareText, 'tip');
      return;
    }

    try {
      await navigator.share({
        title: `NutriAI | ${tip.title}`,
        text: tipText,
        url: shareUrl
      });

      setError('');
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(
          'Sharing unavailable. Please use Copy Tip or Copy Link.'
        );
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="legal-modal share-modal"
      aria-labelledby="share-tip-title"
      onClose={onClose}
    >
      <button
        type="button"
        className="legal-close"
        aria-label="Close share dialog"
        onClick={() => dialogRef.current?.close()}
      >
        <X size={20} />
      </button>

      <h2 id="share-tip-title">
        Share Nutrition Tip
      </h2>

      <p>{tip.title}</p>

      <div className="share-options">

        <button
          type="button"
          className="share-option whatsapp"
          onClick={handleWhatsApp}
        >
          <MessageCircle size={24} />
          WhatsApp
        </button>

        <button
          type="button"
          className="share-option copy"
          onClick={() => handleCopy(shareText, 'tip')}
        >
          <Copy size={24} />
          {copied === 'tip' ? 'Copied!' : 'Copy Tip'}
        </button>

        <button
          type="button"
          className="share-option native"
          onClick={handleNativeShare}
        >
          <Share2 size={24} />
          Other Apps
        </button>

      </div>

      <div className="share-link-box">

        <input
          aria-label="Nutrition tips page link"
          value={shareUrl}
          readOnly
          onClick={(e) => e.target.select()}
        />

        <button
          type="button"
          onClick={() => handleCopy(shareUrl, 'link')}
        >
          {copied === 'link' ? 'Copied!' : 'Copy Link'}
        </button>

      </div>

      {copied && (
        <p role="status">
          {copied === 'tip'
            ? 'Nutrition tip copied successfully!'
            : 'Link copied successfully!'}
        </p>
      )}

      {error && <p role="alert">{error}</p>}

      {manualText && (
        <textarea
          aria-label="Text to copy manually"
          value={manualText}
          readOnly
          rows={5}
          onClick={(e) => e.target.select()}
          style={{ width: '100%', boxSizing: 'border-box' }}
        />
      )}

    </dialog>
  );
}
