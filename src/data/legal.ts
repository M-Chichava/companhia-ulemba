import { site } from '@/config/site';
import type { ConsentCategory } from '@/services/consent';
import type { Localized } from '@/types/i18n';

/**
 * Privacy and cookie policies. They describe what this website actually does
 * (contact form, optional Google Analytics, Google Maps, fonts, hosting, local
 * preferences). Review with a legal adviser and update `LEGAL_UPDATED_AT` on change.
 */
export const LEGAL_UPDATED_AT = '2026-12-13';

/* ------------------------------------------------------------------ cookies */

export interface CookieItem {
  name: string;
  provider: string;
  purpose: Localized;
  duration: Localized;
  /** Cookie, or browser local storage. */
  kind: 'cookie' | 'local';
}

export interface CookieCategory {
  id: 'necessary' | ConsentCategory;
  title: Localized;
  description: Localized;
  /** Always on; cannot be switched off. */
  required?: boolean;
  items: CookieItem[];
}

const UNTIL_CLEARED: Localized = {
  pt: 'Até ser apagado no navegador',
  en: 'Until cleared in the browser',
};
const ULEMBA = 'Companhia Ulemba';
const analyticsId = site.gtmId ? '<ID>' : site.gaMeasurementId.replace(/^G-/, '');

export const cookieCategories: CookieCategory[] = [
  {
    id: 'necessary',
    required: true,
    title: { pt: 'Estritamente necessários', en: 'Strictly necessary' },
    description: {
      pt: 'Indispensáveis para o funcionamento do site e para respeitar as suas escolhas. Guardam apenas preferências no seu dispositivo e não são usados para o identificar nem para estatísticas.',
      en: 'Essential for the site to work and to respect your choices. They only store preferences on your device and are not used to identify you or for statistics.',
    },
    items: [
      {
        name: 'ulemba.cookie-consent',
        provider: ULEMBA,
        kind: 'local',
        purpose: {
          pt: 'Memoriza as suas escolhas sobre cookies.',
          en: 'Remembers your cookie choices.',
        },
        duration: UNTIL_CLEARED,
      },
      {
        name: 'ulemba.language',
        provider: ULEMBA,
        kind: 'local',
        purpose: {
          pt: 'Memoriza o idioma escolhido (Português ou English).',
          en: 'Remembers the chosen language (Português or English).',
        },
        duration: UNTIL_CLEARED,
      },
      {
        name: 'ulemba.theme',
        provider: ULEMBA,
        kind: 'local',
        purpose: {
          pt: 'Memoriza o modo claro ou escuro.',
          en: 'Remembers light or dark mode.',
        },
        duration: UNTIL_CLEARED,
      },
    ],
  },
  ...(site.gtmId || site.gaMeasurementId
    ? [
        {
          id: 'analytics',
          title: { pt: 'Estatísticos (análise)', en: 'Statistics (analytics)' },
          description: {
            pt: 'Com o Google Analytics recolhemos dados estatísticos sobre a utilização do site (páginas visitadas, tempo de visita, tipo de dispositivo e navegador, país ou cidade aproximada, origem da visita) para perceber o que funciona e melhorar o site. Os sinais de publicidade estão sempre desactivados.',
            en: 'With Google Analytics we collect statistics on how the site is used (pages visited, visit length, device and browser type, approximate country or city, where the visit came from) to understand what works and improve the site. Advertising signals are always disabled.',
          },
          items: [
            {
              name: '_ga',
              provider: 'Google LLC',
              kind: 'cookie',
              purpose: {
                pt: 'Distingue visitantes através de um identificador aleatório.',
                en: 'Distinguishes visitors with a random identifier.',
              },
              duration: { pt: '2 anos', en: '2 years' },
            },
            {
              name: `_ga_${analyticsId}`,
              provider: 'Google LLC',
              kind: 'cookie',
              purpose: {
                pt: 'Mantém o estado da sessão para as estatísticas.',
                en: 'Keeps the session state for statistics.',
              },
              duration: { pt: '2 anos', en: '2 years' },
            },
          ],
        } satisfies CookieCategory,
      ]
    : []),
  {
    id: 'maps',
    title: { pt: 'Conteúdos externos (mapa)', en: 'External content (map)' },
    description: {
      pt: 'O mapa da página de Contactos é fornecido pelo Google Maps. Ao carregá-lo, a Google recebe o seu endereço IP e pode definir os seus próprios cookies. Sem autorização, o mapa só é carregado quando clicar em «Carregar mapa».',
      en: 'The map on the Contact page is provided by Google Maps. When it loads, Google receives your IP address and may set its own cookies. Without permission, the map only loads when you click "Load map".',
    },
    items: [
      {
        name: 'Google Maps',
        provider: 'Google LLC',
        kind: 'cookie',
        purpose: {
          pt: 'Apresentar o mapa interactivo; cookies definidos e geridos pela Google.',
          en: 'Display the interactive map; cookies set and managed by Google.',
        },
        duration: {
          pt: 'Definida pela Google (ver política da Google)',
          en: "Set by Google (see Google's policy)",
        },
      },
    ],
  },
];

/* ----------------------------------------------------------------- policies */

/**
 * A paragraph (string), a bulleted list (string[]) or a component placed in the text:
 * `controller` = company identification card, `cookieTable` = the cookie list above,
 * `manageConsent` = button that opens the cookie settings.
 */
export type LegalBlock =
  string | string[] | { component: 'controller' | 'cookieTable' | 'manageConsent' };

export interface LegalSection {
  id: string;
  title: Localized;
  blocks: Localized<LegalBlock[]>;
}

export interface LegalDocument {
  intro: Localized;
  sections: LegalSection[];
}

const LAW_PT =
  'a legislação moçambicana aplicável, nomeadamente a Constituição da República de Moçambique e a Lei n.º 3/2017, de 9 de Janeiro (Lei de Transacções Electrónicas)';
const LAW_EN =
  'applicable Mozambican law, namely the Constitution of the Republic of Mozambique and Law no. 3/2017 of 9 January (Electronic Transactions Law)';

export const privacyPolicy: LegalDocument = {
  intro: {
    pt: 'A Companhia Ulemba respeita a sua privacidade. Esta política explica que dados pessoais recolhemos através deste website, para que os usamos, com quem os partilhamos e como pode exercer os seus direitos.',
    en: 'Companhia Ulemba respects your privacy. This policy explains what personal data we collect through this website, what we use it for, who we share it with and how you can exercise your rights.',
  },
  sections: [
    {
      id: 'controller',
      title: { pt: 'Responsável pelo tratamento', en: 'Data controller' },
      blocks: {
        pt: [
          'O responsável pelo tratamento dos dados pessoais recolhidos neste website é:',
          { component: 'controller' },
        ],
        en: [
          'The controller of the personal data collected on this website is:',
          { component: 'controller' },
        ],
      },
    },
    {
      id: 'scope',
      title: { pt: 'Âmbito', en: 'Scope' },
      blocks: {
        pt: [
          `Esta política aplica-se aos dados recolhidos através deste website e dos contactos iniciados a partir dele (formulário, email, telefone e WhatsApp). Tratamos os dados de acordo com ${LAW_PT}, e com boas práticas internacionais de protecção de dados.`,
        ],
        en: [
          `This policy applies to data collected through this website and to contacts started from it (form, email, phone and WhatsApp). We process data in accordance with ${LAW_EN}, and with international data-protection good practice.`,
        ],
      },
    },
    {
      id: 'data',
      title: { pt: 'Dados que recolhemos', en: 'Data we collect' },
      blocks: {
        pt: [
          'Dados que nos fornece directamente:',
          [
            'Formulário de contacto e de cotação: nome, email, telefone, empresa, categoria de material ou serviço, local de entrega e mensagem. Só os campos marcados como obrigatórios são necessários.',
            'Contactos por email, telefone ou WhatsApp: os dados que decidir partilhar nessa comunicação.',
          ],
          'Dados recolhidos automaticamente:',
          [
            'Estatísticas de utilização (Google Analytics), apenas se aceitar os cookies estatísticos: páginas visitadas, duração da visita, tipo de dispositivo e navegador, país ou cidade aproximada e origem da visita.',
            'Registos técnicos do servidor de alojamento: endereço IP, data e hora e página pedida, usados para segurança e funcionamento do site.',
            'Preferências guardadas no seu dispositivo (idioma, modo claro ou escuro e escolhas de cookies). Ver a Política de Cookies.',
          ],
          'Não pedimos nem pretendemos recolher dados sensíveis (por exemplo, saúde, religião ou opiniões políticas). Por favor, não os inclua nas mensagens.',
        ],
        en: [
          'Data you give us directly:',
          [
            'Contact and quote form: name, email, phone, company, material or service category, delivery location and message. Only the fields marked as required are needed.',
            'Contact by email, phone or WhatsApp: the data you choose to share in that communication.',
          ],
          'Data collected automatically:',
          [
            'Usage statistics (Google Analytics), only if you accept statistics cookies: pages visited, visit length, device and browser type, approximate country or city and where the visit came from.',
            'Technical logs of the hosting server: IP address, date and time and the page requested, used for security and to run the site.',
            'Preferences stored on your device (language, light or dark mode and cookie choices). See the Cookie Policy.',
          ],
          'We do not ask for, and do not intend to collect, sensitive data (for example health, religion or political opinions). Please do not include it in your messages.',
        ],
      },
    },
    {
      id: 'purposes',
      title: { pt: 'Para que usamos os dados', en: 'How we use the data' },
      blocks: {
        pt: [
          [
            'Responder aos seus pedidos de informação e de cotação.',
            'Preparar propostas, fornecer materiais e serviços e gerir a relação comercial.',
            'Produzir estatísticas agregadas para melhorar o conteúdo e o funcionamento do site (só com o seu consentimento).',
            'Garantir a segurança do site e prevenir abusos, como envio automático de spam.',
            'Cumprir obrigações legais, por exemplo fiscais e contabilísticas.',
          ],
          'Não vendemos os seus dados, não os usamos para publicidade personalizada e não tomamos decisões automatizadas que produzam efeitos jurídicos sobre si.',
        ],
        en: [
          [
            'Reply to your information and quote requests.',
            'Prepare proposals, supply materials and services and manage the business relationship.',
            'Produce aggregated statistics to improve the site content and operation (only with your consent).',
            'Keep the site secure and prevent abuse, such as automated spam.',
            'Meet legal obligations, for example tax and accounting.',
          ],
          'We do not sell your data, do not use it for personalised advertising and do not make automated decisions with legal effects on you.',
        ],
      },
    },
    {
      id: 'legal-basis',
      title: { pt: 'Fundamentos do tratamento', en: 'Legal grounds' },
      blocks: {
        pt: [
          [
            'Consentimento: ao enviar o formulário (caixa de autorização) e ao aceitar cookies estatísticos ou conteúdos externos. Pode retirá-lo a qualquer momento.',
            'Diligências pré-contratuais e execução de contrato: quando pede uma cotação ou adquire os nossos materiais e serviços.',
            'Obrigação legal: conservação de documentos fiscais e contabilísticos.',
            'Interesse legítimo: segurança e bom funcionamento do site.',
          ],
        ],
        en: [
          [
            'Consent: when you submit the form (authorisation box) and when you accept statistics cookies or external content. You can withdraw it at any time.',
            'Pre-contractual steps and performance of a contract: when you request a quote or buy our materials and services.',
            'Legal obligation: keeping tax and accounting records.',
            'Legitimate interest: security and proper operation of the site.',
          ],
        ],
      },
    },
    {
      id: 'sharing',
      title: { pt: 'Com quem partilhamos', en: 'Who we share data with' },
      blocks: {
        pt: [
          'Partilhamos dados apenas com prestadores que nos ajudam a operar o site e a comunicar consigo, e só na medida necessária:',
          [
            'Serviço de envio de formulários, que encaminha as mensagens do formulário para o nosso email.',
            'Fornecedor de email (Google Gmail), onde recebemos e respondemos às mensagens.',
            'Google LLC: Google Analytics (se aceitar), Google Maps (se carregar o mapa) e Google Fonts (tipos de letra do site, que recebem o seu endereço IP).',
            'Alojamento do website (actualmente GitHub Pages, da GitHub, Inc.), que regista dados técnicos de acesso.',
            'WhatsApp (Meta Platforms), apenas se optar por nos contactar por WhatsApp.',
          ],
          'Também podemos divulgar dados às autoridades quando a lei o exigir.',
        ],
        en: [
          'We only share data with providers that help us run the site and communicate with you, and only as far as necessary:',
          [
            'Form delivery service, which forwards form messages to our email.',
            'Email provider (Google Gmail), where we receive and answer messages.',
            'Google LLC: Google Analytics (if you accept), Google Maps (if you load the map) and Google Fonts (the site typefaces, which receive your IP address).',
            'Website hosting (currently GitHub Pages, by GitHub, Inc.), which logs technical access data.',
            'WhatsApp (Meta Platforms), only if you choose to contact us on WhatsApp.',
          ],
          'We may also disclose data to authorities when required by law.',
        ],
      },
    },
    {
      id: 'transfers',
      title: { pt: 'Transferências internacionais', en: 'International transfers' },
      blocks: {
        pt: [
          'Alguns destes prestadores tratam dados em servidores fora de Moçambique, nomeadamente nos Estados Unidos da América. Escolhemos prestadores reconhecidos que aplicam medidas de segurança e protecção de dados adequadas.',
        ],
        en: [
          'Some of these providers process data on servers outside Mozambique, namely in the United States. We choose recognised providers that apply appropriate security and data-protection measures.',
        ],
      },
    },
    {
      id: 'retention',
      title: { pt: 'Conservação dos dados', en: 'How long we keep data' },
      blocks: {
        pt: [
          [
            'Mensagens e pedidos de cotação: pelo tempo necessário para responder e acompanhar o pedido e, se der origem a uma relação comercial, durante essa relação.',
            'Documentos fiscais e contabilísticos: pelo prazo exigido por lei.',
            'Estatísticas do Google Analytics: pelo período de retenção configurado na conta, após o qual são apagadas automaticamente.',
            'Preferências no seu dispositivo: até as apagar no navegador.',
          ],
        ],
        en: [
          [
            'Messages and quote requests: as long as needed to reply and follow up and, if they lead to a business relationship, for its duration.',
            'Tax and accounting records: for the period required by law.',
            'Google Analytics statistics: for the retention period set in the account, after which they are deleted automatically.',
            'Preferences on your device: until you clear them in the browser.',
          ],
        ],
      },
    },
    {
      id: 'security',
      title: { pt: 'Segurança', en: 'Security' },
      blocks: {
        pt: [
          'O site é servido através de ligação segura (HTTPS), o formulário tem protecção contra envios automáticos e o acesso às mensagens é restrito às pessoas que precisam delas para responder. Nenhum sistema é totalmente seguro, mas revemos estas medidas regularmente.',
        ],
        en: [
          'The site is served over a secure connection (HTTPS), the form is protected against automated submissions and access to messages is limited to the people who need them to reply. No system is fully secure, but we review these measures regularly.',
        ],
      },
    },
    {
      id: 'rights',
      title: { pt: 'Os seus direitos', en: 'Your rights' },
      blocks: {
        pt: [
          'Nos termos da lei, pode pedir-nos a qualquer momento:',
          [
            'Acesso aos dados pessoais que temos sobre si.',
            'Rectificação de dados incorrectos ou incompletos.',
            'Eliminação dos dados, quando já não forem necessários ou não houver obrigação legal de os conservar.',
            'Oposição ou limitação do tratamento.',
            'Retirada do consentimento, sem afectar o tratamento feito até então.',
          ],
          'Para exercer estes direitos, contacte-nos através dos dados indicados no fim desta página. Podemos pedir informação adicional para confirmar a sua identidade. Pode também apresentar reclamação às autoridades competentes.',
          'Para alterar as suas escolhas de cookies:',
          { component: 'manageConsent' },
        ],
        en: [
          'Under the law, you may ask us at any time for:',
          [
            'Access to the personal data we hold about you.',
            'Correction of inaccurate or incomplete data.',
            'Deletion of your data, when it is no longer needed and there is no legal duty to keep it.',
            'Objection to, or restriction of, processing.',
            'Withdrawal of consent, without affecting processing carried out before.',
          ],
          'To exercise these rights, contact us using the details at the end of this page. We may ask for additional information to confirm your identity. You may also lodge a complaint with the competent authorities.',
          'To change your cookie choices:',
          { component: 'manageConsent' },
        ],
      },
    },
    {
      id: 'minors',
      title: { pt: 'Menores', en: 'Children' },
      blocks: {
        pt: [
          'Este site destina-se a clientes empresariais e particulares adultos. Não recolhemos intencionalmente dados de menores de 18 anos.',
        ],
        en: [
          'This site is aimed at business customers and adult individuals. We do not knowingly collect data from anyone under 18.',
        ],
      },
    },
    {
      id: 'links',
      title: { pt: 'Ligações externas', en: 'External links' },
      blocks: {
        pt: [
          'O site contém ligações para serviços de terceiros (por exemplo, LinkedIn, WhatsApp e Google Maps). Esses serviços têm as suas próprias políticas de privacidade, pelas quais não somos responsáveis.',
        ],
        en: [
          'The site links to third-party services (for example LinkedIn, WhatsApp and Google Maps). Those services have their own privacy policies, for which we are not responsible.',
        ],
      },
    },
    {
      id: 'changes',
      title: { pt: 'Alterações a esta política', en: 'Changes to this policy' },
      blocks: {
        pt: [
          'Podemos actualizar esta política para reflectir alterações no site ou na lei. A data da última actualização aparece no topo da página.',
        ],
        en: [
          'We may update this policy to reflect changes to the site or the law. The date of the last update is shown at the top of the page.',
        ],
      },
    },
    {
      id: 'contact',
      title: { pt: 'Contacto', en: 'Contact' },
      blocks: {
        pt: [
          'Para qualquer questão sobre privacidade ou sobre os seus dados, contacte-nos:',
          { component: 'controller' },
        ],
        en: [
          'For any question about privacy or your data, contact us:',
          { component: 'controller' },
        ],
      },
    },
  ],
};

export const cookiePolicy: LegalDocument = {
  intro: {
    pt: 'Os cookies ajudam-nos a dar-lhe uma melhor experiência digital. Esta política explica que cookies e tecnologias semelhantes utilizamos neste website, para que servem e como pode gerir as suas preferências.',
    en: 'Cookies help us give you a better digital experience. This policy explains which cookies and similar technologies this website uses, what they are for and how you can manage your preferences.',
  },
  sections: [
    {
      id: 'what',
      title: { pt: 'O que são cookies', en: 'What cookies are' },
      blocks: {
        pt: [
          'Cookies são pequenos ficheiros de texto que um site guarda no seu navegador quando o visita. O armazenamento local (local storage) é uma tecnologia semelhante que guarda informação no seu dispositivo. Nesta política, chamamos «cookies» a ambos.',
          'Os cookies podem ser próprios (definidos por este site) ou de terceiros (definidos por outros serviços, como a Google), e podem durar apenas a sessão ou ficar guardados durante um período definido.',
        ],
        en: [
          'Cookies are small text files that a website stores in your browser when you visit it. Local storage is a similar technology that keeps information on your device. In this policy we call both "cookies".',
          'Cookies can be first-party (set by this site) or third-party (set by other services, such as Google), and can last only for the session or stay stored for a set period.',
        ],
      },
    },
    {
      id: 'how',
      title: { pt: 'Como utilizamos cookies', en: 'How we use cookies' },
      blocks: {
        pt: [
          'Utilizamos cookies estritamente necessários, que estão sempre activos, para memorizar o idioma, o modo claro ou escuro e as suas escolhas de cookies.',
          'Com a sua autorização, utilizamos também cookies estatísticos do Google Analytics e carregamos o mapa do Google Maps na página de Contactos.',
          'Não utilizamos cookies de publicidade nem de redes sociais, e não vendemos dados a terceiros.',
        ],
        en: [
          'We use strictly necessary cookies, which are always on, to remember your language, light or dark mode and cookie choices.',
          'With your permission, we also use Google Analytics statistics cookies and load the Google Maps map on the Contact page.',
          'We do not use advertising or social-media cookies, and we do not sell data to third parties.',
        ],
      },
    },
    {
      id: 'list',
      title: { pt: 'Cookies utilizados', en: 'Cookies we use' },
      blocks: {
        pt: [{ component: 'cookieTable' }],
        en: [{ component: 'cookieTable' }],
      },
    },
    {
      id: 'third-party',
      title: { pt: 'Serviços de terceiros', en: 'Third-party services' },
      blocks: {
        pt: [
          [
            'Google Analytics: só é carregado depois de aceitar os cookies estatísticos. Ao recusar, os cookies _ga já criados são apagados.',
            'Google Maps: só é carregado com autorização ou quando clicar em «Carregar mapa» na página de Contactos.',
            'Google Fonts: os tipos de letra do site são descarregados dos servidores da Google, que recebem o seu endereço IP. Não definem cookies.',
          ],
          'Pode consultar como a Google utiliza estes dados em policies.google.com/privacy.',
        ],
        en: [
          [
            'Google Analytics: only loaded after you accept statistics cookies. If you decline, any _ga cookies already set are deleted.',
            'Google Maps: only loaded with your permission or when you click "Load map" on the Contact page.',
            'Google Fonts: the site typefaces are downloaded from Google servers, which receive your IP address. They do not set cookies.',
          ],
          'You can read how Google uses this data at policies.google.com/privacy.',
        ],
      },
    },
    {
      id: 'manage',
      title: { pt: 'Gerir as suas preferências', en: 'Managing your preferences' },
      blocks: {
        pt: [
          'Pode aceitar, recusar ou alterar as suas escolhas a qualquer momento, aqui ou através da ligação «Preferências de cookies» no rodapé do site:',
          { component: 'manageConsent' },
          'Também pode bloquear ou apagar cookies nas definições do seu navegador. Se bloquear os cookies estritamente necessários, o site continua a funcionar, mas não memoriza as suas preferências.',
        ],
        en: [
          'You can accept, decline or change your choices at any time, here or through the "Cookie preferences" link in the site footer:',
          { component: 'manageConsent' },
          'You can also block or delete cookies in your browser settings. If you block strictly necessary cookies, the site still works but will not remember your preferences.',
        ],
      },
    },
    {
      id: 'changes',
      title: { pt: 'Alterações e contacto', en: 'Changes and contact' },
      blocks: {
        pt: [
          'Actualizaremos esta política sempre que alterarmos os cookies utilizados. Para mais informação sobre o tratamento dos seus dados pessoais, consulte a Política de Privacidade ou contacte-nos:',
          { component: 'controller' },
        ],
        en: [
          'We will update this policy whenever the cookies we use change. For more about how we process your personal data, see the Privacy Policy or contact us:',
          { component: 'controller' },
        ],
      },
    },
  ],
};
