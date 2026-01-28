import "./globals.css";

export const metadata = {
  title: "Aura Chat | Premium Real-time Messaging",
  description: "Experience the next level of secure, real-time communication.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
