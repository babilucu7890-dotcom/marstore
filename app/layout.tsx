export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body style={{ background: "#0F0F0F", color: "white" }}>
        {children}
      </body>
    </html>
  );
}
