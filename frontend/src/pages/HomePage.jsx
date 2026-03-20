// ============================================================
// CEYLON TOURS — HomePage v2
// Route: /  (src/pages/HomePage.jsx)
// ============================================================

import Hero from '../components/sections/Hero';
import {
  MarqueeStrip,
  Categories,
  ExperienceStrip,
  Destinations,
  SriLankaBeauty,
  PlannerTeaser,
  Reviews,
} from '../components/sections/Sections';

export default function HomePage() {
  return (
    <>
      {/* 1. Cinematic fullscreen hero with slideshow */}
      <Hero />

      {/* 2. Scrolling destination name marquee */}
      <MarqueeStrip />

      {/* 3. Explore by travel type */}
      <Categories />

      {/* 4. Animated stats counter */}
      <ExperienceStrip />

      {/* 5. Destination grid with filter */}
      <Destinations />

      {/* 6. Sri Lanka beauty editorial section */}
      <SriLankaBeauty />

      {/* 7. AI planner interactive teaser */}
      <PlannerTeaser />

      {/* 8. Traveller reviews */}
      <Reviews />
    </>
  );
}