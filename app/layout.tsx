import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dhanush A | Data Scientist & ML Engineer",
  description: "M.Sc. Data Science graduate skilled in Python, Machine Learning, NLP, and AI — building intelligent systems that solve real-world problems.",
  keywords: ["Data Scientist", "Machine Learning", "Python", "NLP", "AI", "Data Analyst", "Chennai"],
  authors: [{ name: "Dhanush A" }],
  openGraph: {
    title: "Dhanush A | Data Scientist & ML Engineer",
    description: "M.Sc. Data Science graduate specializing in ML, NLP, and computer vision.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
