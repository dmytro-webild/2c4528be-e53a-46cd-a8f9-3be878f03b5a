"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Shield, Sparkles, Zap } from "lucide-react";

export default function LandingPage() {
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
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#features",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="DetailPro Mobile"
      button={{
        text: "Book Now",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Premium Mobile Detailing At Your Doorstep"
      description="We bring professional-grade car care directly to your home or office. Experience a showroom shine without the wait."
      tag="Your Local Mobile Detailers"
      buttons={[
        {
          text: "Book Service",
          href: "#contact",
        },
        {
          text: "View Packages",
          href: "#pricing",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-vertical-shot-old-car-front-side_181624-25330.jpg?_wi=1",
          imageAlt: "Exterior wash",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/mid-adult-mechanic-cleaning-repaired-car-tire-with-cloth-workshop_637285-7624.jpg?_wi=1",
          imageAlt: "Equipment setup",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-washing-his-car-garage_1157-26072.jpg?_wi=1",
          imageAlt: "Interior cleaning",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-cleaning-car-exterior_23-2148194110.jpg",
          imageAlt: "Waxing shine",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/everyday-bath-utensils-dark-marble-background_58702-17754.jpg",
          imageAlt: "Cleaning supplies",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/headlights-lamp-car_1203-7807.jpg",
          imageAlt: "Finished shine",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="Mastering the Art of Car Care"
      description="We are passionate detailers dedicated to restoring your vehicle's beauty. Our team uses premium products to ensure your car looks as good as new."
      metrics={[
        {
          value: "1000+",
          title: "Cars Detailed",
        },
        {
          value: "500+",
          title: "Happy Clients",
        },
        {
          value: "5",
          title: "Years Experience",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/man-white-shirt-wipes-car-car-wash_1157-27343.jpg"
      imageAlt="Technician working"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Exterior Wash",
          description: "Hand wash with premium foam to prevent scratches.",
          icon: Sparkles,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/young-groomed-man-is-washing-his-own-car-car-washing-station_613910-21477.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-car-washing-service_23-2149212213.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-vertical-shot-old-car-front-side_181624-25330.jpg?_wi=2",
          imageAlt: "exterior wash foam spray",
        },
        {
          title: "Interior Deep Clean",
          description: "Full steam clean and vacuum for upholstery.",
          icon: Zap,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/still-life-cleaning-tools_23-2150552293.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/man-servant-cleaning-house_23-2149587682.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/mid-adult-mechanic-cleaning-repaired-car-tire-with-cloth-workshop_637285-7624.jpg?_wi=2",
          imageAlt: "exterior wash foam spray",
        },
        {
          title: "Wheel Detailing",
          description: "Deep cleaning and shining of tires and rims.",
          icon: Shield,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-young-female-mechanic-working_23-2148327575.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/car-mechanic-changing-wheels-car_1303-26657.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/man-washing-his-car-garage_1157-26072.jpg?_wi=2",
          imageAlt: "exterior wash foam spray",
        },
      ]}
      title="Comprehensive Care Services"
      description="Professional detailing solutions tailored to your specific needs."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "basic",
          badge: "Express",
          price: "$89",
          subtitle: "Perfect for quick refreshes",
          features: [
            "Exterior hand wash",
            "Tire shine",
            "Glass cleaning",
          ],
          buttons: [
            {
              text: "Select",
              href: "#contact",
            },
          ],
        },
        {
          id: "pro",
          badge: "Popular",
          price: "$189",
          subtitle: "Complete shine solution",
          features: [
            "Everything in Express",
            "Interior vacuuming",
            "Wax protection",
            "Leather conditioning",
          ],
          buttons: [
            {
              text: "Select",
              href: "#contact",
            },
          ],
        },
        {
          id: "premium",
          badge: "Ultimate",
          price: "$289",
          subtitle: "Showroom quality detailing",
          features: [
            "Everything in Popular",
            "Steam clean",
            "Engine bay wash",
            "Paint sealant",
          ],
          buttons: [
            {
              text: "Select",
              href: "#contact",
            },
          ],
        },
      ]}
      title="Transparent Detailing Packages"
      description="Simple, straightforward pricing to match your vehicle's needs."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "99.9%",
          title: "Dirt Removal",
          description: "Advanced foam technology",
          imageSrc: "http://img.b2bpic.net/free-photo/interior-direction-speed-panel-car_114579-4067.jpg",
        },
        {
          id: "m2",
          value: "100%",
          title: "Customer Satisfaction",
          description: "Unmatched service quality",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-automobile-mechanic-composition_23-2147881304.jpg",
        },
        {
          id: "m3",
          value: "100%",
          title: "Paint Protection",
          description: "Safe for all finishes",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193558.jpg",
        },
      ]}
      title="Quality That Speaks Volumes"
      description="Precision performance across every stage of the process."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          date: "Jan 2025",
          title: "Showroom Shine",
          quote: "My car hasn't looked this good since I bought it. Amazing service!",
          tag: "5 Stars",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-trans-man-working-as-waiter_23-2149409815.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/car-being-taking-care-workshop_23-2149580607.jpg",
        },
        {
          id: "2",
          name: "Mike R.",
          date: "Dec 2024",
          title: "Very Convenient",
          quote: "Coming to my office was a game changer. Very professional.",
          tag: "5 Stars",
          avatarSrc: "http://img.b2bpic.net/free-photo/stylish-elegant-woman-car-salon_1157-31957.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-driving-modern-car_651396-2412.jpg",
        },
        {
          id: "3",
          name: "Elena K.",
          date: "Nov 2024",
          title: "Excellent Detailer",
          quote: "DetailPro exceeded my expectations. Attention to detail is incredible.",
          tag: "5 Stars",
          avatarSrc: "http://img.b2bpic.net/free-photo/happy-man-inspecting-his-new-car_23-2148384946.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/men-posing-car-cabin-car-dealership_651396-1169.jpg",
        },
        {
          id: "4",
          name: "David W.",
          date: "Oct 2024",
          title: "Fast and Reliable",
          quote: "Great service at a fair price. Will definitely use again.",
          tag: "5 Stars",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-woman-showing-double-thumbs-up-blouse-cardigan-looking-merry-front-view_176474-109580.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-traveling-with-car_23-2148518207.jpg",
        },
        {
          id: "5",
          name: "Lisa B.",
          date: "Sep 2024",
          title: "Best in Town",
          quote: "So happy I found this service. My car is pristine.",
          tag: "5 Stars",
          avatarSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-smiling-brunette-asian-woman-sitting-with-graphic-pen-looking-happy-drawing_1258-199033.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-green-eyed-brunette-woman-hair-band-white-t-shirt-against-wall-windows-cacti_197531-17042.jpg",
        },
      ]}
      title="Loved By Our Customers"
      description="Hear what our happy clients have to say."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Do you need access to water or electricity?",
          content: "No, we are fully equipped with water and power to service your vehicle anywhere.",
        },
        {
          id: "2",
          title: "How long does a detailing appointment take?",
          content: "Typically 1-3 hours depending on the package and vehicle condition.",
        },
        {
          id: "3",
          title: "Can you work at my apartment or office?",
          content: "Yes, as long as we have sufficient space to work, we can service your car almost anywhere.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Answers to commonly asked questions about our mobile detailing service."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "rotated-rays-animated",
      }}
      text="Ready to get a pristine shine at your location? Book your appointment today."
      buttons={[
        {
          text: "Book Now",
          href: "tel:5550123456",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="DetailPro Mobile"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Services",
              href: "#features",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
