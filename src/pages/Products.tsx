import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_PRODUCTS } from '../data/productsData';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';
import { Search, ShieldCheck } from 'lucide-react';
import { CTASection } from '../components/CTASection';
import { SeoHead, SITE_ORIGIN } from '../components/SeoHead';

interface ProductsPageProps {
  onSelectProduct: (product: Product) => void;
  onRequestQuote: (productName?: string) => void;
}

const CATALOG_FAQS = [
  {
    question: 'Which SMG product should I choose for deep car dents vs. final finishing?',
    answer:
      'Use SMG Dent Max Filler or SMG Auto Smooth Body Filler for deep dents and panel reshaping, SMG Light Weight Body Filler for fast-sanding vertical panels, and SMG Polyester Putty as a fine skim coat to remove micro-pinholes before primer.',
  },
  {
    question: 'When should I use SMG Metal Paste instead of Automotive Body Filler?',
    answer:
      'Use SMG Car Patch, SMG White Metal Paste, or SMG Maxfill Paste on bare metal structural repairs, rusted patches, two-wheeler tanks, and high-vibration commercial vehicle metal panels.',
  },
];

export const Products: React.FC<ProductsPageProps> = ({
  onSelectProduct,
  onRequestQuote,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', ...Array.from(new Set(ALL_PRODUCTS.map((p) => p.category)))];

  const filteredProducts = ALL_PRODUCTS.filter((prod) => {
    const matchesCategory = selectedCategory === 'All' || prod.category === selectedCategory;
    const matchesSearch =
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="pt-8">
      <SeoHead
        title="SMG Product Catalog: Body Fillers, Metal Pastes & Polyester Putty | Shanmugam Industries™"
        description="Explore all 7 SMG automotive refinish products by Shanmugam Industries™: Car Patch, White Metal Paste, Maxfill Paste, Dent Max Filler, Auto Smooth, Light Weight Body Filler & Polyester Putty."
        canonicalPath="/products"
        keywords="SMG products catalog, 2K polyester body filler India, metal paste wholesale, automotive putty 200g 1kg 2kg 3kg, Shanmugam Industries Coimbatore"
        jsonLd={[
          {
            '@type': 'CollectionPage',
            url: `${SITE_ORIGIN}/products`,
            name: 'SMG Automotive Refinish Formulations Catalog',
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: ALL_PRODUCTS.length,
              itemListElement: ALL_PRODUCTS.map((prod, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                url: `${SITE_ORIGIN}/products/${prod.id}`,
                name: prod.name,
              })),
            },
          },
          {
            '@type': 'FAQPage',
            mainEntity: CATALOG_FAQS.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          },
        ]}
      />

      {/* Header */}
      <section className="bg-surface py-12 border-b border-surface-border text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-block px-3 py-1 rounded bg-burgundy/10 border border-burgundy/20 text-burgundy text-xs font-semibold tracking-wider uppercase mb-3">
            COMPLETE CATALOG
          </div>
          <h1 className="text-4xl font-extrabold text-navy tracking-tight mb-4">
            Industrial Automotive Refinish Formulations
          </h1>
          <p className="text-base text-body max-w-2xl mx-auto">
            Explore our comprehensive range of high-performance automotive body fillers, metallic pastes, and specialty repair compounds manufactured in Coimbatore, India.
          </p>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="py-8 bg-white border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-burgundy text-white shadow-sm'
                      : 'bg-surface hover:bg-surface-border text-navy'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search formulations..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-surface-border focus:outline-none focus:ring-2 focus:ring-burgundy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-surface-light min-h-[500px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onSelectProduct={onSelectProduct}
                  onRequestQuote={(name) => onRequestQuote(name)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border border-surface-border max-w-lg mx-auto">
              <p className="text-lg font-bold text-navy mb-2">No products match your criteria</p>
              <p className="text-sm text-body mb-4">Try adjusting your search terms or clearing category filters.</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 bg-burgundy text-white text-xs font-semibold rounded-md"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Quick Comparison Matrix (AEO / GEO Structured Reference) */}
      <section className="py-14 bg-white border-t border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-burgundy">
              SELECTION GUIDE
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight mt-1 mb-2">
              Compare SMG Body Fillers &amp; Metal Pastes
            </h2>
            <p className="text-sm text-body">
              Quick technical comparison of cure times, mixing ratios, and available pack sizes across all 7 formulations.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-surface-border shadow-2xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-surface text-navy font-bold border-b border-surface-border">
                <tr>
                  <th className="py-3.5 px-4">Product Name</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Dry / Sand Time</th>
                  <th className="py-3.5 px-4">Mix Ratio</th>
                  <th className="py-3.5 px-4">Pack Sizes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border bg-white">
                {ALL_PRODUCTS.map((prod) => (
                  <tr key={prod.id} className="hover:bg-surface-light/70 transition-colors">
                    <td className="py-3 px-4 font-bold text-navy whitespace-nowrap">
                      <Link to={`/products/${prod.id}`} className="hover:text-burgundy underline-offset-2 hover:underline">
                        {prod.name}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-body whitespace-nowrap">{prod.category}</td>
                    <td className="py-3 px-4 text-navy">{prod.specs[1]?.val}</td>
                    <td className="py-3 px-4 text-body">{prod.specs[2]?.val}</td>
                    <td className="py-3 px-4 font-semibold text-burgundy whitespace-nowrap">
                      {prod.packSizes.join(', ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Quality Notice */}
      <section className="py-12 bg-surface-light border-t border-surface-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-navy bg-white px-4 py-2 rounded-lg border border-surface-border mb-3">
            <ShieldCheck className="w-5 h-5 text-burgundy" />
            <span>Industrial Packaging & Private Label Support</span>
          </div>
          <p className="text-sm text-body">
            All formulations are available in bulk distribution cartons, customized pail packaging (10kg - 25kg), or private label arrangements for automotive refinish brands.
          </p>
        </div>
      </section>

      {/* CTA */}
      <CTASection onRequestQuote={() => onRequestQuote('Bulk Product Inquiry')} />
    </main>
  );
};
