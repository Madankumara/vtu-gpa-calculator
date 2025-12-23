export default function Header({ title, subtitle }) {
  return (
    <header
      className="
        bg-bg-light dark:bg-bg-dark
        border-b border-slate-200 dark:border-slate-800
        bg-gradient-to-r 
        from-primary-500/10 to-primary-700/10
        dark:from-primary-500/20 dark:to-primary-700/20
        px-6 py-5 text-center
      "
    >
      <h1 className="text-3xl md:text-4xl font-extrabold text-text-light dark:text-text-dark">
        {title}
      </h1>

      {subtitle && (
        <p className="text-sm mt-1.5 text-slate-600 dark:text-slate-400">
          {subtitle}
        </p>
      )}
    </header>
  )
}
