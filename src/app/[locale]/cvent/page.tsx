import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DarkZone } from "@/components/ui/DarkZone";
import { CventPageContent } from "./CventPageContent";
import { sanityFetch } from "@/../sanity/lib/live";
import { HOMEPAGE_QUERY } from "@/../sanity/lib/queries";
import { localize, type Locale } from "@/../sanity/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const sv = locale === "sv";
  // noindex until copy/design is approved
  return pageMetadata({ locale, path: "/cvent", noindex: true,
    title: sv ? "Cvent via EventPartner — alla produkter, samma pris, plus bokade möten" : "Cvent via EventPartner — every product, same price, plus booked meetings",
    description: sv
      ? "Officiell Cvent-partner i Skandinavien. Alla Cvent-produkter till Cvents listpris – och paket där vi bokar möten med eventköpare, driver er LinkedIn-outreach och garanterar resultatet. Betala i förskott utan provision, eller enbart provision på det vi levererar."
      : "Official Cvent partner in Scandinavia. Every Cvent product at Cvent's list price – and packages where we book meetings with event buyers, run your LinkedIn outreach and guarantee the results. Pay upfront with zero commission, or commission only on what we deliver." });
}

export default async function CventPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { data: homeData } = await sanityFetch({ query: HOMEPAGE_QUERY });

  const t = (field: { en?: string; sv?: string } | undefined | null) =>
    localize(field, locale as Locale);

  return (
    <div id="page-root" style={{ backgroundColor: "#F4F4F4" }}>
      <Navbar cms={homeData ? {
        links: homeData.navLinks?.map((l: any) => ({ label: t(l.label), href: l.href })),
        cta: t(homeData.navCta),
      } : undefined} />
      <CventPageContent />
      <DarkZone exitToLight={false}>
        <Footer cms={homeData ? {
          brandDesc: t(homeData.footerBrandDesc),
          socialLabel: t(homeData.footerSocialLabel),
          newsletterDesc: t(homeData.footerNewsletterDesc),
          ctaTitle: t(homeData.footerCtaTitle),
          ctaDesc: t(homeData.footerCtaDesc),
          columns: homeData.footerColumns?.map((col: any) => ({
            title: t(col.title),
            links: col.links?.map((l: any) => ({ label: t(l.label), href: l.href })),
          })),
        } : undefined} />
      </DarkZone>
    </div>
  );
}
