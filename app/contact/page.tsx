import Image from 'next/image';
import { Crumb } from '../components/Elements';
import { DemoForm } from '../components/Forms';
import { Mail, Phone, MessagesSquare, Newspaper, MapPin, Clock3 } from 'lucide-react';
export const metadata = { title: 'Contact', description: 'Request a demo or talk to ImagingIQ.' };
const channels = [
  ['General', 'hello@imagingiq.ai', Mail],
  ['Phone', '+91 98765 43210', Phone],
  ['Sales', 'sales@imagingiq.ai', MessagesSquare],
  ['Press', 'press@imagingiq.ai', Newspaper],
] as const;
export default function Contact() {
  return (
    <div className="wrap">
      <Crumb title="Contact" />
      <div className="pair form-section contact">
        <div>
          <h1>Talk to our team</h1>
          <p>
            Request a demo, discuss a pilot or share a research question. A member of our team will reply
            within two business days.
          </p>
          <figure className="contact-visual"><Image src="/studio/contact/contact-hero.png" alt="Soft translucent speech bubbles and an envelope representing conversation with ImagingIQ" width={1752} height={897} priority /></figure>
          <div className="channels">
            {channels.map(([title, text, I]) => (
              <a key={title} href={title === 'Phone' ? 'tel:+919876543210' : 'mailto:' + text}>
                <I />
                <span>
                  {title}
                  <strong>{text}</strong>
                </span>
              </a>
            ))}
          </div>
          <div className="location">
            <MapPin />
            <p>
              403, 4th Floor, Picasso Center, Sector 61, Gurugram, Haryana 122011,
              India
            </p>
            <Clock3 />
            <p>Mon – Fri · 9 AM – 6 PM IST</p>
          </div>
        </div>
        <DemoForm />
      </div>
    </div>
  );
}
