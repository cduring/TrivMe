import {
  cloneElement,
  createContext,
  useContext,
  useEffect,
  useId,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { HiXMark } from "react-icons/hi2";
import { useOutsideClick } from "../hooks/useOutsideClick";

export const ModalContext = createContext();

function Modal({ children }) {
  const [openName, setOpenName] = useState("");

  const close = () => setOpenName("");
  const open = setOpenName;

  return (
    <ModalContext.Provider value={{ openName, close, open }}>
      {children}
    </ModalContext.Provider>
  );
}

function Open({ children, opens: opensWindowName }) {
  const { open } = useContext(ModalContext);

  return cloneElement(children, { onClick: () => open(opensWindowName) });
}

function Window({ children, name }) {
  const { openName, close, open } = useContext(ModalContext);
  const ref = useOutsideClick(close);
  const titleId = useId();
  const isOpen = name === openName;

  useEffect(
    function () {
      if (!isOpen) return;

      function handleKeyDown(e) {
        if (e.key === "Escape") open("");
      }

      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    },
    [isOpen, open]
  );

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-scrim p-5 font-sans text-cue backdrop-blur-xs">
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-full w-full max-w-160 overflow-y-auto rounded-panel bg-stage px-6 pt-6 pb-8 shadow-dialog md:px-10 md:pb-10"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={close}
          className="absolute top-4 right-4 z-10 flex size-11 cursor-pointer items-center justify-center rounded-field bg-backstage text-soft hover:text-white"
        >
          <HiXMark className="size-5" />
        </button>
        {cloneElement(children, { onCloseModal: close, titleId })}
      </div>
    </div>,
    document.body
  );
}

Modal.Open = Open;
Modal.Window = Window;

export default Modal;
