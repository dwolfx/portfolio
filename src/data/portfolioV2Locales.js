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
          bullets: [
            {
              label: 'Aluguel Garantido (Soluções Imobiliárias B2B)',
              text: 'Atuação via contrato terceiro nas frentes da Porto Bank, estruturando e evidenciando valor do produto para engajar corretores e parceiros na oferta aos seus clientes.'
            },
            {
              label: 'Pesquisa e Jornada de Contratação',
              text: 'Liderança de entrevistas com usuários para validar e evoluir a jornada de contratação dentro do ecossistema B2B.'
            },
            {
              label: 'Evolução Contínua nos Sites de Soluções Imobiliárias',
              text: 'Execução paralela de ajustes pontuais e melhorias de usabilidade nos fluxos digitais com base direta em feedbacks reais de usuários.'
            }
          ]
        },
        {
          company: 'Entain (SportingBet)',
          role: 'Product Designer Especialista',
          start: 'Ago 2024',
          end: 'Jan 2026',
          bullets: [
            {
              label: 'Conformidade e UX',
              text: 'Atuei na migração e validação legal das plataformas SportingBet e Betboo para o mercado brasileiro, garantindo aderência total à legislação local e o marco de serem as primeiras casas de apostas regularizadas no Brasil.'
            },
            {
              label: 'Retenção e Engajamento',
              text: 'Otimização da experiência na área de Cassino e usuários VIPs, focando na fidelização e impulsionando o crescimento da marca em solo brasileiro.'
            }
          ],
          link: '/pt-br/cases/sportingbet'
        },
        {
          company: 'Vivo (Telefônica Brasil)',
          role: 'Product Designer Especialista',
          start: 'Mar 2023',
          end: 'Jun 2024',
          bullets: [
            {
              label: 'Infraestrutura Fintech',
              text: 'Liderança no design da área de fintech, incluindo a criação da conta digital VivoPay e integração com o sistema PIX seguindo as normas do Banco Central e LGPD.'
            },
            {
              label: 'Cartões de Crédito',
              text: 'Definição da estratégia de design para o lançamento da nova área de cartões, criando interfaces intuitivas para o aplicativo e portal do cliente em conjunto com o Banco Itaú.'
            }
          ],
          link: '/pt-br/cases/vivo-pay'
        },
        {
          company: 'Banco Bradesco',
          role: 'Product Designer Sênior',
          start: 'Dez 2022',
          end: 'Mar 2023',
          bullets: [
            {
              label: 'Foco B2B e Eficiência',
              text: 'Otimização da experiência do vendedor em lojas de veículos, agilizando o processo de contratação de financiamento sem abrir mão das normas bancárias.'
            },
            {
              label: 'Mentoria Técnica',
              text: 'Mentoria de designers juniores durante o desenvolvimento da plataforma Autoline, preservando a consistência e identidade da marca.'
            }
          ],
          link: '/pt-br/cases/bradesco'
        },
        {
          company: 'Gen (General Shopping)',
          role: 'Product Designer Sênior',
          start: 'Jun 2022',
          end: 'Dez 2022',
          bullets: [
            {
              label: 'Rebranding & UX B2B',
              text: 'Liderei o rebranding da plataforma de gestão para lojistas, entregando um sistema mais robusto e simples de operar no dia a dia.'
            },
            {
              label: 'Eficiência Operacional',
              text: 'Reduzi tempo e custos do processo de design com a padronização de componentes (Ant Design System), garantindo adoção total pela equipe técnica e stakeholders.'
            }
          ]
        },
        {
          company: 'TradersClub (TC)',
          role: 'Product Designer Pleno · Front-End Especialista',
          start: 'Mar 2021',
          end: 'Jun 2022',
          bullets: [
            {
              label: 'Automação de Impacto',
              text: 'Criação da área B2B da empresa, desenvolvendo um sistema que reduziu o tempo de criação de relatórios de investimentos de semanas para apenas 30 minutos.'
            },
            {
              label: 'Escalabilidade',
              text: 'Construção e manutenção do Design System em React, segmentando arquiteturas B2B e B2C para garantir padronização.'
            }
          ],
          link: '/pt-br/cases/traders-club'
        },
        {
          company: 'Rede Globo',
          role: 'Product Designer · Front-End Especialista',
          start: 'Mar 2017',
          end: 'Set 2020',
          bullets: [
            {
              label: 'Performance e Conversão',
              text: 'Desenvolvimento de templates publicitários orientados a dados para G1, GE, GShow e Globo.com, gerando inovação e adequação ao mercado AdTech (+20% CTR).'
            },
            {
              label: 'Inovação Técnica',
              text: 'Criação dos formatos publicitários Parallax e FlyCarpet, posteriormente comercializados e adotados pelo Google como padrão de mercado.'
            }
          ]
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
          bullets: [
            {
              label: 'Aluguel Garantido (B2B Real Estate Solutions)',
              text: 'Working as a contractor across Porto Bank initiatives, structuring and demonstrating clear product value so brokers and partners actively offer it to clients.'
            },
            {
              label: 'Research & Contracting Journey',
              text: 'Led user interviews to validate and evolve the B2B contracting journey.'
            },
            {
              label: 'Continuous Real Estate Platform Improvements',
              text: 'Shipping targeted usability improvements across Real Estate Solutions web flows driven directly by real user feedback.'
            }
          ]
        },
        {
          company: 'Entain (SportingBet)',
          role: 'Staff / Lead Product Designer',
          start: 'Aug 2024',
          end: 'Jan 2026',
          bullets: [
            {
              label: 'Compliance & UX',
              text: 'Led the Brazilian localization and legal validation of SportingBet and Betboo, securing full compliance and the milestone of the first federally licensed betting platforms in Brazil.'
            },
            {
              label: 'Retention & Engagement',
              text: 'Optimized Casino and VIP journeys, driving user loyalty and accelerating brand consolidation in Brazil.'
            }
          ],
          link: '/en/cases/sportingbet'
        },
        {
          company: 'Vivo (Telefônica Brasil)',
          role: 'Specialist Product Designer',
          start: 'Mar 2023',
          end: 'Jun 2024',
          bullets: [
            {
              label: 'Fintech Infrastructure',
              text: 'Design leadership across Vivo Fintech, including building the VivoPay digital account and PIX integration under Central Bank and LGPD standards.'
            },
            {
              label: 'Credit Cards',
              text: 'Defined the design strategy for the credit card launch, crafting intuitive app and web experiences in partnership with Banco Itaú.'
            }
          ],
          link: '/en/cases/vivo-pay'
        },
        {
          company: 'Banco Bradesco',
          role: 'Senior Product Designer',
          start: 'Dec 2022',
          end: 'Mar 2023',
          bullets: [
            {
              label: 'B2B Focus & Efficiency',
              text: 'Streamlined the dealership salesperson workflow, accelerating automotive financing applications without compromising banking compliance.'
            },
            {
              label: 'Technical Mentorship',
              text: 'Mentored junior designers throughout the Autoline platform redesign while preserving brand consistency.'
            }
          ],
          link: '/en/cases/bradesco'
        },
        {
          company: 'Gen (General Shopping)',
          role: 'Senior Product Designer',
          start: 'Jun 2022',
          end: 'Dec 2022',
          bullets: [
            {
              label: 'Rebranding & B2B UX',
              text: 'Led the merchant management platform rebranding, delivering a more robust yet simpler daily workflow.'
            },
            {
              label: 'Operational Efficiency',
              text: 'Cut design time and costs by standardizing components (Ant Design System), achieving full adoption across engineering and stakeholders.'
            }
          ]
        },
        {
          company: 'TradersClub (TC)',
          role: 'Product Designer · Front-End Specialist',
          start: 'Mar 2021',
          end: 'Jun 2022',
          bullets: [
            {
              label: 'High-Impact Automation',
              text: 'Helped establish the B2B business unit, creating an automation workflow that cut fund report generation from weeks down to 30 minutes.'
            },
            {
              label: 'Scalability',
              text: 'Built and maintained the React Design System, segmenting B2B and B2C architectures for consistent scaling.'
            }
          ],
          link: '/en/cases/traders-club'
        },
        {
          company: 'Rede Globo',
          role: 'Product Designer · Front-End Specialist',
          start: 'Mar 2017',
          end: 'Sep 2020',
          bullets: [
            {
              label: 'Performance & Conversion',
              text: 'Built data-driven ad templates for G1, GE, GShow, and Globo.com, elevating AdTech innovation (+20% CTR lift).'
            },
            {
              label: 'Technical Innovation',
              text: 'Created the Parallax and FlyCarpet ad formats, later commercialized and adopted by Google as industry standards.'
            }
          ]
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
          bullets: [
            {
              label: 'Aluguel Garantido (Soluciones Inmobiliarias B2B)',
              text: 'Actuación mediante contrato externo en las iniciativas de Porto Bank, estructurando y evidenciando valor para que los corredores ofrezcan la solución a sus clientes.'
            },
            {
              label: 'Investigación y Jornada de Contratación',
              text: 'Liderazgo de entrevistas con usuarios para validar y evolucionar la jornada de contratación dentro del ecosistema B2B.'
            },
            {
              label: 'Mejora Continua en Soluciones Inmobiliarias',
              text: 'Ejecución paralela de ajustes puntuales y mejoras de usabilidad en los flujos digitales basados en feedback real de usuarios.'
            }
          ]
        },
        {
          company: 'Entain (SportingBet)',
          role: 'Product Designer Especialista',
          start: 'Ago 2024',
          end: 'Ene 2026',
          bullets: [
            {
              label: 'Conformidad y UX',
              text: 'Participé en la migración y validación legal de SportingBet y Betboo para Brasil, logrando total adherencia regulatoria y el hito de ser las primeras plataformas licenciadas.'
            },
            {
              label: 'Retención y Engagement',
              text: 'Optimización de la experiencia en Casino y usuarios VIP, impulsando la fidelización y consolidación de la marca.'
            }
          ],
          link: '/es/cases/sportingbet'
        },
        {
          company: 'Vivo (Telefônica Brasil)',
          role: 'Product Designer Especialista',
          start: 'Mar 2023',
          end: 'Jun 2024',
          bullets: [
            {
              label: 'Infraestructura Fintech',
              text: 'Liderazgo de diseño en el área fintech, incluyendo la cuenta digital VivoPay e integración con PIX bajo normas del Banco Central y LGPD.'
            },
            {
              label: 'Tarjetas de Crédito',
              text: 'Estrategia de diseño para el lanzamiento de tarjetas, creando interfaces intuitivas para la app y portal junto al Banco Itaú.'
            }
          ],
          link: '/es/cases/vivo-pay'
        },
        {
          company: 'Banco Bradesco',
          role: 'Product Designer Senior',
          start: 'Dic 2022',
          end: 'Mar 2023',
          bullets: [
            {
              label: 'Foco B2B y Eficiencia',
              text: 'Optimización del flujo del vendedor en concesionarias, agilizando la contratación de financiamiento sin perder cumplimiento bancario.'
            },
            {
              label: 'Mentoría Técnica',
              text: 'Mentoría a diseñadores junior durante la evolución de la plataforma Autoline, preservando la identidad de marca.'
            }
          ],
          link: '/es/cases/bradesco'
        },
        {
          company: 'Gen (General Shopping)',
          role: 'Product Designer Senior',
          start: 'Jun 2022',
          end: 'Dic 2022',
          bullets: [
            {
              label: 'Rebranding & UX B2B',
              text: 'Lideré el rebranding de la plataforma para locatarios, entregando un sistema más robusto y simple de operar.'
            },
            {
              label: 'Eficiencia Operativa',
              text: 'Reduje tiempos y costos estandarizando componentes con Ant Design System, logrando adopción total por ingeniería y stakeholders.'
            }
          ]
        },
        {
          company: 'TradersClub (TC)',
          role: 'Product Designer Pleno · Front-End Especialista',
          start: 'Mar 2021',
          end: 'Jun 2022',
          bullets: [
            {
              label: 'Automatización de Impacto',
              text: 'Creación del área B2B desarrollando un sistema que redujo la generación de reportes de inversión de semanas a solo 30 minutos.'
            },
            {
              label: 'Escalabilidad',
              text: 'Construcción y mantenimiento del Design System en React, segmentando arquitecturas B2B y B2C.'
            }
          ],
          link: '/es/cases/traders-club'
        },
        {
          company: 'Rede Globo',
          role: 'Product Designer · Front-End Especialista',
          start: 'Mar 2017',
          end: 'Sep 2020',
          bullets: [
            {
              label: 'Performance y Conversión',
              text: 'Desarrollo de plantillas publicitarias para G1, GE, GShow y Globo.com (+20% CTR).'
            },
            {
              label: 'Innovación Técnica',
              text: 'Creación de los formatos Parallax y FlyCarpet, posteriormente comercializados por Google como estándar de mercado.'
            }
          ]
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
