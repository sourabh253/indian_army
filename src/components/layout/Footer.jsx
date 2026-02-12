const Footer = () => {
  return (
    <footer className="border-t border-sand/20 bg-[#14140f]/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs tracking-[0.35em] text-sand/60 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Indian Army Readiness Demo</p>
        <p className="uppercase">Integrity · Service · Excellence</p>
      </div>
    </footer>
  )
}

export default Footer
