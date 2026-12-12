import React from 'react';
import { Hero } from '../components/Hero';
import { ProductsSection } from '../components/ProductsSection';
import { QualitySection } from '../components/QualitySection';
import { AboutSection } from '../components/AboutSection';
import { DownloadCatalogueSection } from '../components/DownloadCatalogueSection';
import { IndustriesSection } from '../components/IndustriesSection';
import { CTASection } from '../components/CTASection';
import { ContactSection } from '../components/ContactSection';
import { SeoHead, SITE_ORIGIN } from '../components/SeoHead';
import { ALL_PRODUCTS } from '../data/productsData';
import { Product } from '../types';

interface HomeProps {
  onSelectProduct: (product: Product) => void;
  onRequestQuote: (productName?: string) => void;
  isLoaded?: boolean;
}

const HOME_FAQS = [
  {
    question: 'What automotive refinish products does Shanmugam Industries™ manufacture?',
    answer:
      'Shanmugam Industries™ (SMG) manufactures 7 automotive refinish compounds in Karamadai, Coimbatore: SMG Car Patch, SMG White Metal Paste, SMG Maxfill Paste, SMG Dent Max Filler, SMG Auto Smooth Body Filler, SMG Light Weight Body Filler, and SMG Polyester Putty.',
  },
  {
    question: 'What is the mixing ratio for SMG automotive body fillers and metal pastes?',
    answer:
      'SMG 2K body fillers and Maxfill Paste mix at 100:2 by weight with hardener, while SMG Car Patch and SMG White Metal Paste mix at 100:2 to 100:3 with hardener.',
  },
  {
    question: 'What pack sizes and wholesale options are available?',
    answer:
      'Standard retail and workshop tins range from 200g, 400g, 500g, 1kg, 2kg, to 3kg, with bulk 10kg–25kg industrial pails and OEM private label supply across India.',
  },
];

export const Home: React.FC<HomeProps> = ({
  onSelectProduct,
  onRequestQuote,
  isLoaded = true,
}) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const homeJsonLd = [
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: 'Shanmugam Industries™ (SMG)',
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    },
    {
      '@type': 'ItemList',
      name: 'SMG Automotive Body Fillers & Metal Pastes',
      numberOfItems: ALL_PRODUCTS.length,
      itemListElement: ALL_PRODUCTS.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_ORIGIN}/products/${product.id}`,
        name: product.name,
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: HOME_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <main>
      <SeoHead
        title="Automotive Body Filler & Metal Paste Manufacturer in Coimbatore | Shanmugam Industries™ (SMG)"
        description="Shanmugam Industries™ (SMG) manufactures 2K automotive body fillers, white metal paste, car patch, and polyester finishing putty in Karamadai, Coimbatore, Tamil Nadu."
        canonicalPath="/"
        keywords="Shanmugam Industries, SMG body filler, automotive body filler manufacturer Coimbatore, metal paste supplier Tamil Nadu, polyester putty India, SMG Dent Max Filler, SMG White Metal Paste, SMG Car Patch"
        ogImage="/images/hero-smg-products.jpg"
        jsonLd={homeJsonLd}
      />

      {/* 5. Hero Section with Integrated Trust Highlights */}
      <Hero
        isLoaded={isLoaded}
        onExploreProducts={() => scrollToSection('products')}
        onTalkToTeam={() => scrollToSection('contact')}
      />

      {/* 7. Products Section */}
      <ProductsSection
        onSelectProduct={onSelectProduct}
        onRequestQuote={(productName) => onRequestQuote(productName)}
      />

      {/* 8. Quality & Manufacturing Section */}
      <QualitySection />

      {/* About Section */}
      <AboutSection
        onRequestQuote={() => onRequestQuote('General Partnership')}
      />

      {/* Download Product Brochure */}
      <DownloadCatalogueSection />

      {/* Industries Section */}
      <IndustriesSection />

      {/* 9. Call to Action Banner */}
      <CTASection
        onRequestQuote={() => onRequestQuote()}
      />

      {/* Contact Section */}
      <ContactSection />
    </main>
  );
};
