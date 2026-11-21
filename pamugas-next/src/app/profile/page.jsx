
import Link from "next/link";

export default function Home() {
  return (
    <main className="container">
      <nav>
        <h2>MyWebsite</h2>
        <div>
          <Link href="/">Home</Link>
          <Link href="/profile">Profile</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </nav>

      <section className="hero">
        <h1>Welcome to My Website</h1>
        <p>Hello! Welcome to my simple personal website built with Next.js.</p>

        <div className="buttons">
          <Link href="/profile" className="btn">
            View Profile
          </Link>

          <Link href="/contact" className="btn secondary">
            Contact Me
          </Link>
        </div>
      </section>
    </main>
  );
}
