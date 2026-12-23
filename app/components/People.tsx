import Image from 'next/image';
import { team } from '../data/site';
const portraits = [0, 4, 3, 6, 9, 10, 11, 2, 12, 13, 7, 8, 14, 1, 15, 16, 5, 17, 18];
export function Person({ index }: { index: number }) {
  const person = team[index],
    id = portraits[index],
    slot = id % 9;
  const hasPortrait = 'image' in person;
  return (
    <article className="person">
      <div className={`portrait${hasPortrait ? ' portrait-photo' : ''}`}>
        <Image
          width={1254}
          height={1254}
          src={hasPortrait ? person.image : id >= 9 ? '/studio/people-b.webp' : '/studio/people-a.webp'}
          alt={person.name}
          loading="eager"
          style={
            hasPortrait
              ? undefined
              : {
                  left: -(slot % 3) * 100 + '%',
                  top: -Math.floor(slot / 3) * 100 + '%',
                  transformOrigin:
                    (((slot % 3) + 0.5) * 100) / 3 + '% ' + ((Math.floor(slot / 3) + 0.5) * 100) / 3 + '%',
                }
          }
        />
      </div>
      <div>
        <h3>{person.name}</h3>
        <p>{person.role}</p>
      </div>
    </article>
  );
}
export function Leadership() {
  return (
    <div className="leaders">
      {[0, 13].map((index) => {
        const person = team[index];
        const image = 'image' in person ? person.image : '/studio/people-a.webp';
        const bio = 'bio' in person ? person.bio : '';
        return (
          <article className="leader-profile" key={person.name}>
            <div className="leader-profile-portrait">
              <Image src={image} alt={person.name} width={420} height={420} />
            </div>
            <div className="leader-profile-copy">
              <p className="leader-profile-role">{person.role}</p>
              <h2>{person.name}</h2>
              <p className="leader-profile-summary">{bio.split('. ').slice(0, 2).join('. ')}.</p>
              <details>
                <summary>Read full profile</summary>
                <p>{bio}</p>
              </details>
            </div>
          </article>
        );
      })}
    </div>
  );
}
export function PortraitNote() {
  return (
    <small className="portrait-note">
      Leadership portraits and biographies provided by ImagingIQ.
    </small>
  );
}
