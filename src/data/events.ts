import corporatePhoto from '../assets/corporate-events.jpg';
import eventGathering1 from '../assets/event-gathering-1.jpg';
import eventGuest2 from '../assets/event-tarot-guest-2.png';
import eventTarotSession from '../assets/event-tarot-session.jpg';
import eventDiwaliConclave from '../assets/event-diwali-conclave.jpg';
import eventCorporateAward2 from '../assets/event-corporate-award-2.jpg';

export interface EventGalleryPhoto {
  id: string;
  image: string;
  alt: string;
  title?: string;
  eventCategory?: string;
  tag?: string;
  description?: string;
}

export const eventGalleryPhotos: EventGalleryPhoto[] = [
  {
    id: "event-diwali-conclave",
    image: eventDiwaliConclave,
    alt: "Dr. Srushti Garg Receiving Best Excellence Award 2026 at Diwali Business Conclave"
  },
  {
    id: "event-corporate-award-2",
    image: eventCorporateAward2,
    alt: "Dr. Srushti Garg with Best Excellence Award 2026 — Bespokehealer Tarot Card Reader"
  },
  {
    id: "event-gathering-1",
    image: eventGathering1,
    alt: "Dr. Srushti Garg with Guests at Sacred Gathering & Event"
  },
  {
    id: "event-guest-tarot-2",
    image: eventGuest2,
    alt: "Private Event Tarot Booth and Reading Experience"
  },
  {
    id: "event-tarot-session-live",
    image: eventTarotSession,
    alt: "Dr. Srushti Garg Live Event Tarot Reading Session"
  },
  {
    id: "samarpanam-corporate",
    image: corporatePhoto,
    alt: "National Healthcare Symposium Corporate Speaker"
  }
];
