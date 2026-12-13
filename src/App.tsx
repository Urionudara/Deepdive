import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroFlashlight } from './components/HeroFlashlight';
import { ExpeditionsSection } from './components/ExpeditionsSection';
import { CoursesSection } from './components/CoursesSection';
import { DiveSitesSection } from './components/DiveSitesSection';
import { StandardsAndConservation } from './components/StandardsAndConservation';
import { GalleryAndLogs } from './components/GalleryAndLogs';
import { ReviewsAndFaq } from './components/ReviewsAndFaq';
import { Footer } from './components/Footer';
import { BookingDrawer, BookingItem } from './components/BookingDrawer';
import { SearchModal } from './components/SearchModal';
import {
  EXPEDITIONS,
  Expedition,
  CourseStage,
  DiveSite,
} from './data/diveData';

export default function App() {
  const [bookingItems, setBookingItems] = useState<BookingItem[]>([
    {
      id: EXPEDITIONS[0].id,
      title: EXPEDITIONS[0].title,
      subtitle: `${EXPEDITIONS[0].location} · ${EXPEDITIONS[0].depthRange}`,
      unitPriceAud: EXPEDITIONS[0].priceAud,
      divers: 2,
      kind: 'expedition',
    },
  ]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const upsertItem = (newItem: Omit<BookingItem, 'divers'>) => {
    setBookingItems((prev) => {
      const existing = prev.find((i) => i.id === newItem.id);
      if (existing) {
        return prev.map((i) =>
          i.id === newItem.id
            ? { ...i, divers: Math.min(8, i.divers + 1) }
            : i
        );
      }
      return [...prev, { ...newItem, divers: 1 }];
    });
    setIsBookingOpen(true);
  };

  const handleReserveExpedition = (exp: Expedition) => {
    upsertItem({
      id: exp.id,
      title: exp.title,
      subtitle: `${exp.location} · ${exp.depthRange}`,
      unitPriceAud: exp.priceAud,
      kind: 'expedition',
    });
  };

  const handleReserveCourse = (course: CourseStage, cohortIndex = 0) => {
    const cohort = course.cohorts[cohortIndex] || course.cohorts[0];
    upsertItem({
      id: `${course.id}-${cohort.date}`,
      title: `${course.title} Certification`,
      subtitle: `${cohort.date} · ${cohort.location}`,
      unitPriceAud: course.priceAud,
      kind: 'course',
    });
  };

  const handleBookSite = (site: DiveSite) => {
    upsertItem({
      id: `site-${site.id}`,
      title: `${site.name} Charter`,
      subtitle: `${site.region} · Vis ${site.visibility}`,
      unitPriceAud: site.id === 'ribbon-reefs' ? 560 : 480,
      kind: 'site',
    });
  };

  const handleUpdateDivers = (id: string, delta: number) => {
    setBookingItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextDivers = Math.max(1, Math.min(8, item.divers + delta));
        return { ...item, divers: nextDivers };
      })
    );
  };

  const handleRemoveItem = (id: string) => {
    setBookingItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddDefaultExpedition = (expeditionId: string) => {
    const found = EXPEDITIONS.find((e) => e.id === expeditionId);
    if (!found) return;
    handleReserveExpedition(found);
  };

  const totalBagCount = bookingItems.reduce((sum, i) => sum + i.divers, 0);

  return (
    <div className="min-h-screen bg-[#020C1B] text-[#F8F9FA] overflow-x-hidden">
      <Navbar
        bagCount={totalBagCount}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      <main>
        <HeroFlashlight />

        <ExpeditionsSection onReserveExpedition={handleReserveExpedition} />

        <CoursesSection onReserveCourse={handleReserveCourse} />

        <DiveSitesSection onBookSite={handleBookSite} />

        <StandardsAndConservation onOpenBooking={() => setIsBookingOpen(true)} />

        <GalleryAndLogs />

        <ReviewsAndFaq />
      </main>

      <Footer onOpenBooking={() => setIsBookingOpen(true)} />

      <BookingDrawer
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        items={bookingItems}
        onUpdateDivers={handleUpdateDivers}
        onRemoveItem={handleRemoveItem}
        onAddDefaultExpedition={handleAddDefaultExpedition}
        onClearItems={() => setBookingItems([])}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectExpedition={handleReserveExpedition}
        onSelectCourse={(course) => handleReserveCourse(course, 0)}
      />
    </div>
  );
}
