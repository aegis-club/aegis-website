import { useEffect, useRef } from 'react';
import { Shell } from './Shell';

export const ShellDialog: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    // showModal focuses the first control, which is Close. Move to the prompt.
    dialog?.querySelector('input')?.focus();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="shell-dialog"
      aria-label="Terminal"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="shell-dialog-body">
        <div className="shell-dialog-bar">
          <span>Terminal</span>
          <button type="button" className="text-button" onClick={onClose}>
            [Close]
          </button>
        </div>
        <Shell onNavigate={onClose} />
      </div>
    </dialog>
  );
};
