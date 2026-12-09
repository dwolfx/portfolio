import {
  projectsPtBr,
  projectsEn,
  projectsEs,
  personalProjectsPtBr,
  personalProjectsEn,
  personalProjectsEs
} from './projectsData';

export const portfolioV2Locales = {
  'pt-br': {
    docTitle: 'Victor Morais — Senior Product Designer & Front-end Engineer',
    nav: {
      projects: 'Projetos',
      experience: 'Experiência',
      contact: 'Contato',
      cta: 'Vamos conversar',
      backToProjects: 'Voltar aos Projetos',
      menu: 'Menu',
      close: 'Fechar',
      navLabel: 'Navegação',
      mobileCta: 'Falar no WhatsApp ↗'
    },
    hero: {
      role: 'SENIOR PRODUCT DESIGNER · FRONT-END ENGINEER',
      location: 'SÃO PAULO / BELO HORIZONTE — BR',
      lead: 'Entendo problemas e crio produtos feitos para pessoas reais.',
      subPrefix: 'Atuando hoje na ',
      subHighlight: 'Porto Bank (Porto Seguro)',
      subSuffix: ' e com passagens por Entain, Rede Globo, Vivo e Bradesco, uno visão estratégica, pesquisa e engenharia de front-end para acelerar entrega de valor.',
      cvLabel: 'Baixar Currículo',
      cvFile: '/Victor-Morais-ptbr.pdf',
      spotlightEyebrow: 'DESTAQUE · 01',
      spotlightTitle: 'VivoPay × Itaú',
      spotlightCta: 'Ver estudo de caso',
      spotlightLink: '/pt-br/cases/vivo-pay',
      scrollCue: 'SCROLL PARA EXPLORAR'
    },
    statement: {
      eyebrow: '01 · FILOSOFIA',
      quoteStart: '“Design que não serve a quem realmente importa é ',
      quoteEm: 'esforço sem destino',
      quoteEnd: '.”',
      desc1: 'Acredito que o papel do designer é ser a ',
      descStrong1: 'ponte',
      desc2: ' entre o que o usuário precisa e o que o negócio almeja. Em vez de apenas desenhar interfaces, projeto caminhos que entregam ',
      descStrong2: 'valor real',
      desc3: ' em cada etapa da jornada.'
    },
    projects: {
      eyebrow: '02 · SELECTED WORK',
      title: 'Projetos em Destaque',
      allFilter: 'Todos',
      exploreCase: 'Explorar Case',
      upcomingEyebrow: 'EM PRODUÇÃO · ARQUIVO',
      upcomingSub: 'Novos estudos de caso sendo documentados',
      soonBadge: 'Em breve',
      items: projectsPtBr
    },
    personalProjects: {
      eyebrow: '02B · LAB & AUTORAIS',
      title: 'Produtos Autorais & Independentes',
      subtitle: 'Projetos onde atuo de ponta a ponta — da concepção de produto e UX à engenharia full-stack.',
      items: personalProjectsPtBr
    },
    experience: {
      eyebrow: '03 · TRAJETÓRIA',
      title: 'Histórico Profissional',
      viewCase: 'Ver case completo',
      items: [
        {
          company: 'Porto Bank (Porto Seguro)',
          role: 'Product Designer Sênior',
          start: 'Abr 2026',
          end: 'Atual',
          desc: 'Atuação via contrato terceiro nas frentes da Porto Bank com foco em Soluções Imobiliárias B2B e no produto Aluguel Garantido, estruturando e evidenciando valor para engajar corretores na oferta aos clientes. Liderei entrevistas com usuários para validar a jornada de contratação e realizo ajustes contínuos nos fluxos a partir de feedbacks reais.'
        },
        {
          company: 'Entain (SportingBet)',
          role: 'Product Designer Especialista',
          start: 'Ago 2024',
          end: 'Jan 2026',
          desc: 'Tropicalizei a plataforma global da SportingBet para o mercado brasileiro. Fui um dos responsáveis pelo design do KYC e Onboarding que garantiu a primeira homologação governamental de uma casa de apostas no Brasil, equilibrando compliance regulatório com UX de alta conversão.',
          link: '/pt-br/cases/sportingbet'
        },
        {
          company: 'Vivo (Telefônica)',
          role: 'Product Designer Especialista',
          start: 'Mar 2023',
          end: 'Jun 2024',
          desc: 'Fui um dos fundadores do design da Vivo Fintech e responsável pelos produtos de cartão de crédito, seguros e conta digital. Construímos o VivoPay do zero! Atuei como ponte de UX na integração Vivo + Itaú e desenhei jornadas de confiança seguindo a LGPD.',
          link: '/pt-br/cases/vivo-pay'
        },
        {
          company: 'Bradesco',
          role: 'Product Designer Sênior',
          start: 'Dez 2022',
          end: 'Fev 2023',
          desc: 'Projeto pontual via terceirizada. Liderei o redesign do Autoline, ferramenta B2B de financiamento de veículos para revendedoras, simplificando fichas cadastrais complexas sem comprometer o compliance bancário.',
          link: '/pt-br/cases/bradesco'
        },
        {
          company: 'Gen (General Shopping)',
          role: 'Product Designer Sênior',
          start: 'Jul 2022',
          end: 'Dez 2022',
          desc: 'Liderei o rebranding da plataforma B2B de gestão para lojistas. Introduzi e padronizei o Ant Design System, conduzi pesquisa com lojistas para eliminar gargalos operacionais e colaborei com engenharia para adoção escalável.'
        },
        {
          company: 'TradersClub (TC)',
          role: 'Product Designer Pleno',
          start: 'Mar 2021',
          end: 'Jun 2022',
          desc: 'Atuação híbrida (design + código React): construí o Design System para B2B e B2C e desenvolvi um sistema de automação que reduziu o tempo de criação de relatórios de semanas para apenas 15 minutos.',
          link: '/pt-br/cases/traders-club'
        },
        {
          company: 'Rede Globo',
          role: 'Product Designer Jr · Front-end Especialista',
          start: 'Mar 2017',
          end: 'Set 2020',
          desc: 'Onde migrei para a área. Trabalhei na intersecção entre design e front-end para G1, GE, GShow e Globo.com. Criei os formatos Parallax e FlyCarpet, adotados pelo Google como padrão de mercado, com aumento de 20% no CTR via design orientado por dados.'
        }
      ]
    },
    footer: {
      eyebrow: '04 · CONTATO',
      headlineStart: 'Vamos construir algo ',
      headlineEm: 'memorável',
      headlineEnd: '.',
      cvLabel: 'Currículo',
      copyright: '© 2026 Victor Morais — Product Designer & Front-end Engineer. Todos os direitos reservados.',
      ndaNote: 'Os dados e métricas dos projetos foram protegidos respeitando termos de confidencialidade (NDA).'
    }
  },

  'en': {
    docTitle: 'Victor Morais — Senior Product Designer & Front-end Engineer',
    nav: {
      projects: 'Work',
      experience: 'Experience',
      contact: 'Contact',
      cta: "Let's talk",
      backToProjects: 'Back to Work',
      menu: 'Menu',
      close: 'Close',
      navLabel: 'Navigation',
      mobileCta: 'Chat on WhatsApp ↗'
    },
    hero: {
      role: 'SENIOR PRODUCT DESIGNER · FRONT-END ENGINEER',
      location: 'SÃO PAULO / BELO HORIZONTE — BR',
      lead: 'I understand problems and build products made for real people.',
      subPrefix: 'Currently at ',
      subHighlight: 'Porto Bank (Porto Seguro)',
      subSuffix: ', with previous experience at Entain, Rede Globo, Vivo, and Bradesco, I combine strategic vision, research, and front-end engineering to accelerate value delivery.',
      cvLabel: 'Download Resume',
      cvFile: '/Victor-Morais-en.pdf',
      spotlightEyebrow: 'FEATURED · 01',
      spotlightTitle: 'VivoPay × Itaú',
      spotlightCta: 'Read case study',
      spotlightLink: '/en/cases/vivo-pay',
      scrollCue: 'SCROLL TO EXPLORE'
    },
    statement: {
      eyebrow: '01 · PHILOSOPHY',
      quoteStart: '“Design that does not serve the people who truly matter is ',
      quoteEm: 'effort without direction',
      quoteEnd: '.”',
      desc1: 'I believe a designer’s role is to be the ',
      descStrong1: 'bridge',
      desc2: ' between user needs and business goals. Instead of just crafting interfaces, I design pathways that deliver ',
      descStrong2: 'real value',
      desc3: ' at every step of the journey.'
    },
    projects: {
      eyebrow: '02 · SELECTED WORK',
      title: 'Featured Projects',
      allFilter: 'All',
      exploreCase: 'Explore Case',
      upcomingEyebrow: 'IN PRODUCTION · ARCHIVE',
      upcomingSub: 'New case studies currently being documented',
      soonBadge: 'Coming soon',
      items: projectsEn
    },
    personalProjects: {
      eyebrow: '02B · LAB & INDEPENDENT',
      title: 'Self-Initiated & Side Products',
      subtitle: 'End-to-end products built from scratch — from product strategy and UX to full-stack engineering.',
      items: personalProjectsEn
    },
    experience: {
      eyebrow: '03 · TRACK RECORD',
      title: 'Professional History',
      viewCase: 'View full case',
      items: [
        {
          company: 'Porto Bank (Porto Seguro)',
          role: 'Senior Product Designer',
          start: 'Apr 2026',
          end: 'Present',
          desc: 'Working as a contractor across Porto Bank initiatives focused on B2B Real Estate Solutions and the Aluguel Garantido (Guaranteed Rent) product, structuring and demonstrating clear value so brokers actively offer it to clients. Led user interviews to validate the contracting journey while shipping continuous UX improvements driven by real feedback.'
        },
        {
          company: 'Entain (SportingBet)',
          role: 'Staff / Lead Product Designer',
          start: 'Aug 2024',
          end: 'Jan 2026',
          desc: 'Localized SportingBet’s global platform for the Brazilian market. Co-led the KYC and Onboarding experience that secured the first official federal operating license for a betting platform in Brazil, balancing strict compliance with high-conversion UX.',
          link: '/en/cases/sportingbet'
        },
        {
          company: 'Vivo (Telefônica)',
          role: 'Specialist Product Designer',
          start: 'Mar 2023',
          end: 'Jun 2024',
          desc: 'Founding designer of Vivo Fintech, responsible for credit card, insurance, and digital account products. Built VivoPay from scratch, bridging UX across Vivo + Banco Itaú and designing trust-first journeys under LGPD.',
          link: '/en/cases/vivo-pay'
        },
        {
          company: 'Bradesco',
          role: 'Senior Product Designer',
          start: 'Dec 2022',
          end: 'Feb 2023',
          desc: 'Led the redesign of Autoline, a B2B automotive financing tool for dealerships, simplifying complex registration forms without compromising banking compliance.',
          link: '/en/cases/bradesco'
        },
        {
          company: 'Gen (General Shopping)',
          role: 'Senior Product Designer',
          start: 'Jul 2022',
          end: 'Dec 2022',
          desc: 'Led the rebranding of the B2B merchant management platform. Introduced and standardized Ant Design System, ran field research with store owners to eliminate operational bottlenecks, and partnered with engineering for scalable adoption.'
        },
        {
          company: 'TradersClub (TC)',
          role: 'Product Designer',
          start: 'Mar 2021',
          end: 'Jun 2022',
          desc: 'Hybrid role (design + React engineering): built the B2B and B2C Design System and created an automation workflow that cut fund report generation from weeks down to 15 minutes.',
          link: '/en/cases/traders-club'
        },
        {
          company: 'Rede Globo',
          role: 'Product Designer · Front-end Specialist',
          start: 'Mar 2017',
          end: 'Sep 2020',
          desc: 'Worked at the intersection of design and front-end for G1, GE, GShow, and Globo.com. Created the Parallax and FlyCarpet formats, adopted by Google as industry standards, driving a +20% CTR lift through data-informed design.'
        }
      ]
    },
    footer: {
      eyebrow: '04 · CONTACT',
      headlineStart: 'Let’s build something ',
      headlineEm: 'memorable',
      headlineEnd: '.',
      cvLabel: 'Resume',
      copyright: '© 2026 Victor Morais — Product Designer & Front-end Engineer. All rights reserved.',
      ndaNote: 'Project data and metrics have been protected in accordance with Non-Disclosure Agreements (NDA).'
    }
  },

  'es': {
    docTitle: 'Victor Morais — Senior Product Designer & Front-end Engineer',
    nav: {
      projects: 'Proyectos',
      experience: 'Experiencia',
      contact: 'Contacto',
      cta: 'Hablemos',
      backToProjects: 'Volver a Proyectos',
      menu: 'Menú',
      close: 'Cerrar',
      navLabel: 'Navegación',
      mobileCta: 'Hablar por WhatsApp ↗'
    },
    hero: {
      role: 'SENIOR PRODUCT DESIGNER · FRONT-END ENGINEER',
      location: 'SÃO PAULO / BELO HORIZONTE — BR',
      lead: 'Entiendo problemas y creo productos hechos para personas reales.',
      subPrefix: 'Actualmente en ',
      subHighlight: 'Porto Bank (Porto Seguro)',
      subSuffix: ', con trayectoria en Entain, Rede Globo, Vivo y Bradesco, combino visión estratégica, investigación e ingeniería front-end para acelerar la entrega de valor.',
      cvLabel: 'Descargar CV',
      cvFile: '/Victor-Morais-es.pdf',
      spotlightEyebrow: 'DESTACADO · 01',
      spotlightTitle: 'VivoPay × Itaú',
      spotlightCta: 'Ver caso de estudio',
      spotlightLink: '/es/cases/vivo-pay',
      scrollCue: 'DESPLAZA PARA EXPLORAR'
    },
    statement: {
      eyebrow: '01 · FILOSOFÍA',
      quoteStart: '“El diseño que no sirve a quienes realmente importan es ',
      quoteEm: 'esfuerzo sin destino',
      quoteEnd: '.”',
      desc1: 'Creo que el rol del diseñador es ser el ',
      descStrong1: 'puente',
      desc2: ' entre lo que el usuario necesita y lo que el negocio busca. Más que diseñar interfaces, creo caminos que entregan ',
      descStrong2: 'valor real',
      desc3: ' en cada etapa del recorrido.'
    },
    projects: {
      eyebrow: '02 · SELECTED WORK',
      title: 'Proyectos Destacados',
      allFilter: 'Todos',
      exploreCase: 'Explorar Caso',
      upcomingEyebrow: 'EN PRODUCCIÓN · ARCHIVO',
      upcomingSub: 'Nuevos casos de estudio en documentación',
      soonBadge: 'Próximamente',
      items: projectsEs
    },
    personalProjects: {
      eyebrow: '02B · LAB & PROPIOS',
      title: 'Productos Propios & Lab',
      subtitle: 'Proyectos desarrollados de principio a fin — desde la estrategia de producto y UX hasta la ingeniería.',
      items: personalProjectsEs
    },
    experience: {
      eyebrow: '03 · TRAYECTORIA',
      title: 'Historial Profesional',
      viewCase: 'Ver caso completo',
      items: [
        {
          company: 'Porto Bank (Porto Seguro)',
          role: 'Product Designer Senior',
          start: 'Abr 2026',
          end: 'Actualidad',
          desc: 'Actuando mediante contrato externo en las iniciativas de Porto Bank con foco en Soluciones Inmobiliarias B2B y el producto Aluguel Garantido, evidenciando valor para que los corredores ofrezcan la solución a sus clientes. Lideré entrevistas con usuarios para validar la jornada de contratación y realizo mejoras continuas basadas en feedback real.'
        },
        {
          company: 'Entain (SportingBet)',
          role: 'Product Designer Especialista',
          start: 'Ago 2024',
          end: 'Ene 2026',
          desc: 'Tropicalicé la plataforma global de SportingBet para el mercado brasileño. Fui uno de los responsables del diseño de KYC y Onboarding que garantizó la primera licencia oficial del gobierno en Brasil, equilibrando compliance con alta conversión.',
          link: '/es/cases/sportingbet'
        },
        {
          company: 'Vivo (Telefônica)',
          role: 'Product Designer Especialista',
          start: 'Mar 2023',
          end: 'Jun 2024',
          desc: 'Uno de los fundadores del diseño de Vivo Fintech, responsable por tarjeta de crédito, seguros y cuenta digital. Construimos VivoPay desde cero, actuando como puente de UX entre Vivo e Itaú bajo normas LGPD.',
          link: '/es/cases/vivo-pay'
        },
        {
          company: 'Bradesco',
          role: 'Product Designer Senior',
          start: 'Dic 2022',
          end: 'Feb 2023',
          desc: 'Lideré el rediseño de Autoline, herramienta B2B de financiamiento automotriz para concesionarias, simplificando formularios complejos sin comprometer el compliance bancario.',
          link: '/es/cases/bradesco'
        },
        {
          company: 'Gen (General Shopping)',
          role: 'Product Designer Senior',
          start: 'Jul 2022',
          end: 'Dic 2022',
          desc: 'Lideré el rebranding de la plataforma B2B de gestión para locatarios. Estandaricé Ant Design System e investigué con usuarios para eliminar cuellos de botella operativos.'
        },
        {
          company: 'TradersClub (TC)',
          role: 'Product Designer',
          start: 'Mar 2021',
          end: 'Jun 2022',
          desc: 'Rol híbrido (diseño + React): construí el Design System B2B/B2C y desarrollé un sistema de automatización que redujo la creación de reportes de semanas a solo 15 minutos.',
          link: '/es/cases/traders-club'
        },
        {
          company: 'Rede Globo',
          role: 'Product Designer · Front-end Especialista',
          start: 'Mar 2017',
          end: 'Sep 2020',
          desc: 'Trabajé en la intersección entre diseño y front-end para G1, GE, GShow y Globo.com. Creé los formatos Parallax y FlyCarpet, adoptados por Google como estándar de mercado (+20% CTR).'
        }
      ]
    },
    footer: {
      eyebrow: '04 · CONTACTO',
      headlineStart: 'Construyamos algo ',
      headlineEm: 'memorable',
      headlineEnd: '.',
      cvLabel: 'Currículum',
      copyright: '© 2026 Victor Morais — Product Designer & Front-end Engineer. Todos los derechos reservados.',
      ndaNote: 'Los datos y métricas de los proyectos fueron protegidos respetando acuerdos de confidencialidad (NDA).'
    }
  }
};
