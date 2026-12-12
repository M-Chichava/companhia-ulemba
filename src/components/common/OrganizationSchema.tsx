import { site } from '@/config/site';
import { social } from '@/config/social';
import { company } from '@/data/company';
import { contacts } from '@/data/contacts';
import { SCHEMA_DAYS } from '@/utils/opening-hours';

/** schema.org Organization structured data. Only confirmed fields are included. */
function OrganizationSchema() {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    legalName: company.legal.name,
    taxID: company.legal.nuit,
    description: company.intro.pt,
    sameAs: [social.linkedin],
  };
  if (site.url) {
    data.url = site.url;
    data.logo = `${site.url}${site.logo}`;
  }
  if (contacts.openingHours) {
    data.openingHoursSpecification = {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: contacts.openingHours.days.map((d) => SCHEMA_DAYS[d]),
      opens: contacts.openingHours.opens,
      closes: contacts.openingHours.closes,
    };
  }
  if (contacts.geo) {
    data.geo = {
      '@type': 'GeoCoordinates',
      latitude: contacts.geo.lat,
      longitude: contacts.geo.lng,
    };
    data.hasMap = `https://www.google.com/maps?q=${contacts.geo.lat},${contacts.geo.lng}`;
  }
  if (contacts.email) data.email = contacts.email;
  if (contacts.phone) data.telephone = contacts.phone;
  if (contacts.address) {
    data.address = {
      '@type': 'PostalAddress',
      streetAddress: 'Avenida de Moçambique, Km 12, Nº 128 R/C, Bairro do Zimpeto',
      addressLocality: 'Maputo',
      addressCountry: 'MZ',
    };
  }

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: all values come from local config, and "<" is escaped.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export default OrganizationSchema;
