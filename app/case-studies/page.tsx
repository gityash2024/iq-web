import { Crumb, Cta } from '../components/Elements';
import { Library } from '../components/Library';
export const metadata = {
  title: 'Case studies',
  description: 'Explore how clinical teams use explainable imaging AI.',
};
export default function Cases() {
  return (
    <>
      <div className="wrap">
        <Crumb title="Case studies" />
        <div className="index-heading">
          <h1>Case studies</h1>
          <p>
            How clinical teams use ImagingIQ to prioritize worklists, review findings and track changes
            across scans.
          </p>
        </div>
        <Library clinical />
      </div>
      <Cta
        title="Where would you start?"
        body="Tell us about your modality mix and the evidence your clinicians need."
      />
    </>
  );
}
