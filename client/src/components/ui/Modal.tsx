import type { ReactNode } from "react";
import "./Modal.css";

export function Modal({
  title,
  onClose,
  children,
  maxWidth,
  className,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  maxWidth?: number;
  className?: string;
}) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className={`modal ${className ?? ""}`}
        style={maxWidth ? { maxWidth } : undefined}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__header">
          <h2 className="modal__title">{title}</h2>
          <button className="modal__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="modal__body">{children}</div>
      </div>
    </div>
  );
}
