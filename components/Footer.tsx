export default function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 py-10 text-center text-sm text-muted">
      <p>Built for SDE Intern Assessment · Static Directory · {new Date().getFullYear()}</p>
      <p className="mt-2">Data is sample only. Deploy on Vercel easily.</p>
    </footer>
  );
}
