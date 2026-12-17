type SectionStubProps = {
  id: string
  title: string
  body: string
}

export function SectionStub({ id, title, body }: SectionStubProps) {
  return (
    <section className="section-stub" id={id}>
      <div className="section-stub__inner">
        <p className="section-stub__eyebrow">{title}</p>
        <h2 className="section-stub__title">{title}</h2>
        <p className="section-stub__body">{body}</p>
      </div>
    </section>
  )
}
