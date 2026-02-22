import { useNavigate } from "react-router-dom";

export default function PageNotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 gap-4">
      <div
        className="text-7xl sm:text-8xl select-none"
        style={{ filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.4))" }}
      >
        🔍
      </div>
      <h1 className="font-hand font-bold text-white" style={{ fontSize: "clamp(3rem,10vw,6rem)" }}>
        404
      </h1>
      <p className="font-hand text-2xl text-white/50">This page isn&apos;t in the notebook…</p>
      <button
        onClick={() => navigate("/")}
        className="btn-accent mt-2 px-7 py-3 rounded-2xl text-base"
      >
        ← Go Home
      </button>
    </div>
  );
}
