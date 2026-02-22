import { cloneElement, createContext, useContext, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import useOutsideClick from "../hooks/useOutsideClick";

const ModalContext = createContext();

function Modal({ children }) {
    const [openName, setOpenName] = useState("");
    const value = useMemo(() => ({
        openName,
        close: () => setOpenName(""),
        open: setOpenName,
    }), [openName]);

    return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

function Open({ children, opens }) {
    const { open } = useContext(ModalContext);
    return cloneElement(children, { onClick: () => open(opens) });
}

function Window({ children, name }) {
    const { openName, close } = useContext(ModalContext);
    const ref = useOutsideClick(close);

    if (name !== openName) return null;

    return createPortal(
        <div
            className="fixed inset-0 z-[1000] flex items-center justify-center"
            style={{ background: "rgba(10,5,2,0.72)", backdropFilter: "blur(6px)" }}
        >
            <div ref={ref} className="nb-open w-full max-w-sm mx-4">
                {/* Mini notebook modal */}
                <div className="nb-cover rounded-t-xl px-5 py-3 flex items-center gap-2 relative z-10">
                    <span className="text-lg select-none">📓</span>
                    <span className="font-hand font-bold text-lg text-white">NoteTask</span>
                </div>
                <div className="nb-rings" style={{ height: "22px" }}>
                    {Array.from({ length: 14 }).map((_, i) => (
                        <div key={i} className="nb-ring" style={{ width: "14px", height: "14px" }} />
                    ))}
                </div>
                <div
                    className="nb-paper relative"
                    style={{ borderRadius: "0 0 12px 12px", padding: "28px 28px 36px" }}
                >
                    <div style={{ paddingLeft: "24px" }}>
                        <button
                            onClick={close}
                            className="absolute top-3 right-3 text-inkFaint hover:text-danger transition-colors text-lg leading-none"
                            aria-label="Close"
                        >
                            ✕
                        </button>
                        {cloneElement(children, { onCloseModal: close })}
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
}

Modal.Open = Open;
Modal.Window = Window;
export default Modal;