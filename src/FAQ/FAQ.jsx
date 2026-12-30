import { PiPlusBold } from "react-icons/pi";
import { Btn } from "../components/Parts";
import { Title } from "../components/Motion";

const FAQS = [
  {
    q: "Is Central Avenue ready for possession?",
    a: "Yes. The units are ready, so you can begin your interior work straight away.",
  },
  {
    q: "What parking is available?",
    a: "There are marked bays for cars, a separate zone for two-wheelers and wide lanes to move through. Both owners and visitors can use the parking.",
  },
  {
    q: "What kinds of units can I choose from?",
    a: "Blocks A, B, C and D have units for shops, showrooms, cafés, restaurants, offices, gyms, salons and clinics. Sizes differ from block to block, and each block page lists them.",
  },
  {
    q: "Where exactly is it?",
    a: "Kamal Vihar, Sector 7B, CBD Chowk, Raipur, Chhattisgarh 492001. It is on the main road near the Kamal Vihar entrance and Deopuri.",
  },
  {
    q: "Can I run a restaurant or café here?",
    a: "Yes. The dining zone has commercial kitchen provisions and dedicated outdoor seating areas.",
  },
  {
    q: "How do I check prices or visit the site?",
    a: "Use the contact page or write to Centralavenue637@gmail.com. The office is open Monday to Saturday, 9:30 AM to 6:30 PM.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="sec sec--beige">
      <div className="wrap split split--top">
        <div className="faq__side">
          <Title>Questions people ask us first</Title>
          <p className="lead" data-r>Did not find yours? Send it to us and someone from the sales team will answer.</p>
          <div data-r><Btn to="/contact" variant="btn--ink">Ask a question</Btn></div>
        </div>
        <div className="faq">
          {FAQS.map((item, i) => (
            <details key={item.q} name="faq" open={i === 0}>
              <summary>{item.q}<PiPlusBold aria-hidden="true" /></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
