import CardDeck from './components/CardDeck';

export default function App() {
  return (
    <main className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#090909] px-3 py-6">
      {/* Ambient lighting: soft silver and champagne glows only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 45% at 50% 38%, rgba(226,230,236,0.10), transparent 70%), radial-gradient(40% 30% at 20% 85%, rgba(217,201,163,0.07), transparent 70%)'
        }}
      />
      <div className="relative z-10">
        <CardDeck />
      </div>
    </main>
  );
}
