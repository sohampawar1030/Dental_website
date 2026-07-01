import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What does an Oral and Maxillofacial Surgeon do?',
    answer: 'An Oral and Maxillofacial Surgeon specializes in treating diseases, injuries, and defects in the head, neck, face, jaws, and the hard and soft tissues of the oral and maxillofacial region.',
  },
  {
    question: 'What treatments are offered by Dr. Akanksha Auti?',
    answer: 'Dr. Akanksha Auti offers a range of treatments including dental implants, wisdom tooth removal, jaw correction, facial trauma treatment, and cosmetic dentistry.',
  },
  {
    question: 'Are dental implants safe?',
    answer: 'Yes, dental implants are a safe and highly successful solution for missing teeth when performed by a qualified specialist like Dr. Akanksha Auti.',
  },
  {
    question: 'How long does dental implant treatment take?',
    answer: 'The timeline varies depending on the patient\'s healing process and whether bone grafting is needed, but typically takes a few months from implant placement to the final crown.',
  },
  {
    question: 'Is wisdom tooth removal painful?',
    answer: 'With advanced anesthesia and modern surgical techniques, wisdom tooth removal is a comfortable and pain-free procedure.',
  },
  {
    question: 'When should someone visit a dental surgeon?',
    answer: 'You should visit a dental surgeon for issues like impacted wisdom teeth, missing teeth requiring implants, jaw pain, facial trauma, or complex oral infections.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative mx-auto max-w-4xl px-6 py-28 md:px-10" id="faq">
      <div className="reveal text-center">
        <p className="eyebrow">Frequently Asked</p>
        <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold text-foreground">
          Everything you might <em className="italic text-gradient-blue not-italic-fix">wonder.</em>
        </h2>
      </div>
      <div className="reveal mt-12 space-y-3">
        {faqs.map((faq, idx) => (
          <div key={idx} className="rounded-2xl border border-border/60 bg-card/50 px-6 backdrop-blur">
            <h3 className="flex">
              <button 
                type="button" 
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                className="flex flex-1 items-center justify-between font-medium transition-all py-5 text-left font-display text-lg hover:no-underline text-foreground"
              >
                {faq.question}
                <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${openIndex === idx ? 'rotate-180' : ''}`} />
              </button>
            </h3>
            {openIndex === idx && (
              <div className="pb-5 pt-0 text-muted-foreground leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
