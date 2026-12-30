import type { Metadata } from 'next';
import { LegalPage } from '../components/Legal';

export const metadata: Metadata = { title: 'Terms of Service', description: 'Staging draft of the ImagingIQ terms overview.' };

export default function Page() {
  return <LegalPage label="Terms of Service" title="Terms draft for review." intro="This is a staging draft. Final acceptable-use, clinical-use, intellectual-property, liability and governing-law language requires management and legal approval." sections={[
    { title: 'Acceptable use', body: ['The final terms should describe lawful use, permitted workflows, prohibited activities and the responsibilities of each customer.'] },
    { title: 'Clinical use', body: ['The public terms should clearly state that AI assistance does not replace qualified clinical judgment and that the approved workflow requires the appropriate human review.'] },
    { title: 'Data and intellectual property', body: ['Ownership, data processing, model inputs, outputs and permitted use require an approved commercial and legal position.'] },
    { title: 'Service terms', body: ['Liability, termination, export, retention, deletion and governing-law clauses are placeholders pending legal review.'] },
  ]} />;
}
