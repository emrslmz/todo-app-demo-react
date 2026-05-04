export default function NotFoundPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <div className="rounded-lg border border-slate-200 bg-white p-5 text-center">
        <h2 className="text-xl font-semibold text-slate-900">Sayfa bulunamadi</h2>
        <p className="mt-2 text-slate-600">Bu URL icin bir route tanimli degil.</p>
      </div>
    </main>
  );
}
