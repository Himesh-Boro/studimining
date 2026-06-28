import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata = {
  title: 'StudiMining — AI-Powered Study Assistant',
  description:
    'Upload your syllabus and get important questions, high-scoring topics, and smart flashcards powered by AI.',
  keywords: ['study assistant', 'AI', 'syllabus', 'flashcards', 'exam prep'],
  openGraph: {
    title: 'StudiMining',
    description: 'AI-powered exam preparation from your syllabus',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={outfit.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
