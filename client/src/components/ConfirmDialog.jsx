import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

/**
 * Accessible native <dialog> modal supporting closedby="any" light-dismiss
 * plus pointerdown/pointerup bounds fallback for browsers without closedby.
 */
export function ModalDialog({
  open,
  onClose,
  title,
  children,
  lightDismiss = true,
  maxWidthClass = "max-w-lg",
}) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose?.();
    };

    dialog.addEventListener("close", handleClose);

    if (!lightDismiss || "closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", handleClose);
    }

    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [lightDismiss, onClose]);

  return (
    <dialog
      ref={dialogRef}
      closedby={lightDismiss ? "any" : "closerequest"}
      aria-labelledby={titleId}
      className={`app-dialog ${maxWidthClass}`}
    >
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-4">
        <h1 id={titleId} className="text-lg font-semibold text-[var(--text-primary)]">
          {title}
        </h1>
        <button
          type="button"
          onClick={() => dialogRef.current?.close("cancel")}
          aria-label="Close dialog"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <div className="p-5">{children}</div>
    </dialog>
  );
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = "Delete",
  busy = false,
}) {
  return (
    <ModalDialog open={open} onClose={onClose} title={title} lightDismiss={!busy}>
      <p className="text-sm text-[var(--text-secondary)]">{message}</p>
      <div className="mt-5 flex justify-end gap-2.5">
        <button
          type="button"
          autoFocus
          onClick={onClose}
          disabled={busy}
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={busy}
          className="rounded-lg bg-[var(--danger)] px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
        >
          {busy ? "Working..." : confirmLabel}
        </button>
      </div>
    </ModalDialog>
  );
}
