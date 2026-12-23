import Image from 'next/image';
import { ButtonLink, Intro } from './components/Elements';
export default function NotFound() {
  return (
    <Intro
      label="Error 404"
      title="Page not found"
      description="The address may have changed. Explore ImagingIQ or get in touch for help."
      art={
        <Image
          width={1254}
          height={1254}
          loading="eager"
          className="lost"
          src="/studio/brain.webp"
          alt=""
        />
      }
    >
      <ButtonLink href="/">Go home</ButtonLink>
      <ButtonLink href="/contact/" variant="secondary">
        Contact us
      </ButtonLink>
    </Intro>
  );
}
