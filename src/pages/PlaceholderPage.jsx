import PageMetadata from '../components/ui/PageMetadata.jsx'

function PlaceholderPage({ eyebrow, title, description }) {
  return (
    <>
      <PageMetadata
        title={`${title} | Horizon Travel`}
        description={description}
      />
      <section className="max-w-3xl py-10 sm:py-16">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink">
          {eyebrow}
        </p>
        <h1 className="mb-6 font-display text-5xl leading-[1.08] tracking-tight text-forest sm:text-7xl">
          {title}
        </h1>
        <p className="max-w-xl text-base leading-7 text-ink/65 sm:text-lg sm:leading-8">
          {description}
        </p>
      </section>
    </>
  )
}

export default PlaceholderPage
