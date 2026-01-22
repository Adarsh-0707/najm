export default function SectionWrapper({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 px-4 sm:px-6 lg:px-8 py-16 sm:py-20 ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl">
        {(eyebrow || title || subtitle) && (
          <div className="mb-10">
            {eyebrow && (
              <p className="text-xs font-semibold tracking-widest text-gold uppercase">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 max-w-3xl text-slate-600 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {children}
      </div>
    </section>
  );
}
