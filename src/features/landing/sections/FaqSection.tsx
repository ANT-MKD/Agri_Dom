import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/shared/SectionHeading';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { DEMO_FAQ } from '@/data/mock/demo';

export function FaqSection() {
  const left = DEMO_FAQ.slice(0, 5);
  const right = DEMO_FAQ.slice(5);

  return (
    <section id="faq" className="section-padding bg-base">
      <SectionHeading title="Questions fréquentes" />

      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
        <Accordion type="single" collapsible className="w-full">
          {left.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <Accordion type="single" collapsible className="w-full">
          {right.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <p className="mx-auto mt-10 max-w-5xl text-center text-sm text-muted">
        Besoin de plus de détails ?{' '}
        <Link to={PUBLIC_ROUTES.help} className="font-medium text-accent hover:underline">
          Consulter le centre d&apos;aide
        </Link>
      </p>
    </section>
  );
}
