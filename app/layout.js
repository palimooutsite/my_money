import './globals.css';

export const metadata = {
  title: 'My Money | Management Keuangan Pribadi',
  description: 'Aplikasi sederhana untuk mengelola pemasukan dan pengeluaran pribadi.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
