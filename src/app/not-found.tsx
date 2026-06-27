import Link from "next/link"

export default function NotFound() {
  return (
    <div className="grid-pattern min-h-screen flex items-center justify-center px-4">
      <div className="max-w-lg text-center">
        <div className="text-8xl font-bold text-primary font-mono mb-4">404</div>
        <div className="terminal-prompt text-xl text-muted-foreground mb-2">
          command not found
        </div>
        <p className="text-muted-foreground mb-8">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity font-mono"
        >
          cd ~/portfolio
        </Link>
      </div>
    </div>
  )
}
