import Footer from './Footer'

function PageShell({ kicker, title, text, children }) {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">{kicker}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </section>
      <section className="section-shell">{children}</section>
      <Footer />
    </>
  )
}

export default PageShell
