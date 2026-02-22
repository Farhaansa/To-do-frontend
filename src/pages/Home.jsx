import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">

      {/* Hero */}
      <div className="text-center mb-16 fade-up">
        <div className="inline-block text-6xl sm:text-7xl mb-5 select-none"
          style={{ filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.5))' }}>
          📓
        </div>
        <h1
          className="font-hand font-bold text-white mb-4 leading-none"
          style={{ fontSize: 'clamp(2.8rem, 8vw, 5.5rem)' }}
        >
          Your Life,{' '}
          <span style={{ color: '#FB923C' }}>Organised.</span>
        </h1>
        <p className="text-white/50 text-lg sm:text-xl max-w-lg mx-auto mb-8 leading-relaxed">
          A beautifully crafted todo app that feels as natural as writing in a notebook — elegant, personal, always at hand.
        </p>
        <button
          onClick={() => navigate('/todos')}
          className="btn-accent px-8 py-3.5 rounded-2xl text-base"
          style={{ fontSize: '1.05rem' }}
        >
          Open My Notebook →
        </button>
      </div>

      {/* Feature cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          {
            icon: '✍️',
            title: 'Write Naturally',
            desc: 'Type your todos and watch them appear letter-by-letter, exactly like writing with a pen.',
          },
          {
            icon: '🔍',
            title: 'Search Instantly',
            desc: 'The notebook opens automatically as you search, highlighting matches in real time.',
          },
          {
            icon: '✅',
            title: 'Stay Organised',
            desc: 'Tick off completed tasks on ruled paper. Clean, simple, satisfying.',
          },
        ].map((card, i) => (
          <div
            key={card.title}
            className="glass rounded-2xl p-6 text-center hover:-translate-y-1 transition-transform duration-300 fade-up"
            style={{ animationDelay: `${i * 100 + 200}ms`, opacity: 0 }}
          >
            <div className="text-4xl mb-3 select-none">{card.icon}</div>
            <h3 className="font-hand text-xl font-bold text-white mb-1">{card.title}</h3>
            <p className="text-white/45 text-sm leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
