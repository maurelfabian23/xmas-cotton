import { useEffect, useRef, useState } from 'react';
import { Check, Copy, RotateCw, X } from 'lucide-react';
import LetterIcon from './LetterIcon';

export default function LetterModal({ letter, onClose, onSpinAgain }) {
  const dialogRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (letter && !dialog.open) {
      setCopied(false);
      dialog.showModal();
    } else if (!letter && dialog.open) {
      dialog.close();
    }
  }, [letter]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    let cleanupFallback = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const handleClick = (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isInside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!isInside) {
          dialog.close();
        }
      };
      dialog.addEventListener('click', handleClick);
      cleanupFallback = () => dialog.removeEventListener('click', handleClick);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupFallback();
    };
  }, [onClose]);

  const handleCopy = async () => {
    if (!letter) return;
    const text = `${letter.title}\n\n${letter.paragraphs.join('\n\n')}\n\n${letter.signature}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSpinAgainClick = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    onSpinAgain();
  };

  return (
    <dialog
      ref={dialogRef}
      className="letter-dialog"
      closedby="any"
      aria-labelledby="letter-modal-title"
    >
      {letter && (
        <div className="letter-paper">
          <div className="letter-inner-frame">
            <div className="letter-modal-top">
              <span className="letter-pill">
                <LetterIcon name={letter.icon} size={14} />
                Carta #{letter.number} · {letter.category}
              </span>

              <button
                type="button"
                className="letter-close-btn"
                onClick={() => dialogRef.current?.close()}
                aria-label="Cerrar carta"
                autoFocus
              >
                <X size={17} />
              </button>
            </div>

            <h1 id="letter-modal-title" className="letter-modal-title">
              {letter.title}
            </h1>

            <div className="letter-body">
              {letter.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <p className="letter-signature">{letter.signature}</p>

            <div className="letter-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={handleCopy}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Copiado' : 'Copiar mensaje'}
              </button>

              <button
                type="button"
                className="btn-secondary is-accent"
                onClick={handleSpinAgainClick}
              >
                <RotateCw size={15} />
                Girar otra vez
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
