
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "My Website",
  description: "My personal website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav className="navbar">
            <h2>MyWebsite</h2>

            <div className="nav-links">
              <Link href="/">Home</Link>
              <Link href="/profile">Profile</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </nav>
        </header>

        <main className="main-content">
          {children}
        </main>

        <footer>
          <p>© 2026 MyWebsite. All Rights Reserved.</p>
        </footer>
      </body>
    </html>
  );
}
