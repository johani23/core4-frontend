export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="border-b bg-white px-6 py-4">
        <h1 className="text-lg font-semibold">
          AI Governance Console
        </h1>
        <p className="text-sm text-slate-500">
          Human-in-the-loop decision oversight
        </p>
      </header>

      {/* Content */}
      <main className="p-6 space-y-10">
        {children}
      </main>
    </div>
  );
}
