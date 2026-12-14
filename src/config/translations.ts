import type { Localized } from '@/types/i18n';

/**
 * Interface strings (labels, headings, buttons). Company content lives in src/data.
 * Portuguese follows Mozambican usage (projecto, contacto, actividade…).
 */
export const translations = {
  // Navigation
  'nav.main': { pt: 'Navegação principal', en: 'Main navigation' },
  'nav.home': { pt: 'Início', en: 'Home' },
  'nav.about': { pt: 'Sobre Nós', en: 'About' },
  'nav.businessAreas': { pt: 'Áreas de Negócio', en: 'Business Areas' },
  'nav.materials': { pt: 'Materiais de Construção', en: 'Construction Materials' },
  'nav.projects': { pt: 'Projectos', en: 'Projects' },
  'nav.contact': { pt: 'Contactos', en: 'Contact' },
  'nav.gallery': { pt: 'Galeria', en: 'Gallery' },
  'nav.news': { pt: 'Notícias', en: 'News' },
  'nav.opportunities': { pt: 'Parcerias', en: 'Partnerships' },
  'nav.tenders': { pt: 'Concursos', en: 'Tenders' },
  'nav.careers': { pt: 'Recrutamento', en: 'Careers' },
  'nav.documents': { pt: 'Documentos', en: 'Documents' },
  'nav.group.company': { pt: 'Empresa', en: 'Company' },
  'nav.group.activities': { pt: 'Actividades', en: 'What we do' },
  'nav.group.opportunities': { pt: 'Oportunidades', en: 'Opportunities' },
  'nav.privacy': { pt: 'Política de Privacidade', en: 'Privacy Policy' },
  'nav.cookies': { pt: 'Política de Cookies', en: 'Cookie Policy' },

  // Common
  'common.skipToContent': { pt: 'Saltar para o conteúdo', en: 'Skip to content' },
  'common.learnMore': { pt: 'Saber mais', en: 'Learn more' },
  'common.requestQuote': { pt: 'Pedir cotação', en: 'Request a quote' },
  'common.contactUs': { pt: 'Contacte-nos', en: 'Contact us' },
  'common.viewAll': { pt: 'Ver todos', en: 'View all' },
  'common.readMore': { pt: 'Ler mais', en: 'Read more' },
  'common.download': { pt: 'Descarregar', en: 'Download' },
  'common.open': { pt: 'Abrir', en: 'Open' },
  'common.reference': { pt: 'Referência', en: 'Reference' },
  'common.pending': { pt: 'Por fornecer', en: 'To be provided' },
  'common.imagePending': { pt: 'Imagem por fornecer', en: 'Image pending' },
  'common.close': { pt: 'Fechar', en: 'Close' },
  'common.previous': { pt: 'Anterior', en: 'Previous' },
  'common.next': { pt: 'Seguinte', en: 'Next' },
  'common.openMenu': { pt: 'Abrir menu', en: 'Open menu' },
  'common.closeMenu': { pt: 'Fechar menu', en: 'Close menu' },
  'common.backToTop': { pt: 'Voltar ao topo', en: 'Back to top' },
  'common.breadcrumb': { pt: 'Caminho de navegação', en: 'Breadcrumb' },
  'common.linkedin': { pt: 'LinkedIn da Companhia Ulemba', en: 'Companhia Ulemba on LinkedIn' },
  'common.whatsapp': { pt: 'Fale connosco no WhatsApp', en: 'Chat with us on WhatsApp' },
  'common.whatsappMessage': {
    pt: 'Olá, gostaria de obter mais informações sobre os vossos serviços.',
    en: 'Hello, I would like more information about your services.',
  },
  'common.newTab': { pt: '(abre num novo separador)', en: '(opens in a new tab)' },
  'help.title': { pt: 'Como podemos ajudar?', en: 'How can we help?' },
  'help.cta': { pt: 'Fale connosco!', en: 'Talk to us!' },
  'help.whatsapp': { pt: 'Conversar no WhatsApp', en: 'Chat on WhatsApp' },
  'help.call': { pt: 'Ligar', en: 'Call' },
  'help.email': { pt: 'Enviar email', en: 'Send an email' },
  'help.form': { pt: 'Formulário de contacto', en: 'Contact form' },
  'help.formHint': { pt: 'Informações e cotações', en: 'Information and quotes' },
  'theme.toLight': { pt: 'Mudar para modo claro', en: 'Switch to light mode' },
  'theme.toDark': { pt: 'Mudar para modo escuro', en: 'Switch to dark mode' },
  'consent.title': { pt: 'Cookies', en: 'Cookies' },
  'consent.text': {
    pt: 'Os cookies ajudam-nos a dar-lhe uma melhor experiência digital. No site da Companhia Ulemba utilizamos cookies estritamente necessários para memorizar as suas preferências (idioma, modo claro ou escuro e as suas escolhas de cookies) e, apenas com a sua autorização, cookies do Google Analytics para recolher dados estatísticos que nos ajudam a optimizar o site, e o Google Maps para lhe mostrar a nossa localização. Não utilizamos cookies de publicidade.',
    en: 'Cookies help us give you a better digital experience. On the Companhia Ulemba website we use strictly necessary cookies to remember your preferences (language, light or dark mode and your cookie choices) and, only with your permission, Google Analytics cookies to collect statistics that help us improve the site, and Google Maps to show you where we are. We do not use advertising cookies.',
  },
  'consent.choice': {
    pt: 'Clique em «Aceitar cookies» se concordar com a utilização de cookies de acordo com a nossa Política de Cookies. Em alternativa, clique em «Configurar cookies» para consultar as descrições detalhadas dos tipos de cookies e gerir as suas preferências, ou em «Rejeitar cookies» para utilizar apenas os estritamente necessários.',
    en: 'Click "Accept cookies" if you agree to the use of cookies in accordance with our Cookie Policy. Alternatively, click "Configure cookies" to read detailed descriptions of each type of cookie and manage your preferences, or "Reject cookies" to use only the strictly necessary ones.',
  },
  'consent.cookiePolicyLead': { pt: 'Veja mais detalhes na nossa', en: 'See more details in our' },
  'consent.cookiePolicyLink': { pt: 'política de cookies', en: 'cookie policy' },
  'consent.privacyLead': {
    pt: 'Ou veja que dados pessoais recolhemos e como os tratamos na nossa',
    en: 'Or see what personal data we collect and how we process it in our',
  },
  'consent.privacyLink': { pt: 'política de privacidade', en: 'privacy policy' },
  'consent.configure': { pt: 'Configurar cookies', en: 'Configure cookies' },
  'consent.acceptAll': { pt: 'Aceitar cookies', en: 'Accept cookies' },
  'consent.rejectAll': { pt: 'Rejeitar cookies', en: 'Reject cookies' },
  'consent.save': { pt: 'Guardar preferências', en: 'Save preferences' },
  'consent.settingsText': {
    pt: 'Escolha os tipos de cookies que autoriza. Os estritamente necessários estão sempre activos. Pode alterar a sua escolha a qualquer momento em «Preferências de cookies», no rodapé do site.',
    en: 'Choose which types of cookies you allow. Strictly necessary cookies are always on. You can change your choice at any time under "Cookie preferences" in the site footer.',
  },
  'consent.alwaysOn': { pt: 'Sempre activos', en: 'Always on' },
  'consent.details': { pt: 'Ver cookies', en: 'View cookies' },
  'consent.col.name': { pt: 'Nome', en: 'Name' },
  'consent.col.provider': { pt: 'Fornecedor', en: 'Provider' },
  'consent.col.purpose': { pt: 'Finalidade', en: 'Purpose' },
  'consent.col.duration': { pt: 'Duração', en: 'Duration' },
  'consent.col.kind': { pt: 'Tipo', en: 'Type' },
  'consent.kind.cookie': { pt: 'Cookie', en: 'Cookie' },
  'consent.kind.local': { pt: 'Armazenamento local', en: 'Local storage' },
  'consent.settings': { pt: 'Preferências de cookies', en: 'Cookie preferences' },
  'language.switch': { pt: 'Mudar idioma', en: 'Change language' },

  // Footer
  'footer.navigation': { pt: 'Navegação', en: 'Navigation' },
  'footer.contact': { pt: 'Contactos', en: 'Contact' },
  'footer.follow': { pt: 'Siga-nos', en: 'Follow us' },
  'footer.nuit': { pt: 'NUIT', en: 'Tax ID (NUIT)' },
  'footer.registry': { pt: 'Registo Comercial', en: 'Commercial Registry' },
  'footer.rights': { pt: 'Todos os direitos reservados.', en: 'All rights reserved.' },

  'footer.legal': { pt: 'Informação legal', en: 'Legal information' },

  // Legal pages
  'legal.privacy.banner': {
    pt: 'Como recolhemos, utilizamos e protegemos os seus dados pessoais.',
    en: 'How we collect, use and protect your personal data.',
  },
  'legal.cookies.banner': {
    pt: 'Que cookies utilizamos, para que servem e como gerir as suas preferências.',
    en: 'Which cookies we use, what they are for and how to manage your preferences.',
  },
  'legal.updated': { pt: 'Última actualização', en: 'Last updated' },
  'legal.contents': { pt: 'Nesta página', en: 'On this page' },
  'legal.seeAlso': { pt: 'Consulte também', en: 'See also' },
  'legal.headOffice': { pt: 'Sede', en: 'Head office' },

  // Home
  'home.hero.eyebrow': {
    pt: 'Blocos de cimento · Pavês · Zavala, Inhambane',
    en: 'Concrete blocks · Pavers · Zavala, Inhambane',
  },
  'home.facts': { pt: 'Em números', en: 'At a glance' },
  'home.hero.areas': { pt: 'Áreas de negócio', en: 'Business areas' },
  'home.hero.secondary': { pt: 'Ver materiais', en: 'View materials' },
  'home.hero.scroll': { pt: 'Descer', en: 'Scroll' },
  'home.overview.eyebrow': { pt: 'Quem somos', en: 'Who we are' },
  'home.overview.title': {
    pt: 'Uma empresa moçambicana ao seu serviço',
    en: 'A Mozambican company at your service',
  },
  'home.areas.eyebrow': { pt: 'Áreas de negócio', en: 'Business areas' },
  'home.areas.title': {
    pt: 'Uma empresa, várias actividades',
    en: 'One company, several activities',
  },
  'home.materials.eyebrow': { pt: 'Materiais', en: 'Materials' },
  'home.materials.title': {
    pt: 'Blocos de cimento e pavês',
    en: 'Concrete blocks and pavers',
  },
  'home.gallery.eyebrow': { pt: 'Galeria', en: 'Gallery' },
  'home.gallery.title': { pt: 'Do nosso estaleiro', en: 'From our yard' },
  'home.gallery.more': { pt: 'Ver galeria', en: 'View gallery' },
  'home.news.eyebrow': { pt: 'Notícias', en: 'News' },
  'home.news.title': { pt: 'Últimas notícias', en: 'Latest news' },
  'home.projects.eyebrow': { pt: 'Portfólio', en: 'Portfolio' },
  'home.projects.title': { pt: 'Obras que fornecemos', en: 'Projects we supply' },
  'home.values.eyebrow': { pt: 'Diferenciais', en: 'Why us' },
  'home.values.title': { pt: 'O que nos distingue', en: 'What sets us apart' },

  // Contact CTA
  'cta.eyebrow': { pt: 'Fale connosco', en: 'Get in touch' },
  'cta.title': {
    pt: 'Como podemos ajudar?',
    en: 'How can we help?',
  },
  'cta.text': {
    pt: 'Diga-nos de que blocos ou pavês precisa, em que quantidade e para onde, e responderemos com a disponibilidade e as condições de fornecimento.',
    en: 'Tell us which blocks or pavers you need, how many and where, and we will reply with availability and supply conditions.',
  },

  // About
  'about.banner': {
    pt: 'Uma empresa construída sobre fiabilidade, qualidade e confiança.',
    en: 'A company built on reliability, quality and trust.',
  },
  'about.intro.eyebrow': { pt: 'A empresa', en: 'The company' },
  'about.intro.title': { pt: 'Quem é a Companhia Ulemba', en: 'Who is Companhia Ulemba' },
  'about.profile': { pt: 'Perfil institucional (PDF)', en: 'Company profile (PDF)' },
  'about.facts.founded': { pt: 'Constituição', en: 'Incorporated' },
  'about.facts.capital': { pt: 'Capital social', en: 'Share capital' },
  'about.facts.yard': { pt: 'Estaleiro', en: 'Production yard' },
  'about.message.eyebrow': { pt: 'Mensagem', en: 'Message' },
  'about.message.title': {
    pt: 'Mensagem da Administração',
    en: 'Message from the Administration',
  },
  'about.history.founded': { pt: 'Constituição da empresa', en: 'Company incorporated' },
  'about.history.today': { pt: 'Hoje', en: 'Today' },
  'about.structure.eyebrow': { pt: 'Organização', en: 'Organisation' },
  'about.structure.title': { pt: 'Estrutura organizacional', en: 'Organisational structure' },
  'about.structure.functions': { pt: 'Áreas funcionais', en: 'Functional areas' },
  'about.structure.activities': { pt: 'Outras actividades', en: 'Other activities' },
  'about.clients.eyebrow': { pt: 'Clientes e parceiros', en: 'Clients and partners' },
  'about.clients.title': { pt: 'A quem servimos', en: 'Who we serve' },
  'about.partners.title': {
    pt: 'Clientes e parceiros de referência',
    en: 'Reference clients and partners',
  },
  'about.history.eyebrow': { pt: 'Percurso', en: 'Our story' },
  'about.history.title': { pt: 'A nossa história', en: 'Our history' },
  'about.history.pending': {
    pt: 'A história da empresa será publicada brevemente.',
    en: 'The company history will be published soon.',
  },
  'about.mvv.eyebrow': { pt: 'Identidade', en: 'Identity' },
  'about.mvv.title': { pt: 'Missão, visão e valores', en: 'Mission, vision and values' },
  'about.mission': { pt: 'Missão', en: 'Mission' },
  'about.vision': { pt: 'Visão', en: 'Vision' },
  'about.values': { pt: 'Valores', en: 'Values' },
  'about.commitments.eyebrow': { pt: 'Responsabilidade', en: 'Responsibility' },
  'about.commitments.title': { pt: 'Os nossos compromissos', en: 'Our commitments' },
  'about.hse.eyebrow': { pt: 'QHSA', en: 'QHSE' },
  'about.hse.title': { pt: 'Qualidade, saúde e segurança', en: 'Quality, health and safety' },
  'about.objectives.eyebrow': { pt: 'Futuro', en: 'Looking ahead' },
  'about.objectives.title': { pt: 'Objectivos corporativos', en: 'Corporate objectives' },

  // Business areas
  'areas.banner': {
    pt: 'Várias actividades, lideradas pela produção e fornecimento de blocos de cimento e pavês.',
    en: 'Several activities, led by the production and supply of concrete blocks and pavers.',
  },
  'areas.overview.eyebrow': { pt: 'Visão geral', en: 'Overview' },
  'areas.overview.title': { pt: 'Onde actuamos', en: 'Where we operate' },
  'areas.overview.text': {
    pt: 'A Companhia Ulemba desenvolve actividades empresariais em diferentes áreas. A produção e o fornecimento de blocos de cimento e pavês são a nossa actividade principal; panificação, rent-a-car e importação e exportação completam a nossa actuação.',
    en: 'Companhia Ulemba operates in several business areas. The production and supply of concrete blocks and pavers is our main activity, complemented by baking, car rental, and import and export.',
  },
  'areas.primary': { pt: 'Área principal', en: 'Main area' },
  'areas.explore': { pt: 'Explorar área', en: 'Explore area' },
  'areas.expansion.title': { pt: 'Novas áreas em preparação', en: 'New areas in preparation' },
  'areas.expansion.text': {
    pt: 'A nossa estrutura está preparada para acolher novas áreas de negócio. Contacte-nos para saber mais.',
    en: 'Our structure is ready to welcome new business areas. Contact us to find out more.',
  },
  'areas.cta.title': { pt: 'Precisa de um parceiro?', en: 'Looking for a partner?' },
  'areas.cta.text': {
    pt: 'Conte-nos o que precisa e encaminharemos o seu pedido para a área certa.',
    en: 'Tell us what you need and we will route your request to the right team.',
  },

  // Construction materials
  'materials.banner': {
    pt: 'Blocos de cimento e pavês produzidos no nosso estaleiro em Quissico, Distrito de Zavala.',
    en: 'Concrete blocks and pavers made at our yard in Quissico, Zavala District.',
  },
  'materials.overview.eyebrow': { pt: 'Fornecimento', en: 'Supply' },
  'materials.overview.title': {
    pt: 'Um parceiro de confiança para abastecer a sua obra',
    en: 'A trusted partner to supply your project',
  },
  'materials.overview.text': {
    pt: 'A produção e o fornecimento de blocos de cimento e pavês são a actividade principal da Companhia Ulemba. Servimos construtores, empreiteiros, revendedores, instituições e clientes particulares, em obras de construção, vedação, reabilitação e pavimentação.',
    en: 'The production and supply of concrete blocks and pavers is Companhia Ulemba’s main activity. We serve builders, contractors, resellers, institutions and private clients, for construction, boundary walls, rehabilitation and paving.',
  },
  'materials.categories.eyebrow': { pt: 'Produtos', en: 'Products' },
  'materials.categories.title': { pt: 'O que produzimos', en: 'What we make' },
  'materials.capacity': { pt: 'Capacidade de produção', en: 'Production capacity' },
  'materials.conditions': { pt: 'Condições de fornecimento', en: 'Supply conditions' },
  'materials.categories.empty': {
    pt: 'O catálogo de materiais será publicado brevemente. Contacte-nos para saber como podemos ajudar.',
    en: 'Our materials catalogue will be published soon. Contact us to find out how we can help.',
  },
  'materials.gallery.eyebrow': { pt: 'Galeria', en: 'Gallery' },
  'materials.gallery.more': { pt: 'Ver galeria completa', en: 'View the full gallery' },
  'materials.gallery.title': {
    pt: 'Do estaleiro para a sua obra',
    en: 'From our yard to your site',
  },
  'materials.services.eyebrow': { pt: 'Serviços', en: 'Services' },
  'materials.services.title': { pt: 'Como fornecemos', en: 'How we supply' },
  'materials.process.eyebrow': { pt: 'Processo', en: 'Process' },
  'materials.process.title': { pt: 'Como encomendar', en: 'How to order' },
  'materials.quality.eyebrow': { pt: 'Compromisso', en: 'Commitment' },
  'materials.quality.title': { pt: 'Qualidade e fiabilidade', en: 'Quality and reliability' },
  'materials.projects.eyebrow': { pt: 'Obra feita', en: 'Track record' },
  'materials.projects.title': { pt: 'Obras que fornecemos', en: 'Projects we supply' },
  'materials.cta.title': { pt: 'Peça uma cotação', en: 'Request a quote' },
  'materials.cta.text': {
    pt: 'Indique o produto, a quantidade e o local da obra, e responderemos com a disponibilidade, o preço e as condições de fornecimento.',
    en: 'Tell us the product, quantity and site location, and we will reply with availability, price and supply conditions.',
  },

  // Projects
  'projects.banner': {
    pt: 'Obras abastecidas com os nossos materiais.',
    en: 'Projects supplied with our materials.',
  },
  'projects.filter.category': { pt: 'Categoria', en: 'Category' },
  'projects.filter.status': { pt: 'Estado', en: 'Status' },
  'projects.filter.all': { pt: 'Todos', en: 'All' },
  'projects.results': { pt: 'projecto(s)', en: 'project(s)' },
  'projects.empty.title': { pt: 'Portfólio em actualização', en: 'Portfolio being updated' },
  'projects.empty.text': {
    pt: 'Os projectos que fornecemos serão publicados brevemente.',
    en: 'The projects we supply will be published soon.',
  },
  'projects.emptyFiltered': {
    pt: 'Nenhum projecto corresponde aos filtros seleccionados.',
    en: 'No projects match the selected filters.',
  },
  'projects.clearFilters': { pt: 'Limpar filtros', en: 'Clear filters' },
  'projects.viewDetails': { pt: 'Ver detalhes', en: 'View details' },
  'projects.location': { pt: 'Localização', en: 'Location' },
  'projects.start': { pt: 'Início', en: 'Start' },
  'projects.completion': { pt: 'Conclusão', en: 'Completion' },
  'projects.category': { pt: 'Categoria', en: 'Category' },
  'projects.status': { pt: 'Estado', en: 'Status' },
  'projects.gallery': { pt: 'Galeria', en: 'Gallery' },
  'projects.openImage': { pt: 'Ampliar imagem', en: 'Enlarge image' },

  // Contact
  'contact.banner': {
    pt: 'Estamos disponíveis para esclarecer dúvidas e preparar a sua cotação.',
    en: 'We are available to answer questions and prepare your quote.',
  },
  'contact.info.eyebrow': { pt: 'Fale connosco', en: 'Get in touch' },
  'contact.info.title': { pt: 'Contactos', en: 'Contact details' },
  'contact.phone': { pt: 'Telefone', en: 'Phone' },
  'contact.email': { pt: 'Email', en: 'Email' },
  'contact.address': { pt: 'Sede', en: 'Head office' },
  'contact.commercialEmail': { pt: 'Email comercial', en: 'Sales email' },
  'contact.yard': { pt: 'Estaleiro de produção', en: 'Production yard' },
  'contact.hours': { pt: 'Horário', en: 'Hours' },
  'hours.open': { pt: 'Aberto agora', en: 'Open now' },
  'hours.closed': { pt: 'Fechado agora', en: 'Closed now' },
  'contact.whatsapp': { pt: 'WhatsApp', en: 'WhatsApp' },
  'contact.linkedin': { pt: 'LinkedIn', en: 'LinkedIn' },
  'contact.map': {
    pt: 'Mapa da localização da Companhia Ulemba',
    en: 'Map of Companhia Ulemba location',
  },
  'contact.mapPending': {
    pt: 'O mapa será apresentado quando a localização exacta for confirmada.',
    en: 'The map will be shown once the exact location is confirmed.',
  },
  'contact.directions': { pt: 'Obter direcções', en: 'Get directions' },
  'contact.mapConsent.text': {
    pt: 'O mapa é fornecido pelo Google Maps. Ao carregá-lo, a Google recebe o seu endereço IP e pode definir cookies.',
    en: 'The map is provided by Google Maps. When it loads, Google receives your IP address and may set cookies.',
  },
  'contact.mapConsent.load': { pt: 'Carregar mapa', en: 'Load map' },
  'contact.form.eyebrow': { pt: 'Formulário', en: 'Form' },
  'contact.form.title': { pt: 'Envie-nos uma mensagem', en: 'Send us a message' },

  // Form
  'form.type': { pt: 'Tipo de pedido', en: 'Request type' },
  'form.type.general': { pt: 'Contacto geral', en: 'General enquiry' },
  'form.type.quote': { pt: 'Pedido de cotação', en: 'Quote request' },
  'form.name': { pt: 'Nome', en: 'Name' },
  'form.email': { pt: 'Email', en: 'Email' },
  'form.phone': { pt: 'Telefone', en: 'Phone' },
  'form.company': { pt: 'Empresa', en: 'Company' },
  'form.service': { pt: 'Produto', en: 'Product' },
  'form.service.placeholder': { pt: 'Seleccione um produto', en: 'Select a product' },
  'form.service.other': { pt: 'Outra / várias', en: 'Other / several' },
  'form.location': { pt: 'Local da obra', en: 'Site location' },
  'form.message': { pt: 'Mensagem', en: 'Message' },
  'form.message.quoteHint': {
    pt: 'Indique os produtos, as quantidades e o prazo pretendido.',
    en: 'List the products, quantities and the date you need them by.',
  },
  'form.consent': {
    pt: 'Autorizo a Companhia Ulemba a utilizar estes dados para responder ao meu pedido.',
    en: 'I authorise Companhia Ulemba to use this data to respond to my request.',
  },
  'form.consentPrivacy': { pt: 'Ver a Política de Privacidade', en: 'Read the Privacy Policy' },
  'form.optional': { pt: 'opcional', en: 'optional' },
  'form.submit': { pt: 'Enviar mensagem', en: 'Send message' },
  'form.submitQuote': { pt: 'Pedir cotação', en: 'Request quote' },
  'form.submitting': { pt: 'A enviar…', en: 'Sending…' },
  'form.success.title': { pt: 'Mensagem enviada', en: 'Message sent' },
  'form.success.text': {
    pt: 'Obrigado pelo seu contacto. Responderemos com a maior brevidade possível.',
    en: 'Thank you for getting in touch. We will reply as soon as possible.',
  },
  'form.success.again': { pt: 'Enviar outra mensagem', en: 'Send another message' },
  'form.error.title': { pt: 'Não foi possível enviar', en: 'Could not send' },
  'form.error.text': {
    pt: 'Ocorreu um erro ao enviar a mensagem. Tente novamente ou contacte-nos directamente.',
    en: 'Something went wrong while sending your message. Please try again or contact us directly.',
  },
  'form.notConfigured.title': { pt: 'Formulário em configuração', en: 'Form being configured' },
  'form.notConfigured.text': {
    pt: 'O envio pelo formulário ainda não está activo. Entretanto, contacte-nos por WhatsApp ou email:',
    en: 'Sending through this form is not active yet. In the meantime, contact us via WhatsApp or email:',
  },

  // Gallery
  'gallery.banner': {
    pt: 'A nossa produção, os nossos produtos e o estaleiro de Quissico, em imagens.',
    en: 'Our production, our products and the Quissico yard, in pictures.',
  },
  'gallery.filter': { pt: 'Categoria', en: 'Category' },
  'gallery.all': { pt: 'Todas', en: 'All' },
  'gallery.count': { pt: 'fotografia(s)', en: 'photo(s)' },
  'gallery.photos': { pt: 'Fotografias', en: 'Photos' },
  'gallery.videos.eyebrow': { pt: 'Vídeos', en: 'Videos' },
  'gallery.videos.title': { pt: 'Em movimento', en: 'In motion' },
  'gallery.empty': {
    pt: 'As fotografias serão publicadas brevemente.',
    en: 'Photos will be published soon.',
  },

  // News
  'news.banner': {
    pt: 'Notícias e actualizações da Companhia Ulemba.',
    en: 'News and updates from Companhia Ulemba.',
  },
  'news.empty.title': { pt: 'Ainda sem notícias', en: 'No news yet' },
  'news.empty.text': {
    pt: 'As notícias e actualizações da empresa serão publicadas nesta página. Acompanhe-nos também no LinkedIn.',
    en: 'Company news and updates will be published on this page. You can also follow us on LinkedIn.',
  },
  'news.follow': { pt: 'Seguir no LinkedIn', en: 'Follow on LinkedIn' },

  // Opportunities and partnerships
  'opportunities.title': { pt: 'Oportunidades e Parcerias', en: 'Opportunities and Partnerships' },
  'opportunities.banner': {
    pt: 'Trabalhe connosco: parcerias, concursos e oportunidades de emprego.',
    en: 'Work with us: partnerships, tenders and job opportunities.',
  },
  'opportunities.intro.eyebrow': { pt: 'Parcerias', en: 'Partnerships' },
  'opportunities.intro.title': { pt: 'Vamos crescer juntos', en: 'Let’s grow together' },
  'opportunities.areas.eyebrow': { pt: 'Áreas de parceria', en: 'Partnership areas' },
  'opportunities.areas.title': {
    pt: 'Com quem queremos trabalhar',
    en: 'Who we want to work with',
  },
  'opportunities.more.eyebrow': { pt: 'Oportunidades', en: 'Opportunities' },
  'opportunities.more.title': {
    pt: 'Outras formas de trabalhar connosco',
    en: 'More ways to work with us',
  },
  'opportunities.tenders.text': {
    pt: 'Concursos públicos e privados e convites à apresentação de propostas.',
    en: 'Public and private tenders and calls for proposals.',
  },
  'opportunities.careers.text': {
    pt: 'Vagas de emprego e candidaturas espontâneas.',
    en: 'Job openings and spontaneous applications.',
  },
  'opportunities.propose.title': { pt: 'Propor uma parceria', en: 'Propose a partnership' },
  'opportunities.propose.text': {
    pt: 'Apresente-se e envie a sua proposta pelo formulário de contacto.',
    en: 'Introduce yourself and send your proposal through the contact form.',
  },
  'opportunities.cta.title': {
    pt: 'Tem uma proposta de parceria?',
    en: 'Have a partnership proposal?',
  },
  'opportunities.cta.text': {
    pt: 'Conte-nos quem é e o que propõe. Responderemos com a maior brevidade possível.',
    en: 'Tell us who you are and what you propose. We will reply as soon as possible.',
  },

  // Tenders
  'tenders.banner': {
    pt: 'Concursos públicos e privados e convites à apresentação de propostas.',
    en: 'Public and private tenders and calls for proposals.',
  },
  'tenders.filter.status': { pt: 'Estado', en: 'Status' },
  'tenders.filter.all': { pt: 'Todos', en: 'All' },
  'tenders.open': { pt: 'Aberto', en: 'Open' },
  'tenders.closed': { pt: 'Encerrado', en: 'Closed' },
  'tenders.kind.public': { pt: 'Público', en: 'Public' },
  'tenders.kind.private': { pt: 'Privado', en: 'Private' },
  'tenders.published': { pt: 'Publicado em', en: 'Published' },
  'tenders.deadline': { pt: 'Prazo', en: 'Deadline' },
  'tenders.document': { pt: 'Documento do concurso', en: 'Tender document' },
  'tenders.enquire': { pt: 'Pedir esclarecimentos', en: 'Ask a question' },
  'tenders.subject': { pt: 'Concurso', en: 'Tender' },
  'tenders.results': { pt: 'concurso(s)', en: 'tender(s)' },
  'tenders.empty.title': { pt: 'Sem concursos publicados', en: 'No tenders published' },
  'tenders.empty.text': {
    pt: 'De momento não há concursos. Os próximos serão anunciados nesta página.',
    en: 'There are no tenders at the moment. Upcoming ones will be announced on this page.',
  },
  'tenders.emptyFiltered': {
    pt: 'Nenhum concurso corresponde ao filtro seleccionado.',
    en: 'No tenders match the selected filter.',
  },
  'tenders.how.eyebrow': { pt: 'Como participar', en: 'How to take part' },
  'tenders.how.title': { pt: 'Participar num concurso', en: 'Taking part in a tender' },
  'tenders.how.1': {
    pt: 'Consulte o anúncio e descarregue os documentos do concurso.',
    en: 'Read the notice and download the tender documents.',
  },
  'tenders.how.2': {
    pt: 'Envie as suas dúvidas por email, indicando a referência do concurso.',
    en: 'Email any questions, quoting the tender reference.',
  },
  'tenders.how.3': {
    pt: 'Submeta a sua proposta conforme as instruções do anúncio, dentro do prazo.',
    en: 'Submit your proposal as the notice instructs, before the deadline.',
  },

  // Careers
  'careers.banner': {
    pt: 'Junte-se à equipa da Companhia Ulemba.',
    en: 'Join the Companhia Ulemba team.',
  },
  'careers.openings.eyebrow': { pt: 'Vagas', en: 'Openings' },
  'careers.openings.title': { pt: 'Vagas abertas', en: 'Open positions' },
  'careers.empty.title': {
    pt: 'Sem vagas abertas de momento',
    en: 'No open positions right now',
  },
  'careers.empty.text': {
    pt: 'As novas oportunidades de emprego serão publicadas nesta página.',
    en: 'New job opportunities will be published on this page.',
  },
  'careers.location': { pt: 'Local', en: 'Location' },
  'careers.type': { pt: 'Regime', en: 'Type' },
  'careers.deadline': { pt: 'Candidaturas até', en: 'Apply by' },
  'careers.responsibilities': { pt: 'Responsabilidades', en: 'Responsibilities' },
  'careers.requirements': { pt: 'Requisitos', en: 'Requirements' },
  'careers.details': { pt: 'Ver detalhes', en: 'View details' },
  'careers.apply': { pt: 'Candidatar-me por email', en: 'Apply by email' },
  'careers.applyHint': {
    pt: 'Envie o seu CV e uma carta de apresentação, com a referência da vaga no assunto.',
    en: 'Send your CV and a cover letter, with the job reference in the subject line.',
  },
  'careers.subject': { pt: 'Candidatura', en: 'Application' },
  'careers.spontaneous.title': { pt: 'Candidatura espontânea', en: 'Spontaneous application' },
  'careers.spontaneous.text': {
    pt: 'Não encontrou uma vaga adequada? Envie-nos o seu CV, indicando a sua área de interesse, para ser considerado em futuras oportunidades.',
    en: 'No suitable opening? Send us your CV and your area of interest, to be considered for future opportunities.',
  },
  'careers.spontaneous.button': { pt: 'Enviar CV por email', en: 'Send your CV by email' },
  'careers.spontaneous.subject': {
    pt: 'Candidatura espontânea',
    en: 'Spontaneous application',
  },

  // Documents
  'documents.banner': {
    pt: 'Dados da empresa, certificados, licenças e documentos institucionais.',
    en: 'Company details, certificates, licences and institutional documents.',
  },
  'documents.identity.eyebrow': { pt: 'Identificação', en: 'Identification' },
  'documents.identity.title': { pt: 'Dados da empresa', en: 'Company details' },
  'documents.field.name': { pt: 'Denominação social', en: 'Registered name' },
  'documents.field.registry': { pt: 'Número de registo', en: 'Registration number' },
  'documents.field.nuit': { pt: 'NUIT', en: 'Tax ID (NUIT)' },
  'documents.field.founded': { pt: 'Data de constituição', en: 'Date of incorporation' },
  'documents.field.capital': { pt: 'Capital social', en: 'Share capital' },
  'documents.field.administrator': { pt: 'Administrador', en: 'Administrator' },
  'documents.files.eyebrow': { pt: 'Documentos', en: 'Documents' },
  'documents.files.title': { pt: 'Para consulta e download', en: 'To view and download' },
  'documents.issued': { pt: 'Emitido em', en: 'Issued' },
  'documents.empty.title': { pt: 'Documentos em preparação', en: 'Documents in preparation' },
  'documents.empty.text': {
    pt: 'O perfil institucional, certificados, licenças e outros documentos serão disponibilizados nesta página após validação.',
    en: 'The company profile, certificates, licences and other documents will be available on this page once validated.',
  },
  'documents.request': {
    pt: 'Precisa de um documento que não está listado? Contacte-nos.',
    en: 'Need a document that is not listed? Contact us.',
  },

  // Validation
  'validation.name': { pt: 'Indique o seu nome.', en: 'Please enter your name.' },
  'validation.email': { pt: 'Indique um email válido.', en: 'Please enter a valid email.' },
  'validation.phone': {
    pt: 'Indique um telefone válido.',
    en: 'Please enter a valid phone number.',
  },
  'validation.service': { pt: 'Seleccione um produto.', en: 'Please select a product.' },
  'validation.message': {
    pt: 'A mensagem deve ter pelo menos 20 caracteres.',
    en: 'The message must be at least 20 characters.',
  },
  'validation.messageMax': {
    pt: 'A mensagem não pode exceder 3000 caracteres.',
    en: 'The message cannot exceed 3000 characters.',
  },
  'validation.consent': {
    pt: 'É necessário autorizar o tratamento dos dados.',
    en: 'You must authorise the use of your data.',
  },
  'validation.tooFast': {
    pt: 'Envio demasiado rápido. Aguarde alguns segundos e tente novamente.',
    en: 'Submitted too quickly. Please wait a few seconds and try again.',
  },

  // 404
  'notFound.code': { pt: 'Erro 404', en: 'Error 404' },
  'notFound.title': { pt: 'Página não encontrada', en: 'Page not found' },
  'notFound.text': {
    pt: 'A página que procura não existe ou foi movida.',
    en: 'The page you are looking for does not exist or has been moved.',
  },
  'notFound.back': { pt: 'Voltar ao início', en: 'Back to home' },
} satisfies Record<string, Localized>;

export type TranslationKey = keyof typeof translations;
