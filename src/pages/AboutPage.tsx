"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function AboutPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="largeSizeMediumTitles"
        background="grid"
        cardStyle="subtle-shadow"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
        <NavbarLayoutFloatingInline
          navItems={[
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
          ]}
          brandName="WEC Mobile Detailing"
          button={{ text: "Book Now", href: "/#contact" }}
        />
        <MetricSplitMediaAbout
          useInvertedBackground={true}
          title="Meet the Founder: Haeger"
          description="Haeger is the visionary behind WEC Mobile Detailing. With years of experience and a relentless pursuit of perfection, Haeger brings high-end detailing directly to your driveway, ensuring every vehicle gets personalized care and attention to detail."
          metrics={[
            { value: "5+", title: "Years Experience" },
            { value: "100%", title: "Dedication" },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/man-white-shirt-wipes-car-car-wash_1157-27343.jpg?_wi=2"
          imageAlt="Haeger Detailing"
        />
        <FooterBaseCard
          logoText="WEC Mobile Detailing"
          columns={[
            { title: "Navigation", items: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }] },
          ]}
        />
      </ReactLenis>
    </ThemeProvider>
  );
}