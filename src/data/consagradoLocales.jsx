import React from 'react';

export const consagradoLocales = {
  'pt-br': {
    hero: {
      tag: 'Projeto Autoral · Ecossistema SaaS & Fintech',
      tags: ['Product Design', 'React 19', 'Supabase Realtime', 'Split & NFC-e'],
      subtitle: 'O seu parceiro de rolê: ecossistema multi-app que elimina filas no bar com comanda digital no celular, divisão justa na mesa, KDS em tempo real, smart routing de pagamentos e split na fonte.',
      externalBtn: 'Acessar consagrado.app'
    },
    overview: {
      items: [
        { label: 'Produto', value: 'CONSAgrado (consagrado.app)' },
        { label: 'Meu papel', value: 'Founder · Product Design & Arquitetura' },
        { label: 'Ecossistema', value: '4 Apps (Landing, B2C, Staff, B2B Chefia)' },
        { label: 'Stack', value: 'React 19, Vite, Tailwind v4, Supabase' },
        { label: 'Monetização', value: 'Taxa 1% (piso R$ 1,99) · Split na fonte' },
        { label: 'Status', value: 'Em produção (Landing & B2C ativos)' },
      ]
    },
    context: {
      eyebrow: '01 · O Problema',
      title: 'A Fricção da Comanda Tradicional no Salão',
      p1: <>Pedir mais um chopp em um bar lotado ou fechar a conta de uma mesa com amigos ainda depende de bloquinhos de papel, espera pelo garçom, filas no caixa e cálculos confusos na hora de dividir. Para o dono do bar, sistemas legados cobram mensalidades caras e ainda sofrem com erros de lançamento e calotes.</>,
      p2: <>O <b>CONSAgrado</b> nasceu para resolver os dois lados sem desumanizar o rolê: o cliente escaneia o QR Code da mesa (sem precisar baixar app), pede e paga direto pelo celular via Pix ou Apple/Google Pay — enquanto o salão, o garçom e a cozinha operam sincronizados em tempo real, com <b>custo zero de mensalidade</b> para o estabelecimento.</>
    },
    ecosystem: {
      eyebrow: '02 · Ecossistema Multi-App',
      title: 'Quatro Aplicações Dedicadas, Uma Fonte da Verdade',
      p1: <>Em vez de espremer cliente, garçom e dono de bar na mesma tela, projetei uma arquitetura desacoplada sobre <b>Supabase (PostgreSQL + Realtime + Row Level Security)</b> com quatro interfaces especializadas para cada contexto de uso:</>,
      apps: [
        { icon: 'rocket', title: 'Landing & Funil B2B (consagrado.app)', desc: 'Site público com proposta B2C, página comercial /para-bares com Simulador Interativo de Economia (10 a 60 mesas), Duelo de Valores mobile-first e captação via WhatsApp.' },
        { icon: 'smartphone', title: 'App do Cliente (b2c.consagrado.app)', desc: 'Cardápio instantâneo na mesa, acompanhamento de preparo, Pix copia-e-cola dinâmico, Apple/Google Pay via Web Payments API e recibo digital com DANFE.' },
        { icon: 'users', title: 'App do Garçom (Staff)', desc: 'Acesso expresso por PIN de 4 dígitos (troca rápida de turno), fila sonora de chamados ("A caminho"), pedidos em 3 toques, comanda por CPF e baixa em maquininha externa/dinheiro.' },
        { icon: 'layers', title: 'Painel do Bar (B2B Chefia)', desc: 'Mapa de mesas ao vivo (Livre, Ocupada, Chamando, Pedindo Conta), Monitor KDS (A Fazer / Preparando / Pronto) por estação, pausa de item em 1 clique e Fábrica de QR Codes.' }
      ],
      captions: [
        'Landing oficial em consagrado.app — estética editorial escura e foco em agilidade.',
        'Simulador Interativo de Economia B2B em consagrado.app/para-bares (10 a 60 mesas).'
      ]
    },
    mechanics: {
      eyebrow: '03 · Regras de Negócio & UX de Salão',
      title: 'Jornadas Modeladas para a Vida Real de Bar',
      p1: <>Cada regra foi desenhada em cima de situações reais de atendimento — do casal que unifica a conta ao cliente que ficou sem bateria no meio da noite:</>,
      decisionLabel: 'Mecânicas-Chave do Produto',
      decisionP: <>
        <ul style={{ margin: '8px 0 8px 20px', paddingLeft: '16px', display: 'grid', gap: '10px' }}>
          <li><b>Puxar Comanda de Terceiros:</b> No fechamento, um usuário pode selecionar outra pessoa da mesa e cobrir os itens dela. A comanda coberta recebe status <code>PAGA_POR_TERCEIRO</code>, zera o saldo e exibe recibo individual.</li>
          <li><b>Contribuição Avulsa na Mesa:</b> Permite que alguém (ex: chefe no happy hour) pague um valor livre via <code>mesa_creditos</code>, abatendo o saldo total e recalculando proporcionalmente a conta de quem continua na mesa.</li>
          <li><b>Identificação Universal por CPF:</b> Clientes sem celular ou sem bateria têm a comanda aberta pelo Garçom via CPF + Primeiro Nome e resgatam o histórico automaticamente ao logar depois.</li>
          <li><b>Política Configurável da Casa:</b> O bar escolhe no painel B2B entre <b>Pague ao Pedir</b> (fast-casual, cai no KDS após liquidação) ou <b>Comanda Aberta</b> (salão tradicional), e o app B2C se adapta dinamicamente.</li>
          <li><b>Regra de Ouro de Cancelamento:</b> Autonomia total no B2C enquanto o item está <code>pending</code>; assim que a cozinha inicia (<code>preparing</code>), o cliente é bloqueado e apenas o Staff pode cancelar/estornar com motivo.</li>
          <li><b>Ciclo de Vida da Mesa ("Mesa que Roda"):</b> Cada abertura gera um <code>session_id</code> único. Ao encerrar a mesa, tokens antigos são invalidados para o próximo grupo entrar em sessão zerada.</li>
        </ul>
      </>
    },
    fintech: {
      eyebrow: '04 · Monetização, Smart Routing & Fiscal',
      title: 'Split na Fonte, Zero Bitributação e NFC-e Isolada',
      p1: <>Para viabilizar mensalidade zero para o bar sem abrir mão de margem e conformidade fiscal, a camada financeira foi arquitetada com roteamento inteligente entre adquirentes e emissão fiscal desacoplada:</>,
      highlights: [
        { icon: 'credit', title: 'Taxa Transparente (1% · Piso R$ 1,99)', desc: 'Fórmula max(R$ 1,99, Comanda × 0,01) exibida com clareza no resumo antes do pagamento.' },
        { icon: 'zap', title: 'Smart Routing Multi-Gateway', desc: 'Trilha PIX roteada para EfíBank/Asaas (centavos fixos no SPI); Cartão e Wallets via Pagar.me/Mercado Pago (antifraude e alta aprovação).' },
        { icon: 'trending', title: 'Split Automático na Liquidação', desc: 'Em uma conta de R$ 100 + R$ 10 gorjeta + R$ 1,99 taxa: R$ 100 vão direto ao Bar, R$ 10 ao Garçom (Lei da Gorjeta) e R$ 1,99 ao CONSAgrado.' },
        { icon: 'receipt', title: 'Microserviço Fiscal (NFC-e)', desc: 'Certificados A1 (.pfx) em vault isolado e fila assíncrona resistente a quedas da SEFAZ, anexando DANFE e QR Code ao recibo via webhook.' }
      ]
    },
    engineering: {
      eyebrow: '05 · Conectividade, Visão & Qualidade',
      title: 'Engenharia Resiliente e Evoluções Mapeadas',
      p1: <>Além do core em produção e testes automatizados em PT-BR com <b>Vitest + Testing Library</b>, o roadmap já contempla soluções para gargalos físicos de bares:</>,
      highlights: [
        { icon: 'database', title: 'Supabase Realtime, RLS & Estoque', desc: 'Sincronização instantânea B2C ↔ Garçom ↔ KDS, pausa de item em 1 clique e listagem de estoque ordenada por gravidade.' },
        { icon: 'shield', title: 'Wi-Fi Automático (Captive Hotspot)', desc: 'QR Code da mesa liberando acesso à rede do bar durante a comanda para resolver pubs subterrâneos sem sinal 4G/5G.' },
        { icon: 'sparkles', title: 'Rede "Parceiros de Rolê" (Pós-MVP)', desc: 'Descoberta de amigos no mesmo bar com opt-in explícito por sessão, amizade mútua obrigatória e sigilo total de consumo.' }
      ]
    },
    cta: {
      title: 'Quer conhecer o CONSAgrado no ar?',
      p1: 'Acesse o site oficial e o simulador B2B em produção ou me chame para conversar sobre produto, UX e arquitetura.',
      btnDown: 'Acessar consagrado.app',
      btnTalk: 'Falar comigo'
    }
  },
  'en': {
    hero: {
      tag: 'Side Project · SaaS & Fintech Ecosystem',
      tags: ['Product Design', 'React 19', 'Supabase Realtime', 'Split & Fiscal'],
      subtitle: 'Multi-app hospitality ecosystem that eliminates bar queues with mobile digital tabs, fair table splitting, live KDS, payment smart routing, and source-level split.',
      externalBtn: 'Visit consagrado.app'
    },
    overview: {
      items: [
        { label: 'Product', value: 'CONSAgrado (consagrado.app)' },
        { label: 'Role', value: 'Founder · Product Design & Architecture' },
        { label: 'Ecosystem', value: '4 Apps (Landing, B2C, Staff, B2B Admin)' },
        { label: 'Stack', value: 'React 19, Vite, Tailwind v4, Supabase' },
        { label: 'Monetization', value: '1% fee (R$ 1.99 floor) · Source split' },
        { label: 'Status', value: 'Live in production (Landing & B2C)' },
      ]
    },
    context: {
      eyebrow: '01 · The Problem',
      title: 'Friction in Traditional Bar Floor Operations',
      p1: <>Ordering another round in a packed bar or splitting a group tab still relies on paper slips, waiting for staff, register queues, and awkward math. Meanwhile, bar owners pay high monthly fees for legacy POS software.</>,
      p2: <><b>CONSAgrado</b> solves both sides without losing the social experience: guests scan the table QR code (no app download), order and pay via Pix or Apple/Google Pay — while floor staff and kitchen stay synced in real time with <b>zero monthly SaaS fee</b> for the venue.</>
    },
    ecosystem: {
      eyebrow: '02 · Multi-App Ecosystem',
      title: 'Four Dedicated Apps, One Source of Truth',
      p1: <>Rather than cramming guests, waiters, and owners into a single screen, I architected a decoupled system on <b>Supabase (PostgreSQL + Realtime + RLS)</b> with four purpose-built interfaces:</>,
      apps: [
        { icon: 'rocket', title: 'Landing & B2B Funnel (consagrado.app)', desc: 'Public B2C showcase and commercial /para-bares page featuring an Interactive Savings Simulator (10–60 tables), mobile-first Value Duel, and WhatsApp lead flow.' },
        { icon: 'smartphone', title: 'Guest App (b2c.consagrado.app)', desc: 'Instant table menu, live kitchen prep status, dynamic Pix QR/copy-paste, Apple/Google Pay via Web Payments API, and digital fiscal receipt.' },
        { icon: 'users', title: 'Waiter App (Staff)', desc: '4-digit PIN express login (fast shift handoff), audio-alert call queue, 3-tap floor ordering, CPF-linked tabs for dead-battery guests, and external card/cash settlement.' },
        { icon: 'layers', title: 'Bar Admin (B2B)', desc: 'Live color-coded table map, station-filtered KDS monitor (To Do / Preparing / Ready), 1-click item pause, severity-sorted inventory, and QR Code Factory.' }
      ],
      captions: [
        'Live landing page at consagrado.app — dark editorial aesthetic built for speed.',
        'Interactive B2B Savings Simulator at consagrado.app/para-bares (10 to 60 tables).'
      ]
    },
    mechanics: {
      eyebrow: '03 · Business Rules & Floor UX',
      title: 'Journeys Designed for Real Hospitality Edge Cases',
      p1: <>Every rule models real bar scenarios — from couples merging tabs to guests whose phone battery dies mid-evening:</>,
      decisionLabel: 'Core Product Mechanics',
      decisionP: <>
        <ul style={{ margin: '8px 0 8px 20px', paddingLeft: '16px', display: 'grid', gap: '10px' }}>
          <li><b>Cover Someone Else’s Tab:</b> Guests can pull another table member’s items into their checkout. The covered tab transitions to <code>PAGA_POR_TERCEIRO</code> with an individual receipt.</li>
          <li><b>Custom Table Contribution:</b> Anyone can drop a flat credit into <code>mesa_creditos</code> (e.g., happy hour sponsor), automatically recalculating remaining shares proportionally.</li>
          <li><b>Universal CPF Identification:</b> Guests without a phone have tabs opened by staff via CPF + First Name and automatically recover their history upon signing in later.</li>
          <li><b>Configurable Venue Policy:</b> Venues toggle between <b>Pay-as-you-Order</b> (hits KDS after payment) or <b>Open Tab</b>, and the B2C app adapts dynamically.</li>
          <li><b>Kitchen Cancellation Lock:</b> Self-service cancellation while <code>pending</code>; once <code>preparing</code> begins, only staff can void items with a reason.</li>
          <li><b>Clean Table Lifecycle:</b> Every table opening assigns a unique <code>session_id</code>, invalidating old tokens on close so the next group starts clean.</li>
        </ul>
      </>
    },
    fintech: {
      eyebrow: '04 · Monetization, Smart Routing & Fiscal',
      title: 'Source-Level Split, Zero Double Taxation & Isolated NFC-e',
      p1: <>To offer zero monthly fees to bars while preserving unit economics and tax compliance, the financial layer uses multi-gateway routing and isolated fiscal microservices:</>,
      highlights: [
        { icon: 'credit', title: 'Transparent Fee (1% · R$ 1.99 Floor)', desc: 'Clear max(R$ 1.99, Tab × 0.01) convenience fee displayed upfront before checkout.' },
        { icon: 'zap', title: 'Multi-Gateway Smart Routing', desc: 'PIX routed to EfíBank/Asaas (flat centavos via direct SPI); Cards & Wallets routed to Pagar.me/Mercado Pago for top approval rates.' },
        { icon: 'trending', title: 'Automatic Settlement Split', desc: 'On a R$ 100 tab + R$ 10 tip + R$ 1.99 fee: R$ 100 goes straight to the Bar, R$ 10 to the Waiter, and R$ 1.99 to CONSAgrado.' },
        { icon: 'receipt', title: 'Isolated Fiscal Service (NFC-e)', desc: 'A1 certificates (.pfx) stored in an isolated vault with async SEFAZ retry queues, attaching DANFE & QR Code to the guest receipt.' }
      ]
    },
    engineering: {
      eyebrow: '05 · Connectivity, Vision & Quality',
      title: 'Resilient Engineering & Mapped Roadmap',
      p1: <>Alongside production code and automated PT-BR test suites (<b>Vitest + Testing Library</b>), the roadmap addresses physical venue bottlenecks:</>,
      highlights: [
        { icon: 'database', title: 'Supabase Realtime, RLS & Inventory', desc: 'Instant B2C ↔ Staff ↔ KDS sync, 1-click menu pause, and severity-first inventory sorting.' },
        { icon: 'shield', title: 'Auto Wi-Fi (Captive Hotspot)', desc: 'Table QR code grants temporary venue Wi-Fi access during an open tab to solve basement/low-signal bars.' },
        { icon: 'sparkles', title: '"Parceiros de Rolê" Social Layer', desc: 'Post-MVP friend discovery at partner venues with explicit per-session opt-in, mutual friendship, and zero spend exposure.' }
      ]
    },
    cta: {
      title: 'Want to explore CONSAgrado live?',
      p1: 'Visit the live website and B2B simulator in production or reach out to discuss product, UX, and architecture.',
      btnDown: 'Visit consagrado.app',
      btnTalk: 'Get in touch'
    }
  },
  'es': {
    hero: {
      tag: 'Proyecto Propio · Ecosistema SaaS & Fintech',
      tags: ['Product Design', 'React 19', 'Supabase Realtime', 'Split & Fiscal'],
      subtitle: 'Ecosistema multi-app que elimina filas en bares con comanda digital en el celular, división justa en mesa, KDS en vivo, smart routing de pagos y split en origen.',
      externalBtn: 'Visitar consagrado.app'
    },
    overview: {
      items: [
        { label: 'Producto', value: 'CONSAgrado (consagrado.app)' },
        { label: 'Rol', value: 'Founder · Product Design & Arquitectura' },
        { label: 'Ecosistema', value: '4 Apps (Landing, B2C, Staff, B2B Admin)' },
        { label: 'Stack', value: 'React 19, Vite, Tailwind v4, Supabase' },
        { label: 'Monetización', value: 'Comisión 1% (mín. R$ 1,99) · Split en origen' },
        { label: 'Estado', value: 'En producción (Landing y B2C activos)' },
      ]
    },
    context: {
      eyebrow: '01 · El Problema',
      title: 'Fricción en la Operación Tradicional de Bares',
      p1: <>Pedir otra ronda en un bar lleno o dividir una cuenta grupal sigue dependiendo de papelitos, esperas al mesero y filas en caja, mientras los bares pagan mensualidades altas por software legado.</>,
      p2: <><b>CONSAgrado</b> resuelve ambos lados sin perder lo social: el cliente escanea el QR de la mesa (sin descargar app), pide y paga vía Pix o Apple/Google Pay, y el salón opera sincronizado con <b>costo mensual cero</b> para el local.</>
    },
    ecosystem: {
      eyebrow: '02 · Ecosistema Multi-App',
      title: 'Cuatro Aplicaciones Dedicadas, Una Única Verdad',
      p1: <>Arquitectura desacoplada sobre <b>Supabase (PostgreSQL + Realtime + RLS)</b> con cuatro interfaces especializadas:</>,
      apps: [
        { icon: 'rocket', title: 'Landing & Embudo B2B (consagrado.app)', desc: 'Sitio público con propuesta B2C, página /para-bares con Simulador Interactivo de Ahorro (10–60 mesas) y captura comercial por WhatsApp.' },
        { icon: 'smartphone', title: 'App del Cliente (b2c.consagrado.app)', desc: 'Menú instantáneo en mesa, estado de cocina en vivo, Pix dinámico, Apple/Google Pay vía Web Payments API y recibo fiscal.' },
        { icon: 'users', title: 'App del Mesero (Staff)', desc: 'Acceso expreso por PIN de 4 dígitos, cola sonora de llamados, pedidos en 3 toques, comanda por documento y cobro externo.' },
        { icon: 'layers', title: 'Panel del Bar (B2B)', desc: 'Mapa de mesas en vivo, Monitor KDS por estación, pausa de ítems en 1 clic, inventario por gravedad y Fábrica de QR Codes.' }
      ],
      captions: [
        'Landing oficial en consagrado.app — estética editorial oscura enfocada en agilidad.',
        'Simulador Interactivo de Ahorro B2B en consagrado.app/para-bares (10 a 60 mesas).'
      ]
    },
    mechanics: {
      eyebrow: '03 · Reglas de Negocio & UX',
      title: 'Jornadas Diseñadas para la Vida Real del Bar',
      p1: <>Cada regla responde a escenarios reales de salón:</>,
      decisionLabel: 'Mecánicas Clave del Producto',
      decisionP: <>
        <ul style={{ margin: '8px 0 8px 20px', paddingLeft: '16px', display: 'grid', gap: '10px' }}>
          <li><b>Cubrir Comanda de Terceros:</b> Permite pagar los ítems de otro integrante de la mesa, cerrando su cuenta con recibo individual.</li>
          <li><b>Contribución Libre en Mesa:</b> Abono directo a la mesa (<code>mesa_creditos</code>) recalculando proporcionalmente el saldo restante.</li>
          <li><b>Identificación Universal por Documento:</b> Clientes sin batería pueden ser atendidos por el staff y recuperar su historial luego.</li>
          <li><b>Política Configurable del Local:</b> Alterna entre <b>Paga al Pedir</b> o <b>Comanda Abierta</b> dinámicamente.</li>
          <li><b>Bloqueo de Cancelación en Cocina:</b> Autonomía en <code>pending</code>; una vez en <code>preparing</code>, solo el Staff puede anular.</li>
          <li><b>Ciclo de Vida de la Mesa:</b> Cada apertura usa un <code>session_id</code> único, invalidando tokens anteriores al cerrar.</li>
        </ul>
      </>
    },
    fintech: {
      eyebrow: '04 · Monetización, Smart Routing & Fiscal',
      title: 'Split en Origen, Cero Doble Tributación & NFC-e Aislada',
      p1: <>Capa financiera con enrutamiento inteligente entre adquirentes y servicio fiscal desacoplado:</>,
      highlights: [
        { icon: 'credit', title: 'Tarifa Transparente (1% · Mín. R$ 1,99)', desc: 'Fórmula clara mostrada antes del pago.' },
        { icon: 'zap', title: 'Smart Routing Multi-Gateway', desc: 'PIX vía EfíBank/Asaas y Tarjetas/Wallets vía Pagar.me/Mercado Pago para máxima aprobación.' },
        { icon: 'trending', title: 'Split Automático en Liquidación', desc: 'Separa consumo del Bar, propina del Mesero y tarifa de CONSAgrado en origen.' },
        { icon: 'receipt', title: 'Microservicio Fiscal (NFC-e)', desc: 'Certificados A1 en vault aislado y cola asíncrona ante caídas de SEFAZ.' }
      ]
    },
    engineering: {
      eyebrow: '05 · Conectividad, Visión & Calidad',
      title: 'Ingeniería Resiliente & Roadmap',
      p1: <>Además del core en producción y pruebas con <b>Vitest + Testing Library</b>:</>,
      highlights: [
        { icon: 'database', title: 'Supabase Realtime, RLS & Stock', desc: 'Sincronización instantánea B2C ↔ Staff ↔ KDS y ordenamiento de inventario por gravedad.' },
        { icon: 'shield', title: 'Wi-Fi Automático (Captive Hotspot)', desc: 'Acceso temporal al Wi-Fi del local al escanear la mesa en bares sin señal 4G/5G.' },
        { icon: 'sparkles', title: 'Red "Parceiros de Rolê" (Post-MVP)', desc: 'Descubrimiento de amigos con opt-in por sesión y privacidad total de consumo.' }
      ]
    },
    cta: {
      title: '¿Quieres ver CONSAgrado en vivo?',
      p1: 'Visita el sitio oficial y el simulador B2B en producción o conversemos sobre producto, UX y arquitectura.',
      btnDown: 'Visitar consagrado.app',
      btnTalk: 'Hablar conmigo'
    }
  }
};
