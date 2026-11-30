export function PageTitle({ title, children }) {
  return (
    <div className="page-title">
      <h1>
        {title}
        <em>.</em>
      </h1>
      <p>{children}</p>
    </div>
  )
}
