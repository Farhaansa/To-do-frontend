export default function LoginLayout({ children }) {
    return (
        <main
            className="min-h-screen flex items-center justify-center px-4 py-10 desk-bg"
        >
            <div className="w-full max-w-[420px]">

                {/* Notebook Card */}
                <div
                    className="nb-open rounded-xl overflow-hidden"
                    style={{ boxShadow: '0 30px 80px -10px rgba(0,0,0,0.65), 0 8px 30px rgba(0,0,0,0.4)' }}
                >
                    {/* Cover */}
                    <div className="nb-cover px-6 py-4 flex items-center gap-3 relative z-10">
                        <span className="text-2xl select-none">📓</span>
                        <span className="font-hand font-bold text-2xl text-white tracking-wide">NoteTask</span>
                    </div>

                    {/* Spiral rings */}
                    <div className="nb-rings">
                        {Array.from({ length: 18 }).map((_, i) => (
                            <div key={i} className="nb-ring" />
                        ))}
                    </div>

                    {/* Paper area */}
                    <div
                        className="nb-paper nb-paper-no-margin"
                        style={{ padding: '36px 32px 48px', minHeight: '360px' }}
                    >
                        <div style={{ paddingLeft: '36px' }}>
                            {children}
                        </div>
                    </div>
                </div>

                {/* Desk shadow */}
                <div
                    className="mx-6 -mt-1 h-4 rounded-b-full"
                    style={{ background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 80%)' }}
                />
            </div>
        </main>
    );
}