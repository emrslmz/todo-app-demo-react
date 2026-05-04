import React, { FC, useState } from "react";

export const CoinPage: FC = () => {
  const [coinValue, setCoinValue] = useState<number>(0);

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6 md:py-8">
      <section className="rounded-lg border border-slate-200 bg-white p-4 md:p-5">
        <h1 className="text-xl font-semibold text-slate-900 md:text-2xl">
          Coin Page
        </h1>

        <div className="mt-4 grid gap-2 md:grid-cols-2">
          <div className="rounded-md border border-slate-200 bg-slate-50 p-3 text-lg font-semibold text-slate-800">
            {coinValue}
          </div>
          <button
            type="button"
            onClick={() => setCoinValue((prev2) => (prev2 + 1) * 2)}
            className="rounded-md border border-slate-800 bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
          >
            Add coin
          </button>
        </div>
      </section>
    </main>
  );
};

export default CoinPage;
