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

  // Common
  'common.skipToContent': { pt: 'Saltar para o conteúdo', en: 'Skip to content' },
  'common.learnMore': { pt: 'Saber mais', en: 'Learn more' },
  'common.requestQuote': { pt: 'Pedir cotação', en: 'Request a quote' },
  'common.contactUs': { pt: 'Contacte-nos', en: 'Contact us' },
  'common.viewAll': { pt: 'Ver todos', en: 'View all' },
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
  'theme.toLight': { pt: 'Mudar para modo claro', en: 'Switch to light mode' },
  'theme.toDark': { pt: 'Mudar para modo escuro', en: 'Switch to dark mode' },
  'consent.title': { pt: 'Privacidade e estatísticas', en: 'Privacy and statistics' },
  'consent.text': {
    pt: 'Utilizamos o Google Analytics para perceber como o site é usado e melhorá-lo. Só activamos estes cookies com a sua autorização.',
    en: 'We use Google Analytics to understand how the site is used and improve it. These cookies are only enabled with your permission.',
  },
  'consent.accept': { pt: 'Aceitar', en: 'Accept' },
  'consent.decline': { pt: 'Recusar', en: 'Decline' },
  'consent.settings': { pt: 'Preferências de cookies', en: 'Cookie preferences' },
  'language.switch': { pt: 'Mudar idioma', en: 'Change language' },

  // Footer
  'footer.navigation': { pt: 'Navegação', en: 'Navigation' },
  'footer.contact': { pt: 'Contactos', en: 'Contact' },
  'footer.follow': { pt: 'Siga-nos', en: 'Follow us' },
  'footer.nuit': { pt: 'NUIT', en: 'Tax ID (NUIT)' },
  'footer.registry': { pt: 'Registo Comercial', en: 'Commercial Registry' },
  'footer.rights': { pt: 'Todos os direitos reservados.', en: 'All rights reserved.' },

  // Home
  'home.hero.eyebrow': {
    pt: 'Serviços · Comércio · Logística',
    en: 'Services · Trading · Logistics',
  },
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
    pt: 'Três sectores, um só parceiro',
    en: 'Three sectors, one partner',
  },
  'home.materials.eyebrow': { pt: 'Materiais', en: 'Materials' },
  'home.materials.title': {
    pt: 'Materiais de construção',
    en: 'Construction materials',
  },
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
    pt: 'Conte-nos o que precisa — materiais, serviços ou logística — e receba uma proposta adaptada.',
    en: 'Tell us what you need — materials, services or logistics — and receive a tailored proposal.',
  },

  // About
  'about.banner': {
    pt: 'Uma empresa construída sobre fiabilidade, qualidade e confiança.',
    en: 'A company built on reliability, quality and trust.',
  },
  'about.intro.eyebrow': { pt: 'A empresa', en: 'The company' },
  'about.intro.title': { pt: 'Quem é a Companhia Ulemba', en: 'Who is Companhia Ulemba' },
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
    pt: 'Prestação de serviços, comércio e logística, com o fornecimento de materiais de construção como pilar principal.',
    en: 'Services, trading and logistics, with construction materials supply as the main pillar.',
  },
  'areas.overview.eyebrow': { pt: 'Visão geral', en: 'Overview' },
  'areas.overview.title': { pt: 'Onde actuamos', en: 'Where we operate' },
  'areas.overview.text': {
    pt: 'A Companhia Ulemba actua no sector de prestação de serviços, comércio e logística. O fornecimento de materiais de construção é a nossa área estratégica principal.',
    en: 'Companhia Ulemba operates in the services, trading and logistics sector. Construction materials supply is our main strategic area.',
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
    pt: 'Do cimento às ferragens: os materiais de que a sua obra precisa, entregues no local.',
    en: 'From cement to hardware: the materials your project needs, delivered to site.',
  },
  'materials.overview.eyebrow': { pt: 'Fornecimento', en: 'Supply' },
  'materials.overview.title': {
    pt: 'Um parceiro de confiança para abastecer a sua obra',
    en: 'A trusted partner to supply your project',
  },
  'materials.overview.text': {
    pt: 'O fornecimento de materiais de construção é o foco estratégico da Companhia Ulemba. Trabalhamos para que cada obra receba os materiais certos, no momento certo e ao preço justo.',
    en: 'Construction materials supply is the strategic focus of Companhia Ulemba. We work to ensure every project receives the right materials, at the right time and at a fair price.',
  },
  'materials.categories.eyebrow': { pt: 'Catálogo', en: 'Catalogue' },
  'materials.categories.title': { pt: 'O que fornecemos', en: 'What we supply' },
  'materials.categories.empty': {
    pt: 'O catálogo de materiais será publicado brevemente. Contacte-nos para saber como podemos ajudar.',
    en: 'Our materials catalogue will be published soon. Contact us to find out how we can help.',
  },
  'materials.gallery.eyebrow': { pt: 'Galeria', en: 'Gallery' },
  'materials.gallery.title': {
    pt: 'Do estaleiro para a sua obra',
    en: 'From our yard to your site',
  },
  'materials.services.eyebrow': { pt: 'Serviços', en: 'Services' },
  'materials.services.title': { pt: 'Mais do que materiais', en: 'More than materials' },
  'materials.process.eyebrow': { pt: 'Processo', en: 'Process' },
  'materials.process.title': { pt: 'Como encomendar', en: 'How to order' },
  'materials.quality.eyebrow': { pt: 'Compromisso', en: 'Commitment' },
  'materials.quality.title': { pt: 'Qualidade e fiabilidade', en: 'Quality and reliability' },
  'materials.projects.eyebrow': { pt: 'Obra feita', en: 'Track record' },
  'materials.projects.title': { pt: 'Obras que fornecemos', en: 'Projects we supply' },
  'materials.cta.title': { pt: 'Peça uma cotação', en: 'Request a quote' },
  'materials.cta.text': {
    pt: 'Envie a sua lista de materiais e responderemos com preços e prazos de entrega.',
    en: 'Send your materials list and we will reply with prices and delivery times.',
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
  'contact.address': { pt: 'Localização', en: 'Address' },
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
  'form.service': { pt: 'Categoria de materiais', en: 'Material category' },
  'form.service.placeholder': { pt: 'Seleccione uma categoria', en: 'Select a category' },
  'form.service.other': { pt: 'Outra / várias', en: 'Other / several' },
  'form.location': { pt: 'Local de entrega', en: 'Delivery location' },
  'form.message': { pt: 'Mensagem', en: 'Message' },
  'form.message.quoteHint': {
    pt: 'Indique os materiais, quantidades e prazo de entrega pretendido.',
    en: 'List the materials, quantities and desired delivery date.',
  },
  'form.consent': {
    pt: 'Autorizo a Companhia Ulemba a utilizar estes dados para responder ao meu pedido.',
    en: 'I authorise Companhia Ulemba to use this data to respond to my request.',
  },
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

  // Validation
  'validation.name': { pt: 'Indique o seu nome.', en: 'Please enter your name.' },
  'validation.email': { pt: 'Indique um email válido.', en: 'Please enter a valid email.' },
  'validation.phone': {
    pt: 'Indique um telefone válido.',
    en: 'Please enter a valid phone number.',
  },
  'validation.service': { pt: 'Seleccione uma categoria.', en: 'Please select a category.' },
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
