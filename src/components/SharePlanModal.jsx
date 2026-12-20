import React, { useState, useEffect, useRef } from 'react';
import { X, Copy, Share2, MessageCircle } from 'lucide-react';

export default function SharePlanModal({ plan, onClose }) {
  const dialogRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

 const mealIds = plan.days
  .map((day) =>
    Object.values(day.meals)
      .map((meal) => meal.id)
      .join('.')
  )
  .join('~');

  const url = new URL(window.location.href);
  url.search = '';
 url.hash = `plan=${mealIds}`;;

  const shareUrl = url.toString();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setError('');
    } catch {
      setError('Select and copy the link manually.');
    }
  };

  const handleNativeShare = async () => {
    if (!navigator.share) {
      await handleCopy();
      return;
    }

    try {
      await navigator.share({
        title: 'NutriAI Meal Ideas',
        text: 'Check out these meal ideas!',
        url: shareUrl
      });
    } catch (error) {
      if (error.name !== 'AbortError') {
        setError('Sharing unavailable. Please copy the link.');
      }
    }
  };

 const handleWhatsApp = () => {
  const message = [
    '\u{1F33F} *NutriAI | Shared Meal Plan*',
    '',
    `\u{1F4C5} *Plan Type:* ${
      plan.days.length === 1 ? 'Daily' : 'Weekly'
    }`,
    '',
    '\u{1F37D}\uFE0F Explore my selected meals.',
    '',
    '\u{1F517} *View Meal Plan:*',
    shareUrl,
    '',
    'Shared via NutriAI'
  ].join('\n');

  window.open(
    `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`,
    '_blank',
    'noopener,noreferrer'
  );
};

  return (
    <dialog
      ref={dialogRef}
      className="legal-modal share-modal"
      aria-labelledby="share-title"
      onClose={onClose}
    >
      <button
        type="button"
        className="legal-close"
        aria-label="Close share dialog"
        onClick={onClose}
      >
        <X size={20} />
      </button>

      <h2 id="share-title">Share your meal plan</h2>

      <div className="share-options">
        <button
          className="share-option whatsapp"
          onClick={handleWhatsApp}
        >
          <MessageCircle size={24} />
          WhatsApp
        </button>

        <button
          className="share-option copy"
          onClick={handleCopy}
        >
          <Copy size={24} />
          Copy Link
        </button>

        <button
          className="share-option native"
          onClick={handleNativeShare}
        >
          <Share2 size={24} />
          Other Apps
        </button>
      </div>

      <div className="share-link-box">
        <input
          aria-label="Shareable meal plan link"
          value={shareUrl}
          readOnly
          onClick={(e) => e.target.select()}
        />

        <button onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      <p>
        Only the selected meal ideas are shared,
        without personal profile information.
      </p>

      {error && <p role="alert">{error}</p>}
    </dialog>
  );
}