export default function Home() {
  return (
    <main className="page">
      <section className="card" aria-label="Hosting status">
        <div className="status-badge" role="status">
          <span className="status-dot" aria-hidden="true" />
          <span>Website is Live</span>
        </div>

        <h1 className="heading">Hello, World!</h1>
        <p className="subtitle">My portfolio website is coming soon.</p>

        <footer className="footer">
          <span className="domain">gangadharneelam.com</span>
        </footer>
      </section>
    </main>
  );
}
