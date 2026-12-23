import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-slate-200">
      <nav
        aria-label="Điều hướng chính"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
      >
        <Link href="/" className="font-bold tracking-tight">
          Next.js Starter
        </Link>
        <Link href="/" className="text-sm text-slate-600 hover:text-slate-950">
          Trang chủ
        </Link>
      </nav>
    </header>
  );
}
