function AdminPlaceholder({ title }) {
  return (
    <section className="admin-placeholder" aria-labelledby="admin-page-title">
      <p className="eyebrow">Administration foundation</p>
      <h1 id="admin-page-title">{title}</h1>
      <p>This route is a placeholder for a future administration module.</p>
      <p className="status-note">
        Any login or access control shown here would be simulated only.
      </p>
    </section>
  )
}

export default AdminPlaceholder
