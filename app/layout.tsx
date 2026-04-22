import type {Metadata} from 'next';
import { Epilogue, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css'; // Global styles

const epilogue = Epilogue({
  subsets: ['latin'],
  variable: '--font-headline',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MOODCLASE | Tu Diario Etéreo',
  description: 'Registra tu energía diaria y preserva tus momentos.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="es" className={`${epilogue.variable} ${plusJakartaSans.variable}`}>
      <body suppressHydrationWarning className="bg-background text-on-background font-body antialiased selection:bg-primary/30 min-h-screen">
        {children}
      </body>
    </html>
  );
}
