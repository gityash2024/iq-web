import { Crumb } from '../components/Elements';
import { Library } from '../components/Library';
import { NewsletterForm } from '../components/Forms';
export const metadata = {
  title: 'Insights',
  description: 'Research notes on explainability, responsible AI and clinical workflows.',
};
export default function Insights() {
  return (
    <>
      <div className="wrap">
        <Crumb title="Insights" />
        <div className="index-heading">
          <h1>Insights</h1>
          <p>
            Research notes and practical guides on explainable AI, responsible deployment and everyday
            clinical work.
          </p>
        </div>
        <Library />
      </div>
      <section className="wrap call">
        <div>
          <h2>Monthly research notes</h2>
          <p>Get the next article in your inbox.</p>
        </div>
        <NewsletterForm />
      </section>
    </>
  );
}
