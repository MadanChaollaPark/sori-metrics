export default function ContactPage() {
  return (
    <div className="mx-auto max-w-lg space-y-4 pt-6">
      <h1 className="font-serif text-4xl">Contact</h1>
      <p className="text-sm text-muted">
        Personal project. Read transparency first. Non-organic views are retired — do not ask to
        restore them.
      </p>
      <form className="grain-card space-y-3 rounded-2xl p-5" method="post" action="/contact">
        <label className="block text-sm">
          Subject
          <select name="subject" required className="mt-1 w-full rounded-lg border border-line bg-cream px-2 py-2">
            <option value="">Select…</option>
            <option value="request">Request addition / change</option>
            <option value="inquiry">Question</option>
            <option value="report">Report incorrect information</option>
            <option value="download">Database download</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label className="block text-sm">
          Email (optional)
          <input type="email" name="email" className="mt-1 w-full rounded-lg border border-line bg-cream px-2 py-2" />
        </label>
        <label className="block text-sm">
          Message
          <textarea name="message" required rows={6} className="mt-1 w-full rounded-lg border border-line bg-cream px-2 py-2" />
        </label>
        <button className="rounded-full bg-ember px-4 py-2 text-sm text-white">Send</button>
      </form>
    </div>
  );
}
