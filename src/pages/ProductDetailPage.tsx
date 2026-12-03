import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Truck,
  XCircle,
} from 'lucide-react';
import { productsData } from '../data/products';
import { getProductWhatsAppUrl, siteConfig } from '../data/config';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const normalizedSlug = slug?.trim().toLowerCase();
  const product = productsData.find(
    (p) =>
      p.slug.toLowerCase() === normalizedSlug ||
      p.id.toLowerCase() === normalizedSlug
  );

  useEffect(() => {
    if (product) {
      setSelectedImage(product.image);
      document.title = `${product.name} | ${siteConfig.brandName}`;
    }
    return () => {
      document.title = `${siteConfig.brandName} — ${siteConfig.tagline}`;
    };
  }, [product, slug]);

  const handleCopyLink = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (!product) {
    return (
      <div className="pt-28 pb-20 min-h-screen bg-grain flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center space-y-5 bg-softCream rounded-3xl p-8 border border-secondaryPurple/40 shadow-xl">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-lightLavender text-mutedPurple mx-auto">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="font-editorial text-3xl text-brandText font-normal">
            Creation Not Found
          </h1>
          <p className="text-sm text-brandLightText leading-relaxed">
            The sacred offering you are looking for may have moved or is no longer listed. Explore our complete boutique below.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-mutedPurple text-white text-xs font-semibold uppercase tracking-wider hover:opacity-95 transition-all"
            >
              <span>Browse All Creations</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-warmBeige text-brandText text-xs font-semibold uppercase tracking-wider border border-secondaryPurple/40 hover:bg-lightLavender transition-all"
            >
              <span>Return Home</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const galleryImages =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.image];

  const whatsappLink = getProductWhatsAppUrl(
    product.name,
    product.whatsappMessage
  );

  // Related products: prefer same category, then fill up to 4
  const sameCategory = productsData.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const otherProducts = productsData.filter(
    (p) => p.category !== product.category && p.id !== product.id
  );
  const relatedProducts = [...sameCategory, ...otherProducts].slice(0, 4);

  return (
    <div className="pt-24 sm:pt-28 pb-20 min-h-screen bg-grain selection:bg-[#F8EBF4] selection:text-[#40383F] relative overflow-hidden">
      {/* Decorative ambient glows */}
      <div className="absolute top-20 right-10 w-96 h-96 rounded-full lavender-glow pointer-events-none filter blur-3xl opacity-30" />
      <div className="absolute top-96 left-5 w-80 h-80 rounded-full warm-glow pointer-events-none filter blur-3xl opacity-30" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-16">
        {/* Top Navigation & Breadcrumb */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-b border-secondaryPurple/20 pb-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-brandLightText">
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-mutedPurple hover:text-brandText transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>All Creations</span>
            </Link>
            <span className="text-secondaryPurple">/</span>
            <span className="truncate">{product.categoryLabel}</span>
            <span className="text-secondaryPurple">/</span>
            <span className="text-brandText font-medium truncate max-w-[200px] sm:max-w-none">
              {product.name}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-softCream hover:bg-lightLavender border border-secondaryPurple/40 text-xs font-semibold uppercase tracking-wider text-brandText transition-all active:scale-95 self-start sm:self-auto"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">Link Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-mutedPurple" />
                <span>Copy Product Link</span>
              </>
            )}
          </button>
        </div>

        {/* Main Product Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start bg-softCream/85 backdrop-blur-sm rounded-3xl p-4 sm:p-8 lg:p-10 border border-secondaryPurple/35 shadow-xl">
          {/* Left Column: Product Media */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-secondaryPurple/30 bg-warmBeige aspect-[4/5]">
              <img
                src={selectedImage || product.image}
                alt={product.name}
                className={`w-full h-full object-cover object-center ${
                  product.availability === 'Out of Stock' ? 'opacity-80 grayscale-[20%]' : ''
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-brandText border border-secondaryPurple/30 shadow-sm">
                  {product.categoryLabel}
                </span>
              </div>
              {product.availability === 'Out of Stock' && (
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 rounded-full bg-rose-600 text-white text-[10px] font-semibold uppercase tracking-wider shadow-sm">
                    Sold Out
                  </span>
                </div>
              )}
            </div>

            {galleryImages.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {galleryImages.map((imgUrl, idx) => {
                  const isActive = (selectedImage || product.image) === imgUrl;
                  return (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`w-16 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                        isActive
                          ? 'border-mutedPurple shadow-md scale-105'
                          : 'border-secondaryPurple/30 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${product.name} view ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Product Info & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {product.subcategory && (
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-mutedPurple">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{product.subcategory}</span>
                </div>
              )}

              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-brandText font-normal leading-tight">
                {product.name}
              </h1>

              {product.price && (
                <div className="font-editorial text-3xl sm:text-4xl text-brandText font-semibold">
                  {product.price}
                </div>
              )}

              {product.availability === 'Out of Stock' ? (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200/80 text-xs font-medium text-rose-800">
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>Sold Out • Out of Stock</span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-medium text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{product.availability} • Cleansed & Energized</span>
                </div>
              )}

              <p className="text-sm sm:text-base text-brandLightText leading-relaxed">
                {product.shortDescription}
              </p>

              <div className="p-4 sm:p-5 rounded-2xl bg-warmBeige/80 border border-secondaryPurple/30 space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-mutedPurple">
                  About This Creation
                </h2>
                <p className="text-xs sm:text-sm text-brandText font-light leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs text-brandLightText">
                <div className="flex items-center gap-2 p-3 rounded-xl bg-white/60 border border-secondaryPurple/20">
                  <ShieldCheck className="w-4 h-4 text-mutedPurple shrink-0" />
                  <span>100% Natural Crystals</span>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-xl bg-white/60 border border-secondaryPurple/20">
                  <HeartHandshake className="w-4 h-4 text-mutedPurple shrink-0" />
                  <span>Blessed by {siteConfig.founderName}</span>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-xl bg-white/60 border border-secondaryPurple/20">
                  <Truck className="w-4 h-4 text-mutedPurple shrink-0" />
                  <span>Pan-India Dispatch</span>
                </div>
              </div>
            </div>

            {/* Order & Share CTAs */}
            <div className="pt-5 border-t border-secondaryPurple/25 space-y-3">
              {product.availability === 'Out of Stock' ? (
                <button
                  type="button"
                  disabled
                  className="w-full py-4 min-h-[52px] rounded-full bg-stone-200 text-stone-500 text-xs sm:text-sm uppercase font-semibold tracking-wider flex items-center justify-center gap-2.5 cursor-not-allowed"
                >
                  <XCircle className="w-5 h-5 shrink-0" />
                  <span>Sold Out — Out of Stock</span>
                </button>
              ) : (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 min-h-[52px] rounded-full bg-[#25D366] hover:bg-[#20ba59] active:bg-[#1db954] text-white text-xs sm:text-sm uppercase font-semibold tracking-wider transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 flex items-center justify-center gap-2.5"
                >
                  <MessageCircle className="w-5 h-5 fill-current shrink-0" />
                  <span>Order on WhatsApp</span>
                </a>
              )}

              <p className="text-[11px] text-center text-brandLightText font-light">
                Connect directly with {siteConfig.founderName} for custom sizing, intention setting, and dispatch details.
              </p>
            </div>
          </div>
        </div>

        {/* Related Creations */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6 pt-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-mutedPurple">
                  ✦ You May Also Like
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl text-brandText font-normal mt-1">
                  More Sacred Offerings
                </h2>
              </div>
              <Link
                to="/shop"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-mutedPurple hover:text-brandText transition-colors"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  to={`/shop/${item.slug}`}
                  className="group flex flex-col justify-between rounded-2xl sm:rounded-3xl overflow-hidden bg-softCream border border-secondaryPurple/40 shadow-xs hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-warmBeige">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[8px] sm:text-[9px] font-semibold uppercase tracking-wider text-brandText border border-secondaryPurple/30">
                      {item.categoryLabel}
                    </span>
                  </div>
                  <div className="p-3 sm:p-4 space-y-1">
                    <h3 className="font-editorial text-sm sm:text-lg text-brandText font-normal truncate group-hover:text-mutedPurple transition-colors">
                      {item.name}
                    </h3>
                    {item.price && (
                      <div className="font-editorial text-base sm:text-xl font-semibold text-brandText">
                        {item.price}
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
