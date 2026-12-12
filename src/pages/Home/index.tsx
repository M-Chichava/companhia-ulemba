import OrganizationSchema from '@/components/common/OrganizationSchema';
import Seo from '@/components/common/Seo';
import ContactCta from '@/components/sections/ContactCta';
import Hero from '@/components/sections/home/Hero';
import {
  CompanyOverview,
  Differentiators,
  FeaturedAreas,
  FeaturedProjects,
  FeaturedMaterials,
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
      <FeaturedProjects />
      <Differentiators />
      <ContactCta />
    </>
  );
}

export default Home;
