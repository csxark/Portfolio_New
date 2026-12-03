export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="editorial-container flex flex-wrap items-center justify-between gap-4 py-8 px-6 md:px-0">
        <div className="flex items-center gap-2 meta-text">
          <span className="text-[var(--text-secondary)]">Ark Tandon</span>
          <span className="text-[var(--text-muted)]">·</span>
          <span className="text-[var(--text-muted)]">Developer &amp; Open Source Contributor</span>
        </div>
        <div className="flex items-center gap-2 meta-text text-[var(--text-muted)]">
          <span>&copy; {new Date().getFullYear()} Ark Tandon. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
