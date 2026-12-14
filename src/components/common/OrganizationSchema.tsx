import { site } from '@/config/site';
import { social } from '@/config/social';
import { company } from '@/data/company';
import { contacts } from '@/data/contacts';
import { assetUrl } from '@/utils/asset';
import { SCHEMA_DAYS } from '@/utils/opening-hours';
import JsonLd from './JsonLd';

/**
 * Home-page structured data: the company as a local business (address, map pin,
 * hours — used by Google Search/Maps) plus the WebSite entity. Only confirmed fields.
 */
function OrganizationSchema() {
  const origin = site.url ? new URL(site.url).origin : '';
  const absolute = (path: string) => (origin ? origin + assetUrl(path) : undefined);

  const business: Record<string, unknown> = {
    '@type': 'HomeAndConstructionBusiness',
    '@id': site.url ? `${site.url}/#organization` : undefined,
    name: site.name,
    legalName: company.legal.name,
    taxID: company.legal.nuit,
    foundingDate: company.legal.founded,
    description: company.intro.pt,
    url: site.url || undefined,
    logo: absolute(site.logo),
    image: absolute(site.ogImage),
    sameAs: [social.linkedin],
    email: contacts.email ?? undefined,
    telephone: contacts.phone ?? undefined,
    areaServed: [
      { '@type': 'City', name: 'Maputo' },
      { '@type': 'AdministrativeArea', name: 'Inhambane' },
    ],
  };
  if (contacts.address) {
    business.address = {
      '@type': 'PostalAddress',
      streetAddress: 'Avenida de Moçambique, Km 12, Nº 128 R/C, Bairro do Zimpeto',
      addressLocality: 'Maputo',
      addressCountry: 'MZ',
    };
  }
  if (contacts.geo) {
    business.geo = {
      '@type': 'GeoCoordinates',
      latitude: contacts.geo.lat,
      longitude: contacts.geo.lng,
    };
    business.hasMap = `https://www.google.com/maps?q=${contacts.geo.lat},${contacts.geo.lng}`;
  }
  if (contacts.openingHours) {
    business.openingHoursSpecification = {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: contacts.openingHours.days.map((d) => SCHEMA_DAYS[d]),
      opens: contacts.openingHours.opens,
      closes: contacts.openingHours.closes,
    };
  }

  const website = {
    '@type': 'WebSite',
    '@id': site.url ? `${site.url}/#website` : undefined,
    name: site.name,
    url: site.url || undefined,
    inLanguage: ['pt-MZ', 'en'],
    publisher: site.url ? { '@id': `${site.url}/#organization` } : undefined,
  };

  return <JsonLd data={{ '@context': 'https://schema.org', '@graph': [business, website] }} />;
}

export default OrganizationSchema;
