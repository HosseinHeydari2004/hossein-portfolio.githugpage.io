import WritingLink from '../components/WritingLink'

export default function Writing() {
  return (
    <section className="page container">
      <header className="page-heading">
        <h1>Writing<span>.</span></h1>
        <p>Technical notes from machine learning and AI engineering projects.</p>
      </header>
      <WritingLink level="h2" />
    </section>
  )
}
