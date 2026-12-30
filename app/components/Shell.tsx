import { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { Assistant } from './Assistant';
import { Motion } from './Motion';
import { ScrollToTop } from './ScrollToTop';
import './corporate.css';
export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="staging-banner"><span>Staging preview</span><p>Illustrative content for management review</p></div>
      <ScrollToTop />
      <div id="top" />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <Assistant />
      <Motion />
    </>
  );
}
