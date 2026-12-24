import { useState } from "react";
import { motion } from "framer-motion";
import AutoSlider from "@/components/AutoSlider";
import amohaLogo from "@/assets/brands/amoha-herbals-logo.png.asset.json";
import cxoAwardsLogo from "@/assets/brands/global-cxo-awards.png.asset.json";
import gogemberLogo from "@/assets/brands/gogember-logo.avif.asset.json";
import itesterLogo from "@/assets/brands/itester-logo.png.asset.json";
import mintWaveformLogo from "@/assets/brands/mint-waveform-v.png.asset.json";
import rivirtualFinanceLogo from "@/assets/brands/rivirtual-finance-logo.webp.asset.json";
import rivirtualLogo from "@/assets/brands/rivirtual-real-estate.png.asset.json";
import veripeersLogo from "@/assets/brands/veripeers-logo.webp.asset.json";
import websiteLogo from "@/assets/brands/your-website.png.asset.json";
import xplorevoLogo from "@/assets/brands/xplorevo-tech-network.png.asset.json";

const brands = [
  { name: "Amoha Herbals", logo: amohaLogo },
  { name: "Global CXO Awards", logo: cxoAwardsLogo },
  { name: "GoGember", logo: gogemberLogo },
  { name: "iTester", logo: itesterLogo },
  { name: "Mint Waveform", logo: mintWaveformLogo },
  { name: "RiVirtual Finance", logo: rivirtualFinanceLogo },
  { name: "RiVirtual", logo: rivirtualLogo },
  { name: "VeriPeers", logo: veripeersLogo },
  { name: "Your Website", logo: websiteLogo },
  { name: "Xplorevo Tech Network", logo: xplorevoLogo },
];

type Brand = (typeof brands)[number];

const BrandCard = ({ brand }: { brand: Brand }) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.article
      whileHover={{ y: -5 }}
      className="w-[78vw] max-w-[330px] shrink-0 snap-start rounded-2xl border border-border bg-card p-3 shadow-lg shadow-foreground/5 md:w-[320px] md:p-4"
    >
      <div
        className="flex h-40 items-center justify-center overflow-hidden rounded-xl px-5 py-4 md:h-44"
        style={{
          backgroundColor: "hsl(var(--brand-logo-panel))",
          color: "hsl(var(--brand-logo-panel-foreground))",
        }}
      >
        {imageFailed ? (
          <span className="font-heading text-2xl font-semibold tracking-wide" role="img" aria-label={`${brand.name} logo`}>
            {brand.name.split(/\s+/).map((word) => word[0]).join("").slice(0, 3)}
          </span>
        ) : (
          <img
            src={brand.logo.url}
            alt={`${brand.name} logo`}
            loading="eager"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-contain"
          />
        )}
      </div>
      <p className="mt-3 truncate px-1 text-center font-heading text-sm font-semibold text-foreground md:text-base">
        {brand.name}
      </p>
    </motion.article>
  );
};

const BrandsSection = () => (
  <section id="brands" className="relative overflow-hidden py-16 md:py-24">
    <div className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        className="mb-10 flex flex-col gap-3 md:mb-12"
      >
        <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-neon-blue">
          Creative collaborations
        </p>
        <h2 className="section-title gradient-text mb-0">Brands &amp; teams</h2>
        <p className="max-w-2xl text-base text-muted-foreground md:text-lg">
          A selection of brands and teams connected to my creative work.
        </p>
      </motion.div>

      <AutoSlider speed={58} ariaLabel="Brands and teams slider">
        {brands.map((brand) => <BrandCard key={brand.name} brand={brand} />)}
      </AutoSlider>
    </div>
  </section>
);

export default BrandsSection;