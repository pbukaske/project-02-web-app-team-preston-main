
import "./globals.css"; 
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="dark" lang="en">
      <body>
        <div className="bg-white dark:bg-black">
        {children}
        </div>
      </body>
    </html>
  );
}
