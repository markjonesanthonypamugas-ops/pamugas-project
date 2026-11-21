
import Link from "next/link";

export default function Profile() {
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

      <section className="card">
        <div className="avatar">👤</div>

        <h1>My Profile</h1>

        <p><strong>Name:</strong> Your Name</p>
        <p><strong>Age:</strong> 20</p>
        <p><strong>Address:</strong> Philippines</p>
        <p><strong>Hobby:</strong> Coding and Gaming</p>
        <p><strong>About Me:</strong> I am learning web development using Next.js.</p>
      </section>
    </main>
  );
}
