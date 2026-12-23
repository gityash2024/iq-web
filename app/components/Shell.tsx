import { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { Assistant } from './Assistant';
import { Motion } from './Motion';
import { ScrollToTop } from './ScrollToTop';
export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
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
