export function Brand({ messages }) {
  return (
    <a href="#top" className="brand">
      <img src={import.meta.env.BASE_URL + 'favicon.svg'} alt="" width="36" height="36" />
      <span>{messages.brand}</span>
    </a>
  )
}
