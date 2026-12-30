import PageHead from '../components/layout/PageHead';
import { mailto } from '../content/site';

const ITEMS = [
  ['Church chairs', 'Comfortable seating for a growing congregation.'],
  ['Passenger bus', 'To bring members and visitors to services and events.'],
  ['Heating and cooling unit', 'So the church is comfortable in every season.'],
  ['Large screen, 100 inches', 'For song lyrics, messages and announcements.'],
  ['Computers for editing', 'For video, graphics and the media team.'],
  ['4K camcorder', 'To record services. We had the Panasonic AG-DVX200 in mind.'],
  ['Photo camera', 'For events and ministry photos. We had the Canon 5D Mark III in mind.'],
  ['Drone', 'For outdoor events. We had the DJI Mavic Pro in mind.'],
  ['Broadcasting package', 'To take our services to television.'],
  ['Event canopies', 'For food bank days and outdoor events in any weather.'],
];

export default function Items() {
  return (
    <>
      <PageHead title="Give equipment" text="New or in good condition, each of these helps us serve better. Choose one and write to us: we will arrange the rest together." image="/media/photos/church-equipment-technology-items-cameras-684a.webp" />
      <section className="wrap pb-20 md:pb-28">
        <ul className="m-0 list-none border-t border-iris-200 p-0">
          {ITEMS.map(([name, text]) => (
            <li key={name} className="grid items-center gap-x-10 gap-y-2 border-b border-iris-200 py-6 md:grid-cols-[1fr_1.3fr_auto]">
              <h2 className="font-display text-[1.65rem] font-bold leading-tight">{name}</h2>
              <p className="m-0 text-ink-soft">{text}</p>
              <a className="btn-soft mt-2 justify-self-start !px-6 !py-3 md:mt-0" href={mailto(`Equipment gift: ${name}`, `Hello,\n\nI would like to help with: ${name}.\n\nI can give:\nName:\nPhone:\n`)}>
                Offer this<span className="sr-only">: {name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
