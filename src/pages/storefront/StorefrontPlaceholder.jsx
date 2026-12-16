function StorefrontPlaceholder({ title, description }) {
  return (
    <section className="foundation-placeholder" aria-labelledby="page-title">
      <p className="eyebrow">Project foundation</p>
      <h1 id="page-title">{title}</h1>
      <p>{description}</p>
      <p className="status-note">
        This route is a placeholder. The feature is not implemented yet.
      </p>
    </section>
  )
}

export default StorefrontPlaceholder
