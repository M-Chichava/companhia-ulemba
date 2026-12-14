import OrganizationSchema from '@/components/common/OrganizationSchema';
import Seo from '@/components/common/Seo';
import ContactCta from '@/components/sections/ContactCta';
import Hero from '@/components/sections/home/Hero';
import {
  CompanyOverview,
  Differentiators,
  FeaturedAreas,
  FeaturedMaterials,
  FeaturedProjects,
  GalleryTeaser,
  LatestNews,
} from '@/components/sections/home/HomeSections';

function Home() {
  return (
    <>
      <Seo page="home" />
      <OrganizationSchema />
      <Hero />
      <CompanyOverview />
      <FeaturedAreas />
      <FeaturedMaterials />
      <GalleryTeaser />
      <FeaturedProjects />
      <LatestNews />
      <Differentiators />
      <ContactCta />
    </>
  );
}

export default Home;
