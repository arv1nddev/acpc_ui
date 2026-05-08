import "./globals.css";

export const metadata = {
  title: "ACPC Sarthi - Admissions Companion",
  description: "RAG based chatbot for ACPC admissions",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
