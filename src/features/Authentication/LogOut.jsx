import { useAuth } from "./AuthProvider";
import Modal from "../../ui/Modal";

export default function LogOut({ ...props }) {
    const { logout } = useAuth();

    return (
        <div {...props}>
            <Modal>
                <Modal.Open opens="logout">
                    <button className="text-sm font-medium text-white/55 hover:text-white hover:bg-white/10 px-4 py-1.5 rounded-full transition-all duration-200">
                        Sign out
                    </button>
                </Modal.Open>
                <Modal.Window name="logout">
                    <LogoutConfirm onConfirm={logout} />
                </Modal.Window>
            </Modal>
        </div>
    );
}

function LogoutConfirm({ onConfirm, onCloseModal }) {
    return (
        <div className="text-center space-y-5">
            <div className="text-5xl select-none">👋</div>
            <div>
                <h3 className="font-hand text-2xl font-bold text-ink">Sign out?</h3>
                <p className="text-inkFaint text-sm mt-1">You&apos;ll need to log in again to access your todos.</p>
            </div>
            <div className="flex gap-3 justify-center pt-1">
                <button
                    onClick={onCloseModal}
                    className="px-5 py-2 rounded-full text-sm font-medium text-inkFaint hover:text-ink border border-paperLine hover:bg-paperLine/40 transition-all"
                >
                    Cancel
                </button>
                <button
                    onClick={onConfirm}
                    className="btn-danger px-5 py-2 rounded-full text-sm"
                >
                    Sign out
                </button>
            </div>
        </div>
    );
}