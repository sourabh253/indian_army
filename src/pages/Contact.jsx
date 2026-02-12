const Contact = () => {
  return (
    <div className="grid gap-8 md:grid-cols-[2fr_3fr]">
      <section className="military-panel rounded-3xl border border-sand/30 p-6">
        <p className="text-xs uppercase tracking-[0.4em] text-sand/60">Command Desk</p>
        <h1 className="font-display text-3xl">Contact</h1>
        <p className="mt-3 text-sm text-sand/70">
          This demo is offline, yet the layout mimics Division HQ desks. Replace the form routing with secure
          APIs before production.
        </p>
        <div className="mt-5 text-sm text-sand/70">
          <p>Southern Command HQ, Pune</p>
          <p>hotline: +91-020-000-0000</p>
          <p>opsgrid@indianarmy.in</p>
        </div>
      </section>
      <form className="military-panel rounded-3xl border border-sand/30 p-6 space-y-4">
        <div>
          <label className="text-xs uppercase tracking-[0.3em] text-sand/60">Name</label>
          <input className="mt-2 w-full rounded border border-sand/25 bg-transparent px-3 py-2 text-white" />
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.3em] text-sand/60">Email</label>
          <input className="mt-2 w-full rounded border border-sand/25 bg-transparent px-3 py-2 text-white" />
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.3em] text-sand/60">Message</label>
          <textarea className="mt-2 h-32 w-full rounded border border-sand/25 bg-transparent px-3 py-2 text-white" />
        </div>
        <button
          type="button"
          className="rounded border border-saffron/70 bg-saffron/20 px-4 py-3 text-xs uppercase tracking-[0.4em] text-saffron"
        >
          Simulate Dispatch
        </button>
      </form>
    </div>
  )
}

export default Contact
