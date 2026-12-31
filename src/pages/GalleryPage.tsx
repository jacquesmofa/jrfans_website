import PageHead from '../components/layout/PageHead';
import Gallery from '../components/ui/Gallery';

export default function GalleryPage() {
  return (
    <>
      <PageHead title="Life in our church" text="Worship, prayer, candles, birthdays, good food and new babies: moments from our life together. Tap a photo to see it large." image="/media/church/worship-01.webp" focus="55% 40%" />
      <section className="wrap pb-20 pt-4 md:pb-32">
        <Gallery />
      </section>
    </>
  );
}
