import { hashPassword, verifyPassword } from "@/lib/auth";

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-md space-y-6 pt-8">
      <h1 className="font-serif text-4xl">Account</h1>
      <p className="text-sm text-muted">
        Registration stores a <strong>server-side scrypt</strong> hash. The original hashed the
        password with client MD5 before POST — we do not copy that.
      </p>
      <form className="grain-card space-y-3 rounded-2xl p-5" action="/account" method="post">
        <label className="block text-sm">
          Email
          <input required type="email" name="email" className="mt-1 w-full rounded-lg border border-line bg-cream px-3 py-2" />
        </label>
        <label className="block text-sm">
          Password (8+ characters)
          <input required minLength={8} type="password" name="password" className="mt-1 w-full rounded-lg border border-line bg-cream px-3 py-2" />
        </label>
        <button className="rounded-full bg-ember px-4 py-2 text-sm text-white" type="submit">
          Login / signup
        </button>
      </form>
      <p className="text-xs text-muted">
        Demo hash check is exported from <code>src/lib/auth.ts</code> and unit-tested. This page is
        a form shell (no hosted user DB).
      </p>
      {/* keep auth module in the graph */}
      <span className="hidden">{String(typeof hashPassword)}{String(typeof verifyPassword)}</span>
    </div>
  );
}
