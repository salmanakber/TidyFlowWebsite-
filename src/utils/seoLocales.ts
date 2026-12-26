import type { SeoMeta, SeoPage } from "./seoTypes";

const homeKw = {
  en: "cleaning company software, contract cleaning software, contract cleaning management software, software for cleaning companies, best software for cleaning business, cleaning company management software, cleaning schedule software, cleaning scheduling software, cleaning software with checklists, cleaning software with photo proof, janitorial time tracking, commercial cleaning software, cleaning business software, cleaning management software, offline cleaning app, cleaner GPS tracking, cleaning payroll software, Google Sheets cleaning, TidyFlow",
};

export const seoLocales: Record<string, Record<SeoPage, SeoMeta>> = {
  en: {
    home: {
      title: "TidyFlow — Cleaning Operations Software | Web + Offline Field App",
      description:
        "Run cleaning ops in one place: web dashboard for scheduling and payroll, offline mobile app for GPS clock-in, checklists, and photo proof. 14-day free trial from $29/mo.",
      keywords: homeKw.en,
      canonicalPath: "/",
    },
    documentation: {
      title: "TidyFlow User Guide | Cleaning Software Docs",
      description:
        "How to run TidyFlow: Google Sheets sync, offline cleaner app, GPS clock-ins, task chat, QuickBooks invoices, payroll, rota, and Revenue AI — 11 languages.",
      keywords:
        "cleaning software user guide, janitorial app tutorial, Google Sheets cleaning sync, QuickBooks cleaning setup, offline cleaner app guide, TidyFlow documentation",
      canonicalPath: "/documentation",
    },
    features: {
      title: "Cleaning Software Features — Scheduling, GPS, Payroll & AI | TidyFlow",
      description:
        "Explore TidyFlow cleaning software features: rota scheduling, offline GPS timers, inspection checklists, photo proof, payroll, QuickBooks, Sheets sync, and AI workforce agents. Free 14-day trial.",
      keywords:
        "cleaning software features, janitorial scheduling software, cleaner GPS tracking app, cleaning payroll software, cleaning inspection software, offline cleaning software, AI workforce cleaning, commercial cleaning software, rota builder cleaning",
      canonicalPath: "/features",
    },
    pricing: {
      title: "Cleaning Software Pricing — From $29/mo | Free Trial | TidyFlow",
      description:
        "Transparent cleaning software pricing: Startup $29, Standard $79, Premium $149. Clear property/cleaner/invoice limits, self-serve billing, and a 14-day free trial.",
      keywords:
        "cleaning software pricing, janitorial software cost, cleaning business software plans, commercial cleaning software price, maid service software pricing, TidyFlow pricing, cleaning software $29",
      canonicalPath: "/pricing",
    },
    integrations: {
      title: "Cleaning Software Integrations | Guesty, Airbnb, Gusto",
      description:
        "Connect TidyFlow with Google Sheets, QuickBooks, Guesty, Airbnb, Gusto, vacation rental calendars, Xero, and Maps so jobs, invoices, and payroll stay in sync.",
      keywords:
        "cleaning software integrations, Guesty cleaning integration, Airbnb turnover cleaning software, Gusto payroll cleaning, vacation rental calendar cleaning, Google Sheets cleaning software, QuickBooks Online cleaning invoices",
      canonicalPath: "/integrations",
    },
    contact: {
      title: "Book a Cleaning Software Demo | TidyFlow",
      description:
        "See TidyFlow on your sites — offline app, GPS proof, Sheets sync, and payroll. Book a live demo or start a 14-day free trial.",
      keywords:
        "cleaning software demo, janitorial software trial, book cleaning software demo, TidyFlow contact",
      canonicalPath: "/contact",
    },
    personas: {
      title: "Cleaning Software for Owners, Managers & Cleaners",
      description:
        "Role-based workflows for cleaning company owners, operations managers, field cleaners, and facility clients.",
      keywords:
        "cleaning company owner software, cleaning manager dashboard, cleaner mobile app, facilities cleaning client portal",
      canonicalPath: "/personas",
    },
    "how-it-works": {
      title: "How Cleaning Ops Software Works | TidyFlow",
      description:
        "Sync your Google Sheet, dispatch jobs, track hours offline with GPS, approve payroll, and invoice clients in one cleaning operations pipeline.",
      keywords:
        "how cleaning software works, cleaning operations workflow, field to office cleaning sync, commercial cleaning process software",
      canonicalPath: "/how-it-works",
    },
  },
  pt: {
    home: {
      title: "Software para Empresas de Limpeza | TidyFlow",
      description:
        "Software de gestão de limpeza com app offline, ponto GPS, Google Sheets, faturas QuickBooks, folha de pagamento e fotos. Teste grátis 14 dias. Planos desde $25/mês.",
      keywords:
        "software empresa de limpeza, software de limpeza comercial, app faxineiros offline, gestão de limpeza, software faxina, software limpeza de escritório, software limpeza contratual, controle de ponto limpeza, GPS faxineiros, folha de pagamento limpeza, software dispatch limpeza, qualidade limpeza, Google Sheets limpeza, QuickBooks limpeza, TidyFlow",
      canonicalPath: "/",
    },
    documentation: {
      title: "Guia TidyFlow | Documentação Software de Limpeza",
      description:
        "Como usar TidyFlow: sync Google Sheets, app offline, ponto GPS, chat por tarefa, QuickBooks, folha, rota e Revenue AI — 11 idiomas.",
      keywords:
        "guia software limpeza, tutorial app faxineiros, sync Google Sheets limpeza, configurar QuickBooks limpeza, documentação TidyFlow",
      canonicalPath: "/documentation",
    },
    features: {
      title: "Funções Software de Limpeza | Agenda, GPS, Folha",
      description:
        "Agendamento por rota, temporizadores offline, geofence GPS, fotos, despacho IA, folha, QuickBooks e sync Sheets para empresas de limpeza.",
      keywords:
        "funções software limpeza, software escala faxineiros, app GPS limpeza, folha pagamento limpeza, rota limpeza, app campo offline, despacho IA limpeza",
      canonicalPath: "/features",
    },
    pricing: {
      title: "Preços Software de Limpeza | Planos TidyFlow",
      description:
        "Planos Startup ($25), Standard ($79) e Premium ($149) para empresas de limpeza. Limites claros, faturação self-service e teste de 14 dias.",
      keywords:
        "preço software limpeza, custo software faxina, planos software limpeza comercial, TidyFlow preços, software limpeza $25",
      canonicalPath: "/pricing",
    },
    integrations: {
      title: "Integrações de limpeza | Guesty, Airbnb, Gusto",
      description:
        "Ligue o TidyFlow ao Google Sheets, QuickBooks, Guesty, Airbnb, Gusto, calendários de aluguer de férias, Xero e Maps para manter trabalhos, faturas e salários alinhados.",
      keywords:
        "integrações software limpeza, Guesty limpeza, Airbnb turnover limpeza, Gusto folha de pagamento, calendário aluguer férias limpeza, Google Sheets limpeza, QuickBooks faturas limpeza",
      canonicalPath: "/integrations",
    },
    contact: {
      title: "Marcar Demo Software de Limpeza | TidyFlow",
      description:
        "Veja TidyFlow nos seus sites — app offline, prova GPS, Sheets e folha. Marque uma demo ou comece o teste de 14 dias.",
      keywords: "demo software limpeza, teste software faxina, agendar demo TidyFlow, contacto TidyFlow",
      canonicalPath: "/contact",
    },
    personas: {
      title: "Software de Limpeza para Donos, Gestores e Faxineiros",
      description:
        "Fluxos por função para donos de empresas de limpeza, gestores de operações, faxineiros de campo e clientes de facilities.",
      keywords:
        "software dono empresa limpeza, painel gestor limpeza, app faxineiro, portal cliente facilities",
      canonicalPath: "/personas",
    },
    "how-it-works": {
      title: "Como Funciona o Software de Operações de Limpeza",
      description:
        "Sincronize a planilha, despache trabalhos, registe horas offline com GPS, aprove a folha e fatura clientes num só pipeline.",
      keywords:
        "como funciona software limpeza, fluxo operações limpeza, sync campo escritório, processo limpeza comercial",
      canonicalPath: "/how-it-works",
    },
  },
  es: {
    home: {
      title: "Software para Empresas de Limpieza | TidyFlow",
      description:
        "Software de gestión de limpieza con app offline, fichaje GPS, Google Sheets, facturas QuickBooks, nómina y fotos. Prueba 14 días. Planes desde $25/mes.",
      keywords:
        "software empresa de limpieza, software limpieza comercial, app limpiadores offline, gestión de limpieza, software limpieza hogar, software limpieza de oficinas, software limpieza por contrato, control horario limpieza, GPS limpiadores, nómina limpieza, software despacho limpieza, control calidad limpieza, Google Sheets limpieza, QuickBooks limpieza, TidyFlow",
      canonicalPath: "/",
    },
    documentation: {
      title: "Guía TidyFlow | Documentación Software de Limpieza",
      description:
        "Cómo usar TidyFlow: sync Google Sheets, app offline, fichaje GPS, chat por tarea, QuickBooks, nómina, rota y Revenue AI — 11 idiomas.",
      keywords:
        "guía software limpieza, tutorial app limpiadores, sync Google Sheets limpieza, configurar QuickBooks limpieza, documentación TidyFlow",
      canonicalPath: "/documentation",
    },
    features: {
      title: "Funciones Software de Limpieza | Agenda, GPS, Nómina",
      description:
        "Rota, temporizadores offline, geovalla GPS, fotos, despacho IA, nómina, QuickBooks y sync Sheets para empresas de limpieza.",
      keywords:
        "funciones software limpieza, software turnos limpiadores, app GPS limpieza, nómina limpieza, rota limpieza, app campo offline",
      canonicalPath: "/features",
    },
    pricing: {
      title: "Precios Software de Limpieza | Planes TidyFlow",
      description:
        "Planes Startup ($25), Standard ($79) y Premium ($149) para empresas de limpieza. Límites claros, facturación self-service y prueba de 14 días.",
      keywords:
        "precio software limpieza, coste software limpieza, planes software limpieza comercial, precios TidyFlow",
      canonicalPath: "/pricing",
    },
    integrations: {
      title: "Integraciones de limpieza | Guesty, Airbnb, Gusto",
      description:
        "Conecta TidyFlow con Google Sheets, QuickBooks, Guesty, Airbnb, Gusto, calendarios de alquiler vacacional, Xero y Maps para que trabajos, facturas y nóminas sigan alineados.",
      keywords:
        "integraciones software limpieza, Guesty limpieza, Airbnb turnover limpieza, Gusto nómina limpieza, calendario alquiler vacacional, Google Sheets limpieza, QuickBooks facturas limpieza",
      canonicalPath: "/integrations",
    },
    contact: {
      title: "Reservar Demo Software de Limpieza | TidyFlow",
      description:
        "Prueba TidyFlow en tus sedes — app offline, prueba GPS, Sheets y nómina. Reserva una demo o empieza 14 días gratis.",
      keywords: "demo software limpieza, prueba software limpieza, agendar demo TidyFlow",
      canonicalPath: "/contact",
    },
    personas: {
      title: "Software de Limpieza para Dueños, Gerentes y Limpiadores",
      description:
        "Flujos por rol para dueños, gerentes de operaciones, limpiadores de campo y clientes de facilities.",
      keywords:
        "software dueño empresa limpieza, panel gerente limpieza, app limpiador, portal cliente facilities",
      canonicalPath: "/personas",
    },
    "how-it-works": {
      title: "Cómo Funciona el Software de Operaciones de Limpieza",
      description:
        "Sincroniza tu hoja, despacha trabajos, registra horas offline con GPS, aprueba nómina y factura clientes en un pipeline.",
      keywords:
        "cómo funciona software limpieza, flujo operaciones limpieza, sync campo oficina, proceso limpieza comercial",
      canonicalPath: "/how-it-works",
    },
  },
  fr: {
    home: {
      title: "Logiciel Entreprise de Nettoyage | TidyFlow",
      description:
        "Logiciel de gestion de nettoyage : app hors ligne, pointeuse GPS, Google Sheets, factures QuickBooks, paie et photos. Essai 14 jours. À partir de 25 $/mois.",
      keywords:
        "logiciel entreprise de nettoyage, logiciel nettoyage commercial, application agents hors ligne, gestion nettoyage, logiciel ménage, logiciel nettoyage bureaux, logiciel nettoyage sous contrat, pointeuse nettoyage, GPS agents, paie nettoyage, logiciel dispatch nettoyage, contrôle qualité nettoyage, Google Sheets nettoyage, QuickBooks nettoyage, TidyFlow",
      canonicalPath: "/",
    },
    documentation: {
      title: "Guide TidyFlow | Docs Logiciel de Nettoyage",
      description:
        "Utiliser TidyFlow : sync Google Sheets, app hors ligne, pointage GPS, chat par tâche, QuickBooks, paie, planning et Revenue AI — 11 langues.",
      keywords:
        "guide logiciel nettoyage, tutoriel app agents, sync Google Sheets nettoyage, QuickBooks nettoyage, documentation TidyFlow",
      canonicalPath: "/documentation",
    },
    features: {
      title: "Fonctions Logiciel Nettoyage | Planning, GPS, Paie",
      description:
        "Planning des rotations, minuteurs hors ligne, géofence GPS, photos, dispatch IA, paie, QuickBooks et sync Sheets.",
      keywords:
        "fonctions logiciel nettoyage, logiciel planning agents, app GPS nettoyage, paie nettoyage, planning rotation, app terrain hors ligne",
      canonicalPath: "/features",
    },
    pricing: {
      title: "Tarifs Logiciel de Nettoyage | Forfaits TidyFlow",
      description:
        "Forfaits Startup (25 $), Standard (79 $) et Premium (149 $) pour entreprises de nettoyage. Limites claires, facturation self-service, essai 14 jours.",
      keywords:
        "prix logiciel nettoyage, coût logiciel ménage, tarifs nettoyage commercial, prix TidyFlow",
      canonicalPath: "/pricing",
    },
    integrations: {
      title: "Intégrations nettoyage | Guesty, Airbnb, Gusto",
      description:
        "Connectez TidyFlow à Google Sheets, QuickBooks, Guesty, Airbnb, Gusto, calendriers de location saisonnière, Xero et Maps pour garder jobs, factures et paie alignés.",
      keywords:
        "intégrations logiciel nettoyage, Guesty nettoyage, Airbnb rotation nettoyage, Gusto paie nettoyage, calendrier location saisonnière, Google Sheets nettoyage, QuickBooks factures nettoyage",
      canonicalPath: "/integrations",
    },
    contact: {
      title: "Réserver une Démo Logiciel de Nettoyage",
      description:
        "Voyez TidyFlow sur vos sites — app hors ligne, preuves GPS, Sheets et paie. Démo live ou essai 14 jours.",
      keywords: "démo logiciel nettoyage, essai logiciel nettoyage, rendez-vous TidyFlow",
      canonicalPath: "/contact",
    },
    personas: {
      title: "Logiciel Nettoyage pour Dirigeants, Managers et Agents",
      description:
        "Parcours par rôle pour propriétaires, managers ops, agents terrain et clients facilities.",
      keywords:
        "logiciel dirigeant nettoyage, tableau de bord manager nettoyage, app agent, portail client facilities",
      canonicalPath: "/personas",
    },
    "how-it-works": {
      title: "Comment Fonctionne un Logiciel d'Ops Nettoyage",
      description:
        "Synchronisez la feuille, dispatchez les interventions, pointez hors ligne avec GPS, validez la paie et facturez dans un seul flux.",
      keywords:
        "comment fonctionne logiciel nettoyage, workflow opérations nettoyage, sync terrain bureau",
      canonicalPath: "/how-it-works",
    },
  },
  de: {
    home: {
      title: "Software für Reinigungsunternehmen | TidyFlow",
      description:
        "Reinigungsmanagement mit Offline-App, GPS-Stempel, Google Sheets, QuickBooks-Rechnungen, Lohn und Fotos. 14 Tage testen. Ab 25 $/Monat.",
      keywords:
        "Software Reinigungsunternehmen, Gebäudereinigung Software, Offline-App Reinigungskräfte, Reinigungsmanagement, Haushaltshilfe Software, Büroreinigung Software, Unterhaltsreinigung Software, Zeiterfassung Reinigung, GPS Reinigungskräfte, Lohn Reinigung, Disposition Reinigung, Qualitätskontrolle Reinigung, Google Sheets Reinigung, QuickBooks Reinigung, TidyFlow",
      canonicalPath: "/",
    },
    documentation: {
      title: "TidyFlow Handbuch | Reinigungssoftware-Doku",
      description:
        "TidyFlow nutzen: Google-Sheets-Sync, Offline-App, GPS, Task-Chat, QuickBooks, Lohn, Rota und Revenue AI — 11 Sprachen.",
      keywords:
        "Handbuch Reinigungssoftware, Tutorial Reinigungs-App, Google Sheets Reinigung, QuickBooks Reinigung einrichten, TidyFlow Dokumentation",
      canonicalPath: "/documentation",
    },
    features: {
      title: "Funktionen Reinigungssoftware | Planung, GPS, Lohn",
      description:
        "Rota-Planung, Offline-Timer, GPS-Geofence, Fotos, KI-Disposition, Lohn, QuickBooks und Sheets-Sync.",
      keywords:
        "Funktionen Reinigungssoftware, Schichtplanung Reinigung, GPS-App Reinigung, Lohnsoftware Reinigung, Offline Field-App",
      canonicalPath: "/features",
    },
    pricing: {
      title: "Preise Reinigungssoftware | TidyFlow-Tarife",
      description:
        "Startup (25 $), Standard (79 $) und Premium (149 $) für Reinigungsfirmen. Klare Limits, Self-Service-Abrechnung, 14 Tage Test.",
      keywords:
        "Preis Reinigungssoftware, Kosten Gebäudereinigung Software, Tarife Reinigungsfirma, TidyFlow Preise",
      canonicalPath: "/pricing",
    },
    integrations: {
      title: "Integrationen Reinigung | Guesty, Airbnb, Gusto",
      description:
        "Verbinden Sie TidyFlow mit Google Sheets, QuickBooks, Guesty, Airbnb, Gusto, Ferienvermietungskalendern, Xero und Maps, damit Jobs, Rechnungen und Löhne zusammenpassen.",
      keywords:
        "Integrationen Reinigungssoftware, Guesty Reinigung, Airbnb Turnover Reinigung, Gusto Lohn Reinigung, Ferienvermietung Kalender, Google Sheets Reinigung, QuickBooks Rechnungen Reinigung",
      canonicalPath: "/integrations",
    },
    contact: {
      title: "Demo Reinigungssoftware buchen | TidyFlow",
      description:
        "TidyFlow auf Ihren Objekten sehen — Offline-App, GPS-Nachweis, Sheets und Lohn. Demo oder 14-Tage-Test.",
      keywords: "Demo Reinigungssoftware, Test Gebäudereinigung Software, TidyFlow Kontakt",
      canonicalPath: "/contact",
    },
    personas: {
      title: "Reinigungssoftware für Inhaber, Leiter und Kräfte",
      description:
        "Rollen für Firmeninhaber, Operations-Leiter, Field-Kräfte und Facility-Kunden.",
      keywords:
        "Software Inhaber Reinigungsfirma, Dashboard Objektleiter, App Reinigungskraft, Kundenportal Facility",
      canonicalPath: "/personas",
    },
    "how-it-works": {
      title: "So Funktioniert Reinigungs-Ops-Software | TidyFlow",
      description:
        "Tabelle synchronisieren, Einsätze disponieren, Stunden offline mit GPS erfassen, Lohn freigeben und Kunden rechnen — in einer Pipeline.",
      keywords:
        "wie Reinigungssoftware funktioniert, Workflow Gebäudereinigung, Sync Feld Büro",
      canonicalPath: "/how-it-works",
    },
  },
  pl: {
    home: {
      title: "Oprogramowanie dla Firm Sprzątających | TidyFlow",
      description:
        "Zarządzanie sprzątaniem: aplikacja offline, wejście GPS, Google Sheets, faktury QuickBooks, płace i zdjęcia. 14 dni za darmo. Od 25 $/mies.",
      keywords:
        "oprogramowanie firma sprzątająca, software sprzątanie komercyjne, aplikacja sprzątacze offline, zarządzanie sprzątaniem, software sprzątanie domów, software sprzątanie biur, software sprzątanie kontraktowe, ewidencja czasu sprzątanie, GPS sprzątacze, płace sprzątanie, dyspozycja sprzątanie, kontrola jakości sprzątanie, Google Sheets sprzątanie, QuickBooks sprzątanie, TidyFlow",
      canonicalPath: "/",
    },
    documentation: {
      title: "Przewodnik TidyFlow | Dokumentacja Software Sprzątanie",
      description:
        "Jak obsługiwać TidyFlow: sync Google Sheets, aplikacja offline, GPS, czat zadań, QuickBooks, płace, grafiki i Revenue AI — 11 języków.",
      keywords:
        "przewodnik software sprzątanie, tutorial aplikacja sprzątacze, Google Sheets sprzątanie, QuickBooks sprzątanie, dokumentacja TidyFlow",
      canonicalPath: "/documentation",
    },
    features: {
      title: "Funkcje Software Sprzątanie | Grafik, GPS, Płace",
      description:
        "Grafik, timery offline, geofence GPS, zdjęcia, dyspozycja AI, płace, QuickBooks i sync Sheets.",
      keywords:
        "funkcje software sprzątanie, grafik sprzątacze, aplikacja GPS sprzątanie, płace sprzątanie, aplikacja terenowa offline",
      canonicalPath: "/features",
    },
    pricing: {
      title: "Cennik Software Sprzątanie | Plany TidyFlow",
      description:
        "Plany Startup (25 $), Standard (79 $) i Premium (149 $) dla firm sprzątających. Jasne limity, self-service i 14 dni trial.",
      keywords:
        "cena software sprzątanie, koszt oprogramowania sprzątanie, plany TidyFlow, cennik firma sprzątająca",
      canonicalPath: "/pricing",
    },
    integrations: {
      title: "Integracje sprzątania | Guesty, Airbnb, Gusto",
      description:
        "Połącz TidyFlow z Google Sheets, QuickBooks, Guesty, Airbnb, Gusto, kalendarzami wynajmu wakacyjnego, Xero i Maps, aby zlecenia, faktury i płace pozostały spójne.",
      keywords:
        "integracje software sprzątanie, Guesty sprzątanie, Airbnb turnover sprzątanie, Gusto płace sprzątanie, kalendarz wynajmu wakacyjnego, Google Sheets sprzątanie, QuickBooks faktury sprzątanie",
      canonicalPath: "/integrations",
    },
    contact: {
      title: "Umów Demo Software Sprzątanie | TidyFlow",
      description:
        "Zobacz TidyFlow na obiektach — aplikacja offline, dowód GPS, Sheets i płace. Demo lub 14 dni trial.",
      keywords: "demo software sprzątanie, test oprogramowania sprzątanie, kontakt TidyFlow",
      canonicalPath: "/contact",
    },
    personas: {
      title: "Software Sprzątanie dla Właścicieli, Menedżerów i Sprzątaczy",
      description:
        "Role dla właścicieli firm sprzątających, menedżerów operacji, sprzątaczy terenowych i klientów facilities.",
      keywords:
        "software właściciel firma sprzątająca, panel menedżera sprzątanie, aplikacja sprzątacz, portal klienta facilities",
      canonicalPath: "/personas",
    },
    "how-it-works": {
      title: "Jak Działa Software Operacji Sprzątania | TidyFlow",
      description:
        "Zsynchronizuj arkusz, wyślij zlecenia, licz godziny offline z GPS, zatwierdź płace i wystaw faktury w jednym pipeline.",
      keywords:
        "jak działa software sprzątanie, workflow operacje sprzątanie, sync teren biuro",
      canonicalPath: "/how-it-works",
    },
  },
  no: {
    home: {
      title: "Programvare for Rengjøringsbedrifter | TidyFlow",
      description:
        "Rengjøringsstyring med offline-app, GPS-stempling, Google Sheets, QuickBooks-fakturaer, lønn og bilder. 14 dagers prøve. Fra $25/mnd.",
      keywords:
        "programvare rengjøringsbedrift, programvare næringrengjøring, app renholdere offline, rengjøringsstyring, programvare hjemmerengjøring, programvare kontorrengjøring, kontraktrengjøring programvare, timeføring rengjøring, GPS renholdere, lønn rengjøring, utsendelse rengjøring, kvalitetskontroll rengjøring, Google Sheets rengjøring, QuickBooks rengjøring, TidyFlow",
      canonicalPath: "/",
    },
    documentation: {
      title: "TidyFlow-veiledning | Dokumentasjon Rengjøring",
      description:
        "Slik bruker du TidyFlow: Google Sheets-synk, offline-app, GPS, oppgavechat, QuickBooks, lønn, vaktliste og Revenue AI — 11 språk.",
      keywords:
        "veiledning rengjøringsprogramvare, opplæring app renholdere, Google Sheets rengjøring, QuickBooks rengjøring, TidyFlow dokumentasjon",
      canonicalPath: "/documentation",
    },
    features: {
      title: "Funksjoner Rengjøringsprogramvare | Plan, GPS, Lønn",
      description:
        "Vaktlister, offline-tidsur, GPS-geofence, bilder, AI-utsendelse, lønn, QuickBooks og Sheets-synk.",
      keywords:
        "funksjoner rengjøringsprogramvare, vaktliste renholdere, GPS-app rengjøring, lønn rengjøring, offline feltapp",
      canonicalPath: "/features",
    },
    pricing: {
      title: "Priser Rengjøringsprogramvare | TidyFlow-planer",
      description:
        "Startup ($25), Standard ($79) og Premium ($149) for rengjøringsbedrifter. Tydelige grenser, selvbetjent fakturering, 14 dagers prøve.",
      keywords:
        "pris rengjøringsprogramvare, kostnad programvare renhold, priser TidyFlow",
      canonicalPath: "/pricing",
    },
    integrations: {
      title: "Integrasjoner rengjøring | Guesty, Airbnb, Gusto",
      description:
        "Koble TidyFlow til Google Sheets, QuickBooks, Guesty, Airbnb, Gusto, ferieutleiekalendere, Xero og Maps slik at jobber, fakturaer og lønn holder tritt.",
      keywords:
        "integrasjoner rengjøring, Guesty rengjøring, Airbnb turnover rengjøring, Gusto lønn rengjøring, ferieutleiekalender, Google Sheets rengjøring, QuickBooks fakturaer rengjøring",
      canonicalPath: "/integrations",
    },
    contact: {
      title: "Bestill Demo Rengjøringsprogramvare | TidyFlow",
      description:
        "Se TidyFlow på objektene — offline-app, GPS-bevis, Sheets og lønn. Live demo eller 14 dagers prøve.",
      keywords: "demo rengjøringsprogramvare, prøve programvare renhold, TidyFlow kontakt",
      canonicalPath: "/contact",
    },
    personas: {
      title: "Rengjøringsprogramvare for Eiere, Ledere og Renholdere",
      description:
        "Roller for eiere, driftsledere, felt-renholdere og facilities-kunder.",
      keywords:
        "programvare eier rengjøringsbedrift, dashbord driftsleder, app renholder, kundportal facilities",
      canonicalPath: "/personas",
    },
    "how-it-works": {
      title: "Slik Fungerer Rengjørings-programvare | TidyFlow",
      description:
        "Synk arket, send jobber, før timer offline med GPS, godkjenn lønn og fakturer kunder i én pipeline.",
      keywords:
        "hvordan rengjøringsprogramvare virker, arbeidsflyt rengjøringsdrift, synk felt kontor",
      canonicalPath: "/how-it-works",
    },
  },
  sv: {
    home: {
      title: "Programvara för Städföretag | TidyFlow",
      description:
        "Städledning med offline-app, GPS-stämpling, Google Sheets, QuickBooks-fakturor, lön och foton. 14 dagars test. Från $25/mån.",
      keywords:
        "programvara städföretag, programvara kommersiell städning, app städare offline, städledning, programvara hemstädning, programvara kontorsstädning, kontraktsstädning programvara, tidrapportering städning, GPS städare, lön städning, utskick städning, kvalitetskontroll städning, Google Sheets städning, QuickBooks städning, TidyFlow",
      canonicalPath: "/",
    },
    documentation: {
      title: "TidyFlow-guide | Dokumentation Städprogramvara",
      description:
        "Så använder du TidyFlow: Google Sheets-synk, offline-app, GPS, uppgiftschatt, QuickBooks, lön, schema och Revenue AI — 11 språk.",
      keywords:
        "guide städprogramvara, handledning app städare, Google Sheets städning, QuickBooks städning, TidyFlow dokumentation",
      canonicalPath: "/documentation",
    },
    features: {
      title: "Funktioner Städprogramvara | Schema, GPS, Lön",
      description:
        "Schema, offline-timers, GPS-geofence, foton, AI-utskick, lön, QuickBooks och Sheets-synk.",
      keywords:
        "funktioner städprogramvara, schema städare, GPS-app städning, lön städning, offline fältapp",
      canonicalPath: "/features",
    },
    pricing: {
      title: "Priser Städprogramvara | TidyFlow-planer",
      description:
        "Startup ($25), Standard ($79) och Premium ($149) för städföretag. Tydliga gränser, self-service och 14 dagars test.",
      keywords:
        "pris städprogramvara, kostnad programvara städning, priser TidyFlow",
      canonicalPath: "/pricing",
    },
    integrations: {
      title: "Integrationer städning | Guesty, Airbnb, Gusto",
      description:
        "Koppla TidyFlow till Google Sheets, QuickBooks, Guesty, Airbnb, Gusto, semesteruthyrningskalendrar, Xero och Maps så att jobb, fakturor och löner hänger ihop.",
      keywords:
        "integrationer städprogramvara, Guesty städning, Airbnb turnover städning, Gusto lön städning, semesteruthyrningskalender, Google Sheets städning, QuickBooks fakturor städning",
      canonicalPath: "/integrations",
    },
    contact: {
      title: "Boka Demo Städprogramvara | TidyFlow",
      description:
        "Se TidyFlow på objekten — offline-app, GPS-bevis, Sheets och lön. Live-demo eller 14 dagars test.",
      keywords: "demo städprogramvara, prova städprogramvara, TidyFlow kontakt",
      canonicalPath: "/contact",
    },
    personas: {
      title: "Städprogramvara för Ägare, Chefer och Städare",
      description:
        "Flöden för ägare, driftschefer, fältstädare och facility-kunder.",
      keywords:
        "programvara ägare städföretag, dashboard driftschef, app städare, kundportal facilities",
      canonicalPath: "/personas",
    },
    "how-it-works": {
      title: "Så Fungerar Städdriftsprogramvara | TidyFlow",
      description:
        "Synka arket, skicka jobb, rapportera tid offline med GPS, godkänn lön och fakturera i en pipeline.",
      keywords:
        "hur städprogramvara fungerar, arbetsflöde städdrift, synk fält kontor",
      canonicalPath: "/how-it-works",
    },
  },
  it: {
    home: {
      title: "Software per Imprese di Pulizia | TidyFlow",
      description:
        "Gestione pulizie con app offline, timbratura GPS, Google Sheets, fatture QuickBooks, buste paga e foto. Prova 14 giorni. Da $25/mese.",
      keywords:
        "software impresa di pulizia, software pulizie commerciali, app addetti offline, gestione pulizie, software pulizie domestiche, software pulizie uffici, software pulizie su contratto, rilevazione presenze pulizie, GPS addetti pulizie, buste paga pulizie, dispatch pulizie, controllo qualità pulizie, Google Sheets pulizie, QuickBooks pulizie, TidyFlow",
      canonicalPath: "/",
    },
    documentation: {
      title: "Guida TidyFlow | Documentazione Software Pulizie",
      description:
        "Come usare TidyFlow: sync Google Sheets, app offline, GPS, chat per task, QuickBooks, buste paga, turni e Revenue AI — 11 lingue.",
      keywords:
        "guida software pulizie, tutorial app addetti, Google Sheets pulizie, QuickBooks pulizie, documentazione TidyFlow",
      canonicalPath: "/documentation",
    },
    features: {
      title: "Funzioni Software Pulizie | Turni, GPS, Buste Paga",
      description:
        "Turni, timer offline, geofence GPS, foto, dispatch IA, buste paga, QuickBooks e sync Sheets.",
      keywords:
        "funzioni software pulizie, pianificazione turni pulizie, app GPS pulizie, buste paga pulizie, app campo offline",
      canonicalPath: "/features",
    },
    pricing: {
      title: "Prezzi Software Pulizie | Piani TidyFlow",
      description:
        "Piani Startup ($25), Standard ($79) e Premium ($149) per imprese di pulizie. Limiti chiari, billing self-service, prova 14 giorni.",
      keywords:
        "prezzo software pulizie, costo software impresa pulizie, piani TidyFlow, tariffe pulizie commerciali",
      canonicalPath: "/pricing",
    },
    integrations: {
      title: "Integrazioni pulizie | Guesty, Airbnb, Gusto",
      description:
        "Collega TidyFlow a Google Sheets, QuickBooks, Guesty, Airbnb, Gusto, calendari di affitti vacanza, Xero e Maps così lavori, fatture e paghe restano allineati.",
      keywords:
        "integrazioni software pulizie, Guesty pulizie, Airbnb turnover pulizie, Gusto paghe pulizie, calendario affitti vacanza, Google Sheets pulizie, QuickBooks fatture pulizie",
      canonicalPath: "/integrations",
    },
    contact: {
      title: "Prenota Demo Software Pulizie | TidyFlow",
      description:
        "Vedi TidyFlow sui tuoi siti — app offline, prove GPS, Sheets e buste paga. Demo live o prova 14 giorni.",
      keywords: "demo software pulizie, prova software pulizie, contatto TidyFlow",
      canonicalPath: "/contact",
    },
    personas: {
      title: "Software Pulizie per Titolari, Manager e Addetti",
      description:
        "Flussi per titolari, operations manager, addetti sul campo e clienti facilities.",
      keywords:
        "software titolare impresa pulizie, dashboard manager pulizie, app addetto pulizie, portale cliente facilities",
      canonicalPath: "/personas",
    },
    "how-it-works": {
      title: "Come Funziona il Software Operativo per le Pulizie",
      description:
        "Sincronizza il foglio, smista i lavori, registra ore offline con GPS, approva buste paga e fattura i clienti in un'unica pipeline.",
      keywords:
        "come funziona software pulizie, workflow operazioni pulizie, sync campo ufficio",
      canonicalPath: "/how-it-works",
    },
  },
  ar: {
    home: {
      title: "برنامج شركات التنظيف | TidyFlow",
      description:
        "إدارة شركات التنظيف بتطبيق دون إنترنت، تسجيل حضور GPS، Google Sheets، فواتير QuickBooks، رواتب وصور. تجربة 14 يوماً. خطط من 25$ شهرياً.",
      keywords:
        "برنامج شركات التنظيف, برنامج تنظيف تجاري, تطبيق منظفين دون إنترنت, إدارة التنظيف, برنامج تنظيف منازل, برنامج تنظيف مكاتب, برنامج تنظيف تعاقدي, تتبع وقت التنظيف, GPS للمنظفين, رواتب التنظيف, توزيع مهام التنظيف, ضبط جودة التنظيف, Google Sheets تنظيف, QuickBooks تنظيف, TidyFlow",
      canonicalPath: "/",
    },
    documentation: {
      title: "دليل TidyFlow | توثيق برنامج التنظيف",
      description:
        "كيف تستخدم TidyFlow: مزامنة Google Sheets، تطبيق دون إنترنت، GPS، دردشة المهام، QuickBooks، الرواتب والورديات وRevenue AI — 11 لغة.",
      keywords:
        "دليل برنامج التنظيف, شرح تطبيق المنظفين, Google Sheets تنظيف, إعداد QuickBooks تنظيف, توثيق TidyFlow",
      canonicalPath: "/documentation",
    },
    features: {
      title: "ميزات برنامج التنظيف | جدولة وGPS ورواتب",
      description:
        "جداول الورديات، مؤقتات دون إنترنت، سياج GPS، صور، توزيع بالذكاء الاصطناعي، رواتب، QuickBooks ومزامنة Sheets.",
      keywords:
        "ميزات برنامج التنظيف, جدولة المنظفين, تطبيق GPS تنظيف, رواتب التنظيف, تطبيق ميداني دون إنترنت",
      canonicalPath: "/features",
    },
    pricing: {
      title: "أسعار برنامج التنظيف | خطط TidyFlow",
      description:
        "خطط Startup (25$)، Standard (79$) وPremium (149$) لشركات التنظيف. حدود واضحة، فوترة ذاتية وتجربة 14 يوماً.",
      keywords:
        "سعر برنامج التنظيف, تكلفة برنامج شركات التنظيف, أسعار TidyFlow",
      canonicalPath: "/pricing",
    },
    integrations: {
      title: "تكاملات التنظيف | Guesty وAirbnb وGusto",
      description:
        "اربط TidyFlow مع Google Sheets وQuickBooks وGuesty وAirbnb وGusto وتقويمات الإيجار السياحي وXero وMaps حتى تبقى المهام والفواتير والرواتب متناسقة.",
      keywords:
        "تكاملات برنامج تنظيف, Guesty تنظيف, Airbnb تنظيف, Gusto رواتب تنظيف, تقويم إيجار سياحي, Google Sheets تنظيف, QuickBooks فواتير تنظيف",
      canonicalPath: "/integrations",
    },
    contact: {
      title: "احجز عرضاً لبرنامج التنظيف | TidyFlow",
      description:
        "شاهد TidyFlow في مواقعك — تطبيق دون إنترنت، إثبات GPS، Sheets ورواتب. عرض مباشر أو تجربة 14 يوماً.",
      keywords: "عرض برنامج تنظيف, تجربة برنامج تنظيف, تواصل TidyFlow",
      canonicalPath: "/contact",
    },
    personas: {
      title: "برنامج تنظيف للمالكين والمديرين والمنظفين",
      description:
        "مسارات حسب الدور لأصحاب شركات التنظيف ومديري العمليات والمنظفين الميدانيين وعملاء المرافق.",
      keywords:
        "برنامج مالك شركة تنظيف, لوحة مدير تنظيف, تطبيق المنظف, بوابة عميل المرافق",
      canonicalPath: "/personas",
    },
    "how-it-works": {
      title: "كيف يعمل برنامج عمليات التنظيف | TidyFlow",
      description:
        "زامن الجدول، وزّع المهام، سجّل الساعات دون إنترنت عبر GPS، اعتمد الرواتب وأصدر الفواتير في مسار واحد.",
      keywords:
        "كيف يعمل برنامج التنظيف, سير عمل عمليات التنظيف, مزامنة الميدان والمكتب",
      canonicalPath: "/how-it-works",
    },
  },
  cn: {
    home: {
      title: "保洁公司软件 | TidyFlow",
      description:
        "保洁管理软件：离线 App、GPS 打卡、Google 表格、QuickBooks 发票、工资与照片举证。免费试用 14 天。套餐低至 $25/月。",
      keywords:
        "保洁公司软件, 商业保洁软件, 离线保洁 App, 保洁管理, 家政软件, 写字楼保洁软件, 合同保洁软件, 保洁工时统计, 保洁 GPS, 保洁工资, 保洁派工, 保洁质检, Google 表格保洁, QuickBooks 保洁发票, TidyFlow",
      canonicalPath: "/",
    },
    documentation: {
      title: "TidyFlow 使用指南 | 保洁软件文档",
      description:
        "如何使用 TidyFlow：Google 表格同步、离线 App、GPS 打卡、任务聊天、QuickBooks、工资、排班与 Revenue AI — 11 种语言。",
      keywords:
        "保洁软件指南, 保洁 App 教程, Google 表格保洁同步, QuickBooks 保洁设置, TidyFlow 文档",
      canonicalPath: "/documentation",
    },
    features: {
      title: "保洁软件功能 | 排班、GPS、工资",
      description:
        "轮班排班、离线计时、GPS 围栏、照片举证、AI 派工、工资、QuickBooks 与表格同步。",
      keywords:
        "保洁软件功能, 保洁排班软件, 保洁 GPS App, 保洁工资软件, 离线外勤 App",
      canonicalPath: "/features",
    },
    pricing: {
      title: "保洁软件价格 | TidyFlow 套餐",
      description:
        "Startup（$25）、Standard（$79）与 Premium（$149）套餐。限额清晰、自助计费，14 天免费试用。",
      keywords:
        "保洁软件价格, 保洁公司软件费用, TidyFlow 价格, 商业保洁软件报价",
      canonicalPath: "/pricing",
    },
    integrations: {
      title: "保洁软件集成 | Guesty、Airbnb、Gusto",
      description:
        "将 TidyFlow 连接到 Google 表格、QuickBooks、Guesty、Airbnb、Gusto、度假租赁日历、Xero 和地图，让任务、发票和工资保持同步。",
      keywords:
        "保洁软件集成, Guesty 保洁, Airbnb 退房保洁, Gusto 保洁工资, 度假租赁日历, Google 表格保洁, QuickBooks 保洁发票",
      canonicalPath: "/integrations",
    },
    contact: {
      title: "预约保洁软件演示 | TidyFlow",
      description:
        "在你的现场查看 TidyFlow — 离线 App、GPS 举证、表格与工资。预约演示或开始 14 天试用。",
      keywords: "保洁软件演示, 保洁软件试用, TidyFlow 联系",
      canonicalPath: "/contact",
    },
    personas: {
      title: "面向老板、经理与保洁员的保洁软件",
      description:
        "为保洁公司老板、运营经理、现场保洁员和设施客户提供角色化流程。",
      keywords:
        "保洁公司老板软件, 保洁经理看板, 保洁员 App, 设施客户门户",
      canonicalPath: "/personas",
    },
    "how-it-works": {
      title: "保洁运营软件如何运作 | TidyFlow",
      description:
        "同步表格、派发任务、离线 GPS 记工时、审批工资并为客户开票，一条流水线完成。",
      keywords:
        "保洁软件如何运作, 保洁运营流程, 现场与办公室同步",
      canonicalPath: "/how-it-works",
    },
  },
};

export const extraPageSeo: Record<
  "blog" | "careers" | "download" | "ai-workforce" | "mcp",
  Record<string, { title: string; description: string; keywords: string }>
> = {
  "ai-workforce": {
    en: {
      title: "AI Workforce for Cleaning Companies | TidyFlow AI Operations Team",
      description:
        "Hire named AI operations agents inside TidyFlow. Chat, run live standup meetings, and control every action with Off, Ask, and Auto permissions. Included on Standard and Premium plans.",
      keywords:
        "AI workforce for cleaning companies, AI operations agents cleaning, cleaning company AI assistant, janitorial AI software, TidyFlow AI workforce, AI dispatch cleaning, cleaning operations AI",
    },
    pt: {
      title: "Força de Trabalho IA para Empresas de Limpeza | TidyFlow",
      description:
        "Contrate agentes de IA nomeados no TidyFlow. Chat, reuniões ao vivo e permissões Off, Ask e Auto. Incluído nos planos Standard e Premium.",
      keywords: "IA empresas limpeza, agentes IA operações, TidyFlow AI workforce",
    },
    es: {
      title: "Fuerza Laboral IA para Empresas de Limpieza | TidyFlow",
      description:
        "Contrata agentes de IA con nombre en TidyFlow. Chat, reuniones en vivo y permisos Off, Ask y Auto. Incluido en Standard y Premium.",
      keywords: "IA empresas limpieza, agentes IA operaciones, TidyFlow AI workforce",
    },
    fr: {
      title: "Workforce IA pour Entreprises de Nettoyage | TidyFlow",
      description:
        "Recrutez des agents IA nommés dans TidyFlow. Chat, réunions live et permissions Off, Ask et Auto. Inclus en Standard et Premium.",
      keywords: "IA entreprises nettoyage, agents IA operations, TidyFlow AI workforce",
    },
    de: {
      title: "KI-Workforce für Reinigungsfirmen | TidyFlow",
      description:
        "Benannte KI-Agenten in TidyFlow einstellen. Chat, Live-Standups und Off-, Ask- und Auto-Berechtigungen. Enthalten in Standard und Premium.",
      keywords: "KI Reinigungsfirma, KI Operations Agenten, TidyFlow AI Workforce",
    },
    pl: {
      title: "Zespół AI dla firm sprzątających | TidyFlow",
      description:
        "Zatrudnij nazwanych agentów AI w TidyFlow. Czat, spotkania na żywo i uprawnienia Off, Ask i Auto. W planach Standard i Premium.",
      keywords: "AI firmy sprzątające, agenci AI operacje, TidyFlow AI workforce",
    },
    no: {
      title: "AI-arbeidsstyrke for rengjøringsbedrifter | TidyFlow",
      description:
        "Ansett navngitte AI-agenter i TidyFlow. Chat, live standup og Off, Ask og Auto. Inkludert i Standard og Premium.",
      keywords: "AI rengjøring, AI operasjonsagenter, TidyFlow AI workforce",
    },
    sv: {
      title: "AI-arbetsstyrka för städföretag | TidyFlow",
      description:
        "Anställ namngivna AI-agenter i TidyFlow. Chatt, live standup och Off, Ask och Auto. Ingår i Standard och Premium.",
      keywords: "AI städföretag, AI driftagenter, TidyFlow AI workforce",
    },
    it: {
      title: "Workforce IA per imprese di pulizia | TidyFlow",
      description:
        "Assumi agenti IA con nome in TidyFlow. Chat, standup live e permessi Off, Ask e Auto. Incluso in Standard e Premium.",
      keywords: "IA imprese pulizie, agenti IA operations, TidyFlow AI workforce",
    },
    ar: {
      title: "فريق عمل بالذكاء الاصطناعي لشركات التنظيف | TidyFlow",
      description:
        "وظّف وكلاء ذكاء اصطناعي بأسماء داخل TidyFlow. دردشة واجتماعات مباشرة وصلاحيات Off وAsk وAuto. متاح في Standard وPremium.",
      keywords: "ذكاء اصطناعي تنظيف, وكلاء عمليات, TidyFlow AI workforce",
    },
    cn: {
      title: "保洁公司 AI 运营团队 | TidyFlow",
      description: "在 TidyFlow 中聘用具名 AI 运营助手。支持文字、语音会议，并用 Off、Ask、Auto 控制每项操作。Standard 与 Premium 包含。",
      keywords: "保洁 AI, 运营智能体, TidyFlow AI workforce",
    },
  },
  mcp: {
    en: {
      title: "TidyFlow MCP — Run Cleaning Operations from ChatGPT & Claude",
      description:
        "Connect ChatGPT and Claude to TidyFlow. Ask about jobs, turnovers, late crews, and billing in plain language, then keep your cleaning company moving.",
      keywords:
        "TidyFlow MCP, ChatGPT cleaning software, Claude AI cleaning operations, automate cleaning company with AI, connect ChatGPT to cleaning schedule, cleaning company AI assistant",
    },
    pt: {
      title: "TidyFlow MCP — Operações de limpeza no ChatGPT e Claude",
      description:
        "Ligue o ChatGPT e o Claude ao TidyFlow. Pergunte sobre trabalhos, turnovers e faturação em linguagem simples.",
      keywords: "TidyFlow MCP, ChatGPT limpeza, Claude operações limpeza",
    },
    es: {
      title: "TidyFlow MCP — Opera la limpieza desde ChatGPT y Claude",
      description:
        "Conecta ChatGPT y Claude con TidyFlow. Pregunta por trabajos, rotaciones y facturación en lenguaje claro.",
      keywords: "TidyFlow MCP, ChatGPT limpieza, Claude operaciones limpieza",
    },
    fr: {
      title: "TidyFlow MCP — Pilotez le nettoyage depuis ChatGPT et Claude",
      description:
        "Connectez ChatGPT et Claude à TidyFlow. Demandez les jobs, rotations et factures en langage simple.",
      keywords: "TidyFlow MCP, ChatGPT nettoyage, Claude opérations nettoyage",
    },
    de: {
      title: "TidyFlow MCP — Reinigungseinsätze mit ChatGPT und Claude steuern",
      description:
        "Verbinden Sie ChatGPT und Claude mit TidyFlow. Fragen Sie nach Jobs, Turnovers und Abrechnung in klarer Sprache.",
      keywords: "TidyFlow MCP, ChatGPT Reinigung, Claude Reinigungsbetrieb",
    },
    pl: {
      title: "TidyFlow MCP — Prowadź sprzątanie z ChatGPT i Claude",
      description:
        "Połącz ChatGPT i Claude z TidyFlow. Pytaj o zlecenia, turnover i faktury prostym językiem.",
      keywords: "TidyFlow MCP, ChatGPT sprzątanie, Claude operacje",
    },
    no: {
      title: "TidyFlow MCP — Styr renhold fra ChatGPT og Claude",
      description:
        "Koble ChatGPT og Claude til TidyFlow. Spør om jobber, turnovers og fakturering på vanlig språk.",
      keywords: "TidyFlow MCP, ChatGPT renhold, Claude drift",
    },
    sv: {
      title: "TidyFlow MCP — Styr städningen från ChatGPT och Claude",
      description:
        "Koppla ChatGPT och Claude till TidyFlow. Fråga om jobb, turnovers och fakturering på vanlig svenska.",
      keywords: "TidyFlow MCP, ChatGPT städ, Claude drift",
    },
    it: {
      title: "TidyFlow MCP — Gestisci le pulizie da ChatGPT e Claude",
      description:
        "Collega ChatGPT e Claude a TidyFlow. Chiedi di lavori, turnover e fatture in linguaggio semplice.",
      keywords: "TidyFlow MCP, ChatGPT pulizie, Claude operazioni",
    },
    ar: {
      title: "TidyFlow MCP — إدارة التنظيف عبر ChatGPT وClaude",
      description:
        "اربط ChatGPT وClaude مع TidyFlow. اسأل عن المهام والتسليم والفوترة بلغة واضحة.",
      keywords: "TidyFlow MCP, ChatGPT تنظيف, Claude عمليات",
    },
    cn: {
      title: "TidyFlow MCP — 用 ChatGPT 与 Claude 管理保洁运营",
      description: "将 ChatGPT 与 Claude 连接到 TidyFlow。用日常语言询问任务、退房保洁与开票进度。",
      keywords: "TidyFlow MCP, ChatGPT 保洁, Claude 运营",
    },
  },
  download: {
    en: {
      title: "Download TidyFlow — Mac, Windows & Mobile Apps",
      description:
        "Download TidyFlow for Mac and Windows. Get the iOS and Android apps for schedules, GPS clocks, and offline checklists — one account for office and field.",
      keywords:
        "download TidyFlow, TidyFlow Mac, TidyFlow Windows, cleaning software download, TidyFlow desktop app, TidyFlow iOS, TidyFlow Android",
    },
    pt: {
      title: "Baixar TidyFlow — Mac, Windows e Apps Móveis",
      description:
        "Baixe o TidyFlow para Mac e Windows. Apps iOS e Android para equipes de campo — uma conta só.",
      keywords: "baixar TidyFlow, TidyFlow Mac, TidyFlow Windows, app limpeza",
    },
    es: {
      title: "Descargar TidyFlow — Mac, Windows y Apps Móviles",
      description:
        "Descarga TidyFlow para Mac y Windows. Apps iOS y Android para equipos de campo — una sola cuenta.",
      keywords: "descargar TidyFlow, TidyFlow Mac, TidyFlow Windows, app limpieza",
    },
    fr: {
      title: "Télécharger TidyFlow — Mac, Windows et Apps Mobiles",
      description:
        "Téléchargez TidyFlow pour Mac et Windows. Apps iOS et Android pour les équipes terrain — un seul compte.",
      keywords: "télécharger TidyFlow, TidyFlow Mac, TidyFlow Windows, app nettoyage",
    },
    de: {
      title: "TidyFlow herunterladen — Mac, Windows & Mobile Apps",
      description:
        "TidyFlow für Mac und Windows laden. iOS- und Android-Apps für Außenteams — ein Konto.",
      keywords: "TidyFlow Download, TidyFlow Mac, TidyFlow Windows, Reinigungs-App",
    },
    pl: {
      title: "Pobierz TidyFlow — Mac, Windows i Aplikacje Mobilne",
      description:
        "Pobierz TidyFlow na Mac i Windows. Aplikacje iOS i Android dla zespołów terenowych — jedno konto.",
      keywords: "pobierz TidyFlow, TidyFlow Mac, TidyFlow Windows, aplikacja sprzątanie",
    },
    no: {
      title: "Last ned TidyFlow — Mac, Windows og Mobilapper",
      description:
        "Last ned TidyFlow for Mac og Windows. iOS- og Android-apper for feltteam — én konto.",
      keywords: "last ned TidyFlow, TidyFlow Mac, TidyFlow Windows, rengjøringsapp",
    },
    sv: {
      title: "Ladda ner TidyFlow — Mac, Windows & Mobilappar",
      description:
        "Ladda ner TidyFlow för Mac och Windows. iOS- och Android-appar för fältteam — ett konto.",
      keywords: "ladda ner TidyFlow, TidyFlow Mac, TidyFlow Windows, städapp",
    },
    it: {
      title: "Scarica TidyFlow — Mac, Windows e App Mobili",
      description:
        "Scarica TidyFlow per Mac e Windows. App iOS e Android per i team sul campo — un solo account.",
      keywords: "scarica TidyFlow, TidyFlow Mac, TidyFlow Windows, app pulizie",
    },
    ar: {
      title: "تحميل TidyFlow — Mac وWindows وتطبيقات الجوال",
      description:
        "حمّل TidyFlow لنظامي Mac وWindows. تطبيقات iOS وAndroid للفرق الميدانية — حساب واحد.",
      keywords: "تحميل TidyFlow, TidyFlow Mac, TidyFlow Windows, تطبيق تنظيف",
    },
    cn: {
      title: "下载 TidyFlow — Mac、Windows 与移动应用",
      description: "下载 Mac 与 Windows 版 TidyFlow。iOS 与 Android 现场应用 — 同一账号。",
      keywords: "下载 TidyFlow, TidyFlow Mac, TidyFlow Windows, 保洁应用",
    },
  },
  blog: {
    en: {
      title: "TidyFlow Blog — Cleaning Software Guides & Buying Tips",
      description:
        "Practical guides for cleaning owners: contract cleaning software, scheduling, GPS time tracking, checklists, photo proof, payroll, and how to choose the best software.",
      keywords:
        "office cleaning software, maid service software, contract cleaning software, janitorial time tracking, cleaning dispatch software, cleaning quality control, commercial cleaning software, QuickBooks cleaning invoices, TidyFlow blog",
    },
    pt: {
      title: "Blog TidyFlow | Guias de Operações de Limpeza",
      description:
        "Guias para donos: escritórios e turnos noturnos, faxina, limpeza contratual, ponto, despacho, qualidade, QuickBooks, folha e crescimento.",
      keywords:
        "software limpeza escritório, software faxina, software limpeza contratual, ponto faxineiros, despacho limpeza, blog TidyFlow",
    },
    es: {
      title: "Blog TidyFlow | Guías de Operaciones de Limpieza",
      description:
        "Guías para dueños: oficinas y turnos nocturnos, limpieza doméstica, contratos, horario, despacho, QC, QuickBooks, nómina y crecimiento.",
      keywords:
        "software limpieza oficinas, software limpieza doméstica, software limpieza contratos, control horario limpieza, blog TidyFlow",
    },
    fr: {
      title: "Blog TidyFlow | Guides Ops Nettoyage",
      description:
        "Guides pour dirigeants : bureaux et équipes de nuit, ménage, contrats, pointeuse, dispatch, qualité, QuickBooks, paie et croissance.",
      keywords:
        "logiciel nettoyage bureaux, logiciel ménage, logiciel nettoyage sous contrat, pointeuse nettoyage, blog TidyFlow",
    },
    de: {
      title: "TidyFlow Blog | Reinigungs-Ops-Ratgeber",
      description:
        "Ratgeber für Inhaber: Büro- und Nachtschichten, Haushalt, Verträge, Zeiterfassung, Disposition, QA, QuickBooks, Lohn und Wachstum.",
      keywords:
        "Büroreinigung Software, Haushaltsreinigung Software, Unterhaltsreinigung Software, Zeiterfassung Reinigung, TidyFlow Blog",
    },
    pl: {
      title: "Blog TidyFlow | Poradniki Operacji Sprzątania",
      description:
        "Poradniki dla właścicieli: biura i noce, sprzątanie domów, kontrakty, czas pracy, dyspozycja, QC, QuickBooks, płace i wzrost.",
      keywords:
        "software sprzątanie biur, software sprzątanie domów, software sprzątanie kontraktowe, ewidencja czasu sprzątanie, blog TidyFlow",
    },
    no: {
      title: "TidyFlow-blogg | Guider for Rengjøringsdrift",
      description:
        "Guider for eiere: kontor og natt, hjemmerengjøring, kontrakter, timeføring, utsendelse, QA, QuickBooks, lønn og vekst.",
      keywords:
        "programvare kontorrengjøring, programvare hjemmerengjøring, kontraktrengjøring, timeføring rengjøring, TidyFlow blogg",
    },
    sv: {
      title: "TidyFlow-blogg | Guider för Städdrift",
      description:
        "Guider för ägare: kontor och natt, hemstädning, kontrakt, tid, utskick, QA, QuickBooks, lön och tillväxt.",
      keywords:
        "programvara kontorsstädning, programvara hemstädning, kontraktsstädning, tidrapportering städning, TidyFlow blogg",
    },
    it: {
      title: "Blog TidyFlow | Guide alle Operazioni di Pulizia",
      description:
        "Guide per titolari: uffici e notturni, pulizie domestiche, contratti, ore, dispatch, QC, QuickBooks, buste paga e crescita.",
      keywords:
        "software pulizie uffici, software pulizie domestiche, software pulizie contratto, rilevazione presenze pulizie, blog TidyFlow",
    },
    ar: {
      title: "مدونة TidyFlow | أدلة عمليات التنظيف",
      description:
        "أدلة للمالكين: مكاتب وورديات ليلية، تنظيف منزلي، عقود، تتبع الوقت، توزيع المهام، الجودة، QuickBooks والرواتب.",
      keywords:
        "برنامج تنظيف مكاتب, برنامج تنظيف منازل, برنامج تنظيف تعاقدي, تتبع وقت التنظيف, مدونة TidyFlow",
    },
    cn: {
      title: "TidyFlow 博客 | 保洁运营指南",
      description:
        "写给老板：写字楼与夜班、家政、合同保洁、工时、派工、质检、QuickBooks、工资与规模化。",
      keywords:
        "写字楼保洁软件, 家政软件, 合同保洁软件, 保洁工时, TidyFlow 博客",
    },
  },
  careers: {
    en: {
      title: "Careers at TidyFlow | Cleaning Software Jobs",
      description:
        "Remote-first roles in operations, customer success, sales, and engineering. Help cleaning companies run better with TidyFlow.",
      keywords: "TidyFlow careers, cleaning software jobs, remote SaaS jobs, operations manager careers",
    },
    pt: {
      title: "Carreiras na TidyFlow | Vagas Software de Limpeza",
      description:
        "Vagas remotas em operações, sucesso do cliente, vendas e engenharia. Ajude empresas de limpeza a operar melhor.",
      keywords: "carreiras TidyFlow, vagas software limpeza, empregos SaaS remoto",
    },
    es: {
      title: "Empleo en TidyFlow | Trabajos Software de Limpieza",
      description:
        "Roles remotos en operaciones, éxito del cliente, ventas e ingeniería. Ayuda a empresas de limpieza a operar mejor.",
      keywords: "empleo TidyFlow, trabajos software limpieza, empleo SaaS remoto",
    },
    fr: {
      title: "Carrières TidyFlow | Emplois Logiciel de Nettoyage",
      description:
        "Postes remote en operations, customer success, ventes et ingénierie. Aidez les entreprises de nettoyage à mieux fonctionner.",
      keywords: "carrières TidyFlow, emplois logiciel nettoyage, emplois SaaS remote",
    },
    de: {
      title: "Karriere bei TidyFlow | Jobs Reinigungssoftware",
      description:
        "Remote-Rollen in Operations, Customer Success, Vertrieb und Engineering. Helfen Sie Reinigungsfirmen, besser zu laufen.",
      keywords: "Karriere TidyFlow, Jobs Reinigungssoftware, Remote SaaS Jobs",
    },
    pl: {
      title: "Kariera w TidyFlow | Praca Software Sprzątanie",
      description:
        "Role zdalne w operations, customer success, sprzedaży i inżynierii. Pomóż firmom sprzątającym działać lepiej.",
      keywords: "kariera TidyFlow, praca software sprzątanie, praca SaaS zdalnie",
    },
    no: {
      title: "Karriere i TidyFlow | Jobber Rengjøringsprogramvare",
      description:
        "Remote-roller i drift, customer success, salg og engineering. Hjelp rengjøringsbedrifter å kjøre bedre.",
      keywords: "karriere TidyFlow, jobber rengjøringsprogramvare, remote SaaS-jobber",
    },
    sv: {
      title: "Karriär på TidyFlow | Jobb Städprogramvara",
      description:
        "Remote-roller inom drift, customer success, sälj och engineering. Hjälp städföretag att köra bättre.",
      keywords: "karriär TidyFlow, jobb städprogramvara, remote SaaS-jobb",
    },
    it: {
      title: "Lavora in TidyFlow | Lavori Software Pulizie",
      description:
        "Ruoli remote in operations, customer success, vendite e engineering. Aiuta le imprese di pulizie a lavorare meglio.",
      keywords: "carriere TidyFlow, lavori software pulizie, lavori SaaS remote",
    },
    ar: {
      title: "وظائف TidyFlow | وظائف برنامج التنظيف",
      description:
        "أدوار عن بُعد في العمليات ونجاح العملاء والمبيعات والهندسة. ساعد شركات التنظيف على العمل بشكل أفضل.",
      keywords: "وظائف TidyFlow, وظائف برنامج تنظيف, وظائف SaaS عن بعد",
    },
    cn: {
      title: "加入 TidyFlow | 保洁软件职位",
      description:
        "运营、客户成功、销售与工程的远程岗位。帮助保洁公司把作业做得更好。",
      keywords: "TidyFlow 招聘, 保洁软件工作, 远程 SaaS 职位",
    },
  },
};

export const ogImageAlt: Record<string, string> = {
  en: "TidyFlow — Cleaning company software with web dashboard and mobile field app",
  pt: "TidyFlow — Software para empresas de limpeza com painel web e app móvel",
  es: "TidyFlow — Software para empresas de limpieza con panel web y app móvil",
  fr: "TidyFlow — Logiciel de nettoyage avec tableau de bord web et application mobile",
  de: "TidyFlow — Reinigungssoftware mit Web-Dashboard und Mobile-App",
  pl: "TidyFlow — Oprogramowanie dla firm sprzątających: panel web i aplikacja mobilna",
  no: "TidyFlow — Programvare for rengjøringsbedrifter og feltteam",
  sv: "TidyFlow — Programvara för städföretag och fältteam",
  it: "TidyFlow — Software per imprese di pulizia e team sul campo",
  ar: "TidyFlow — برنامج شركات التنظيف للفرق الميدانية",
  cn: "TidyFlow — 面向现场团队的保洁公司软件",
};
