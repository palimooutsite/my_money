'use client';

import { useMemo, useState } from 'react';

const initialTransactions = [
  { id: 1, type: 'Pemasukan', category: 'Gaji', amount: 8500000, date: '2026-03-01', note: 'Gaji bulanan' },
  { id: 2, type: 'Pengeluaran', category: 'Makan', amount: 550000, date: '2026-03-05', note: 'Belanja bahan makanan' },
  { id: 3, type: 'Pengeluaran', category: 'Transportasi', amount: 320000, date: '2026-03-08', note: 'Bensin dan parkir' }
];

const currency = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0
});

export default function HomePage() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [form, setForm] = useState({
    type: 'Pengeluaran',
    category: '',
    amount: '',
    date: new Date().toISOString().slice(0, 10),
    note: ''
  });

  const summary = useMemo(() => {
    const income = transactions
      .filter((item) => item.type === 'Pemasukan')
      .reduce((acc, item) => acc + item.amount, 0);

    const expense = transactions
      .filter((item) => item.type === 'Pengeluaran')
      .reduce((acc, item) => acc + item.amount, 0);

    return {
      income,
      expense,
      balance: income - expense
    };
  }, [transactions]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const amount = Number(form.amount);
    if (!form.category || !amount || amount <= 0) {
      return;
    }

    setTransactions((prev) => [
      {
        id: Date.now(),
        type: form.type,
        category: form.category,
        amount,
        date: form.date,
        note: form.note.trim()
      },
      ...prev
    ]);

    setForm((prev) => ({ ...prev, category: '', amount: '', note: '' }));
  };

  return (
    <main className="container">
      <header className="hero">
        <h1>Management Keuangan Perorangan</h1>
        <p>Pantau pemasukan, pengeluaran, dan saldo kamu dalam satu halaman.</p>
      </header>

      <section className="summary-grid">
        <article className="card income">
          <h2>Total Pemasukan</h2>
          <p>{currency.format(summary.income)}</p>
        </article>
        <article className="card expense">
          <h2>Total Pengeluaran</h2>
          <p>{currency.format(summary.expense)}</p>
        </article>
        <article className="card balance">
          <h2>Sisa Saldo</h2>
          <p>{currency.format(summary.balance)}</p>
        </article>
      </section>

      <section className="panel">
        <h2>Tambah Transaksi</h2>
        <form onSubmit={handleSubmit} className="transaction-form">
          <label>
            Jenis
            <select value={form.type} onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value }))}>
              <option value="Pemasukan">Pemasukan</option>
              <option value="Pengeluaran">Pengeluaran</option>
            </select>
          </label>

          <label>
            Kategori
            <input
              type="text"
              placeholder="Contoh: Freelance / Tagihan Listrik"
              value={form.category}
              onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
              required
            />
          </label>

          <label>
            Nominal
            <input
              type="number"
              min="1"
              placeholder="50000"
              value={form.amount}
              onChange={(e) => setForm((prev) => ({ ...prev, amount: e.target.value }))}
              required
            />
          </label>

          <label>
            Tanggal
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
              required
            />
          </label>

          <label className="full-width">
            Catatan
            <textarea
              rows="2"
              placeholder="Opsional"
              value={form.note}
              onChange={(e) => setForm((prev) => ({ ...prev, note: e.target.value }))}
            />
          </label>

          <button type="submit" className="button-primary">
            Simpan Transaksi
          </button>
        </form>
      </section>

      <section className="panel">
        <h2>Riwayat Transaksi</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Jenis</th>
                <th>Kategori</th>
                <th>Catatan</th>
                <th className="align-right">Nominal</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((item) => (
                <tr key={item.id}>
                  <td>{item.date}</td>
                  <td>
                    <span className={item.type === 'Pemasukan' ? 'badge income' : 'badge expense'}>{item.type}</span>
                  </td>
                  <td>{item.category}</td>
                  <td>{item.note || '-'}</td>
                  <td className="align-right">{currency.format(item.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
