export const metadata = {
  title: "BC ERA Docs",
  description: "BC ERA documentation",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}