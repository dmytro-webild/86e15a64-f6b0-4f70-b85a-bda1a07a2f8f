"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import { CheckCircle, Clock, Shield, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSmallSizeLargeTitles"
        background="fluid"
        cardStyle="solid"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "What We Build",          id: "what-we-build"},
        {
          name: "Animated Content",          id: "animated-content"},
        {
          name: "How We Work",          id: "how-we-work"},
        {
          name: "Book a Strategy Call",          id: "contact"},
      ]}
      brandName="Atlas Leads"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      title="We Turn Clicks Into Clients."
      description="Web design, SEO, lead generation, and automation for home services businesses. Scale your business, not your headcount."
      background={{ variant: "animated-grid" }}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CzJFKgnJ7vK4pvwNDIZ7mVMaCe/explainer-video-creative-card-1778093971451-6aa1cd89.png?_wi=1"
      imageAlt="We Turn Clicks Into Clients"
      mediaAnimation="blur-reveal"
      buttons={[
        {
          text: "Book a Strategy Call",          href: "#contact"},
        {
          text: "See Our Work",          href: "#what-we-build"},
      ]}
    />
  </div>

  <div id="what-we-build" data-section="what-we-build">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",          title: "Web Design",          subtitle: "High performance sites engineered for conversion.",          category: "Development",          value: "1"},
        {
          id: "f2",          title: "SEO & Rankings",          subtitle: "Dominate local searches with proven local strategies.",          category: "Growth",          value: "2"},
        {
          id: "f3",          title: "Lead Engine",          subtitle: "Capture every lead from calls to forms instantly.",          category: "Lead Gen",          value: "3"},
        {
          id: "f4",          title: "CRM & Booking",          subtitle: "Centralised systems to manage your clients.",          category: "Management",          value: "4"},
        {
          id: "f5",          title: "Automations",          subtitle: "Replace repetitive work with intelligent triggers.",          category: "Operations",          value: "5"},
        {
          id: "f6",          title: "Social Content",          subtitle: "Scroll-stopping animated social media assets.",          category: "Creative",          value: "6"},
      ]}
      title="What We Build"
      description="End-to-end systems that replace repetitive work and compound in value."
    />
  </div>

  <div id="animated-content" data-section="animated-content">
      <ProductCardThree
      animationType="scale-rotate"
      textboxLayout="split-description"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",          name: "Explainer Videos",          price: "Custom",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CzJFKgnJ7vK4pvwNDIZ7mVMaCe/explainer-video-creative-card-1778093971451-6aa1cd89.png?_wi=2"},
        {
          id: "p2",          name: "Motion Graphics",          price: "Custom",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CzJFKgnJ7vK4pvwNDIZ7mVMaCe/high-end-motion-graphics-preview-card-1778093981642-dac97fcf.png"},
        {
          id: "p3",          name: "Animated Ads",          price: "Custom",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CzJFKgnJ7vK4pvwNDIZ7mVMaCe/animated-social-reel-design-preview-1778093991270-3c876a2a.png"},
        {
          id: "p4",          name: "Social Reels",          price: "Custom",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CzJFKgnJ7vK4pvwNDIZ7mVMaCe/high-end-motion-graphics-preview-card-1778094001062-44cb0f17.png"},
        {
          id: "p5",          name: "Brand Loops",          price: "Custom",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CzJFKgnJ7vK4pvwNDIZ7mVMaCe/explainer-video-creative-card-1778094011794-a140fd14.png"},
        {
          id: "p6",          name: "Visual Data",          price: "Custom",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CzJFKgnJ7vK4pvwNDIZ7mVMaCe/animated-social-reel-design-preview-1778094021419-ead5ca15.png"},
      ]}
      title="AI-Powered Visual Content"
      description="Scroll-stopping animated content created from concept to final cut."
    />
  </div>

  <div id="how-we-work" data-section="how-we-work">
      <FaqDouble
      textboxLayout="split-description"
      useInvertedBackground={false}
      faqs={[
        {
          id: "s1",          title: "Discover: 15-minute Strategy Call",          content: "Audit your workflows and identify where automation yields the highest ROI."},
        {
          id: "s2",          title: "Design: Architect Your Stack",          content: "Choosing the right tools and connections tailored to your business."},
        {
          id: "s3",          title: "Deploy: SEO Optimized Launch",          content: "Full lead capture setup and system integration."},
        {
          id: "s4",          title: "Dominate: Ongoing Optimization",          content: "Continuous refinement and scale as you grow."},
      ]}
      title="How We Work"
      description="Four steps to full automation. Clear, collaborative, and results-focused."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="depth-3d"
      textboxLayout="split-description"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",          title: "More Booked Jobs",          value: "3x",          icon: CheckCircle,
        },
        {
          id: "m2",          title: "Lead Capture",          value: "24/7",          icon: Clock,
        },
        {
          id: "m3",          title: "Google Rankings",          value: "#1",          icon: TrendingUp,
        },
        {
          id: "m4",          title: "Done For You",          value: "100%",          icon: Shield,
        },
      ]}
      title="By The Numbers"
      description="Results that drive growth for home services."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient"}}
      text="Ready to Grow Your Business? No commitment. No sales pressure. Just clarity."
      buttons={[
        {
          text: "Book a Strategy Call",          href: "#"},
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CzJFKgnJ7vK4pvwNDIZ7mVMaCe/subtle-dark-animated-background-teal-neu-1778093797570-1d9d3334.png"
      logoText="Atlas Leads"
      columns={[
        {
          title: "Services",          items: [
            {
              label: "What We Build",              href: "#what-we-build"},
            {
              label: "Animated Content",              href: "#animated-content"},
          ],
        },
        {
          title: "Company",          items: [
            {
              label: "How We Work",              href: "#how-we-work"},
            {
              label: "Contact",              href: "#contact"},
          ],
        },
      ]}
      copyrightText="© 2025 Atlas Leads. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
