import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { faqs } from '../../data/faqs'

export default function CommonQuestions() {
  return (
    <section className="container-px py-20">
      <Reveal>
        <h2 className="text-3xl font-bold sm:text-4xl">Common Questions</h2>
      </Reveal>

      <div className="mt-10 max-w-3xl space-y-8">
        {faqs.map((faq, i) => (
          <Reveal key={faq.question} delay={i * 80}>
            <h3 className="text-lg font-semibold text-ink">{faq.question}</h3>
            <p className="mt-2 text-sm leading-relaxed sm:text-base">{faq.answer}</p>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <Button variant="outline" className="mt-10">
          More Questions
        </Button>
      </Reveal>
    </section>
  )
}
