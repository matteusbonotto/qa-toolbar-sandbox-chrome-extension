import { MotionConfig } from "framer-motion";
import { HeroSection } from "./sections/HeroSection";
import { AboutSection } from "./sections/AboutSection";
import { SemiAutoSection } from "./sections/SemiAutoSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { TutorialVideosSection } from "./sections/TutorialVideosSection";
import { PricingSection } from "./sections/PricingSection";
import { SupportSection } from "./sections/SupportSection";
import { CommunityCampaignSection } from "./sections/CommunityCampaignSection";
import { Footer } from "./sections/Footer";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { TermsPage } from "./pages/TermsPage";
import { IntellectualPropertyPage } from "./pages/IntellectualPropertyPage";
import { ResetPasswordPage } from "./pages/ResetPasswordPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { TrustCenterPage } from "./pages/TrustCenterPage";
import { SiteNavToolbar } from "./components/SiteNavToolbar";
import { SkipLink } from "./components/SkipLink";
import { useScrollEffects } from "./lib/parallax";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { DuneDivider, VelocityMarquee } from "./components/ScrollDecor";

function matchesPath(pathname: string, routeName: string): boolean {
  const route = `${import.meta.env.BASE_URL}${routeName}`;
  return pathname === route || pathname === `${route}/`;
}

export default function App() {
  useScrollEffects();
  const pathname = window.location.pathname;
  const isPrivacyPage = matchesPath(pathname, "privacidade");
  const isIpPage = matchesPath(pathname, "propriedade-intelectual");
  const isTermsPage = matchesPath(pathname, "termos");
  const isResetPasswordPage = matchesPath(pathname, "redefinir-senha");
  const isPermissionsPage = matchesPath(pathname, "permissoes");
  const isSecurityPage = matchesPath(pathname, "seguranca");
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");
  const isHomePage = pathname === basePath || pathname === `${basePath}/`;

  const content = isPrivacyPage ? (
    <>
      <SkipLink />
      <SiteNavToolbar />
      <div className="qts-page-content">
        <PrivacyPolicyPage />
        <Footer />
      </div>
    </>
  ) : isTermsPage ? (
    <>
      <SkipLink />
      <SiteNavToolbar />
      <div className="qts-page-content">
        <TermsPage />
        <Footer />
      </div>
    </>
  ) : isIpPage ? (
    <>
      <SkipLink />
      <SiteNavToolbar />
      <div className="qts-page-content">
        <IntellectualPropertyPage />
        <Footer />
      </div>
    </>
  ) : isPermissionsPage || isSecurityPage ? (
    <>
      <SkipLink />
      <SiteNavToolbar />
      <div className="qts-page-content">
        <TrustCenterPage focus={isSecurityPage ? "security" : "permissions"} />
        <Footer />
      </div>
    </>
  ) : isResetPasswordPage ? (
    <>
      <SkipLink />
      <div className="qts-page-content">
        <ResetPasswordPage />
        <Footer />
      </div>
    </>
  ) : !isHomePage ? (
    <>
      <SkipLink />
      <div className="qts-page-content">
        <NotFoundPage />
        <Footer />
      </div>
    </>
  ) : (
    <>
      <SkipLink />
      <SiteNavToolbar />
      {/* Page tone layer: the scroll engine fades the ice tone in as its sections cover the viewport
          centre, so the background flows between sections instead of hard bands. */}
      <div className="qts-backdrop" aria-hidden="true">
        <span data-tone-layer="ice" />
      </div>
      <div className="qts-page-content">
        <main id="conteudo" tabIndex={-1}>
          <HeroSection />
          <DuneDivider />
          <HowItWorksSection />
          <AboutSection />
          <SemiAutoSection />
          <FeaturesSection />
          <TutorialVideosSection />
          <DuneDivider tone="navy" />
          <VelocityMarquee />
          <DuneDivider tone="navy" flip />
          <PricingSection />
          <CommunityCampaignSection />
          <SupportSection />
        </main>
        <Footer />
      </div>
    </>
  );

  // reducedMotion="user": every Framer Motion component in the tree automatically drops
  // transform-based motion (keeping opacity/color transitions) when the visitor's OS reports
  // prefers-reduced-motion, without each component re-implementing that check.
  return <MotionConfig reducedMotion="user">{content}</MotionConfig>;
}
