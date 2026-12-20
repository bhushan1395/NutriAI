import { X } from 'lucide-react';
import React, { useEffect, useRef } from 'react';


export default function LegalModal({ type, onClose }) {
  const dialogRef = useRef(null);
  const isPrivacy = type === 'privacy';

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="legal-modal"
      onClose={onClose}
      aria-labelledby="legal-title"
    >
      <button
        type="button"
        className="legal-close"
        onClick={onClose}
        aria-label="Close dialog"
      >
        <X size={20} strokeWidth={2.5} />
      </button>

      <h2 id="legal-title">
        {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
      </h2>

      {isPrivacy ? (
        <>
          <h3>Data Processing</h3>
          <p>
            Nutrition profile inputs are processed
            locally within your browser.
          </p>

          <h3>Local Storage</h3>
          <p>
            Theme preferences and bookmarked tips
            may be stored on your device.
          </p>

          <h3>Third-Party Resources</h3>
          <p>
            Hosting, external image and font providers
            may process standard connection information.
          </p>
        </>
      ) : (
        <>
          <h3>Educational Purpose</h3>
          <p>
            NutriAI is an educational wellness project,
            not a substitute for professional medical
            or nutritional care.
          </p>

          <h3>Accuracy</h3>
          <p>
            Nutrition information is estimated
            and has not been clinically validated.
          </p>

          <h3>Food Allergies</h3>
          <p>
            Do not rely on NutriAI to identify
            allergy-safe meals.
          </p>
        </>
      )}
    </dialog>
  );
}