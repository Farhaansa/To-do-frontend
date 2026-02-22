export default function Spinner() {
    return (
        <div className="min-h-screen desk-bg flex flex-col items-center justify-center gap-4">
            <div className="relative w-12 h-12">
                <div
                    className="absolute inset-0 rounded-full border-4 border-cover/20 border-t-accent animate-spin"
                    style={{ animationDuration: "0.9s" }}
                />
            </div>
            <p className="font-hand text-xl text-white/50">Opening notebook…</p>
        </div>
    );
}
