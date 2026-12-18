import { useEffect, useRef, useState } from 'react';
import { Check, Download, RotateCw, X } from 'lucide-react';
import LetterIcon from './LetterIcon';
import { saveOrShareLetterImage } from '../utils/exportLetterImage';

export default function LetterModal({ letter, onClose, onSpinAgain }) {
  const dialogRef = useRef(null);
  const [saveState, setSaveState] = useState('idle');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (letter && !dialog.open) {
      setSaveState('idle');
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

  const handleSaveImage = async () => {
    if (!letter || saveState === 'saving') return;
    setSaveState('saving');
    try {
      const result = await saveOrShareLetterImage(letter);
      if (result === 'cancelled') {
        setSaveState('idle');
        return;
      }
      setSaveState('saved');
      setTimeout(() => setSaveState('idle'), 2400);
    } catch {
      setSaveState('idle');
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
                onClick={handleSaveImage}
                disabled={saveState === 'saving'}
              >
                {saveState === 'saved' ? <Check size={15} /> : <Download size={15} />}
                {saveState === 'saving'
                  ? 'Creando...'
                  : saveState === 'saved'
                    ? 'Imagen lista'
                    : 'Guardar imagen'}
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
