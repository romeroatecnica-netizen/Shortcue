import { SupportedLang } from '../config/site';
import { ShortCategory } from '../data/shortsCatalog';

export interface FaqEntry {
  q: string;
  a: string;
}

export interface TranslationPack {
  seo: {
    title: string;
    description: string;
    h1: string;
    subtitle: string;
  };
  nav: {
    channels: string;
    saved: string;
    howItWorks: string;
    faq: string;
  };
  categories: Record<ShortCategory, string>;
  player: {
    autoAdvanceLabel: string;
    on: string;
    off: string;
    nextIn: string;
    cancel: string;
    skipNow: string;
    previous: string;
    next: string;
    shuffle: string;
    play: string;
    pause: string;
    favorite: string;
    favorited: string;
    watchLater: string;
    inWatchLater: string;
    openYoutube: string;
    embedNotice: string;
    durationLabel: string;
    elapsedLabel: string;
    shortcutsHint: string;
    upNext: string;
    channelLocked: string;
    nowPlaying: string;
  };
  breakMode: {
    title: string;
    shortsWatched: string;
    timeElapsed: string;
    targetLabel: string;
    breakDone: string;
    resetBreak: string;
  };
  share: {
    whatsapp: string;
    copyLink: string;
    copied: string;
    whatsappMessage: string;
  };
  library: {
    heading: string;
    favoritesTab: string;
    watchLaterTab: string;
    notesTab: string;
    emptyFavorites: string;
    emptyWatchLater: string;
    notesPlaceholder: string;
    exportJson: string;
    importJson: string;
    importSuccess: string;
    importError: string;
    printList: string;
    playItem: string;
    removeItem: string;
    printTitle: string;
  };
  diagram: {
    heading: string;
    step1Title: string;
    step1Sub: string;
    step2Title: string;
    step2Sub: string;
    step3Title: string;
    step3Sub: string;
  };
  affiliate: {
    heading: string;
    subheading: string;
    disclosure: string;
    viewOnAmazon: string;
    approxPrice: string;
    items: {
      stand: { title: string; reason: string };
      earbuds: { title: string; reason: string };
      charger: { title: string; reason: string };
      cards: { title: string; reason: string };
    };
  };
  editorial: {
    heading: string;
    lead: string;
    sec1Title: string;
    sec1Body: string;
    sec2Title: string;
    sec2Body: string;
    sec3Title: string;
    sec3Body: string;
    sec4Title: string;
    sec4Body: string;
    faqHeading: string;
    faqs: FaqEntry[];
    transparencyNotice: string;
  };
  footer: {
    canonicalLabel: string;
    rights: string;
    adLabel: string;
  };
}

export const TRANSLATIONS: Record<SupportedLang, TranslationPack> = {
  en: {
    seo: {
      title: 'ShortCue — Themed Shorts Feed, Auto-Advance & Category Channels',
      description:
        'Watch themed YouTube Shorts by category with auto-advance, 5-minute break mode, local favorites, Watch Later, and WhatsApp sharing. 100% client-side.',
      h1: 'Themed YouTube Shorts Feed by Category with Auto-Advance',
      subtitle:
        'Pick one of 10 distraction-free channels—from Sports and Curiosities to Science & History—and watch one official player at a time with deterministic 3-second auto-next.',
    },
    nav: {
      channels: 'Channels',
      saved: 'Saved',
      howItWorks: 'How It Works',
      faq: 'FAQ',
    },
    categories: {
      general: 'General',
      curiosities: 'Curiosities',
      sports: 'Sports',
      science: 'Science & History',
      motor: 'Motor & Gadgets',
      reality: 'Reality',
      animals: 'Animals & Nature',
      cooking: 'Cooking & Food',
      humor: 'Humor & Viral',
      cinema: 'Cinema, Series & Culture',
    },
    player: {
      autoAdvanceLabel: 'Auto-Advance',
      on: 'ON',
      off: 'OFF',
      nextIn: 'Next in',
      cancel: 'Cancel',
      skipNow: 'Skip Now',
      previous: 'Previous',
      next: 'Next',
      shuffle: 'Shuffle',
      play: 'Play',
      pause: 'Pause',
      favorite: 'Favorite',
      favorited: 'Favorited',
      watchLater: 'Watch Later',
      inWatchLater: 'Saved for Later',
      openYoutube: 'Open on YouTube',
      embedNotice:
        'Playback restricted or taking longer than expected? Open this Short directly on YouTube or skip cleanly.',
      durationLabel: 'Est. Duration',
      elapsedLabel: 'Elapsed',
      shortcutsHint: 'Keys: ←/P Prev · →/N Next · Space Pause/Play',
      upNext: 'Up Next in Channel',
      channelLocked: 'Locked Channel',
      nowPlaying: 'Now Playing',
    },
    breakMode: {
      title: '5-Minute Break Pill',
      shortsWatched: 'Shorts Watched',
      timeElapsed: 'Break Timer',
      targetLabel: 'Target 05:00',
      breakDone: '5-minute break complete — wrap up whenever ready.',
      resetBreak: 'Reset Break',
    },
    share: {
      whatsapp: 'Share on WhatsApp',
      copyLink: 'Copy Share Link',
      copied: 'Link Copied',
      whatsappMessage: 'Watch this ShortCue pick in',
    },
    library: {
      heading: 'Saved Library & Session Notes',
      favoritesTab: 'Favorites',
      watchLaterTab: 'Watch Later',
      notesTab: 'Notes',
      emptyFavorites: 'No favorite Shorts yet. Mark any Short with Favorite while watching.',
      emptyWatchLater: 'Your Watch Later queue is empty. Queue Shorts to revisit later.',
      notesPlaceholder: 'Write quick timestamps, ideas, or takeaways from your 5-minute break...',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      importSuccess: 'Backup imported to browser storage.',
      importError: 'Invalid JSON backup file.',
      printList: 'Print List',
      playItem: 'Play',
      removeItem: 'Remove',
      printTitle: 'ShortCue — Saved Shorts & Notes',
    },
    diagram: {
      heading: 'How ShortCue Feeds Stay Focused',
      step1Title: 'Category Feed (10 Channels)',
      step1Sub: 'Curated topic lock without cross-topic algorithm drift',
      step2Title: 'Single Player + Auto-Advance',
      step2Sub: 'Official YouTube API + 3s Countdown & durationSec fallback',
      step3Title: 'Favorites, Watch Later & Share',
      step3Sub: 'Local JSON backup, clean print sheet & #s= WhatsApp links',
    },
    affiliate: {
      heading: 'Practical Break Gear & Desk Picks',
      subheading: 'Compact everyday accessories tested for comfortable hands-free viewing and quick breaks.',
      disclosure:
        'Affiliate disclosure: As an Amazon Associate (tag: bastelar-21), ShortCue earns from qualifying purchases on amazon.es at no extra cost to you.',
      viewOnAmazon: 'View on Amazon.es',
      approxPrice: 'Approx.',
      items: {
        stand: {
          title: 'Foldable Aluminum Phone & Tablet Stand',
          reason: 'Hands-free vertical angle for desk or bedside Shorts sessions.',
        },
        earbuds: {
          title: 'Lightweight True Wireless Earbuds',
          reason: 'Instant audio isolation during 5-minute breaks anywhere.',
        },
        charger: {
          title: '65W GaN USB-C Fast Charger & Power Bank',
          reason: 'Keep phone and tablet topped up without bulky bricks.',
        },
        cards: {
          title: 'Quick-Play Card Game for Real Breaks',
          reason: 'Step away from screens with a 10-minute tabletop round.',
        },
      },
    },
    editorial: {
      heading: 'Why Use a Themed Shorts Feed Without an Algorithm?',
      lead: 'Watch short videos by category—sports, curiosities, science, cooking, or cinema—inside a calm, predictable player.',
      sec1Title: '1. Locked Category Channels vs. Endless Algorithmic Feeds',
      sec1Body:
        'Standard short-video feeds mix random viral clips after two swipes. ShortCue locks your queue strictly to one of 10 curated channels so you stay in Sports, Science & History, or Cooking & Food without unwanted rabbit holes.',
      sec2Title: '2. Official YouTube IFrame Player API + durationSec Fallback',
      sec2Body:
        'Only one official YouTube iframe is mounted at a time to protect memory and battery. When playback ends via the YouTube IFrame API—or reaches the video durationSec fallback if a network blocks API events—a subtle 3-second countdown starts with Cancel and Skip Now controls.',
      sec3Title: '3. 5-Minute Break Mode, Local Storage & JSON Portability',
      sec3Body:
        'Track how many Shorts you watched and elapsed break minutes with crisp tabular numerals. Favorites, Watch Later lists, and personal notes live exclusively in localStorage and can be exported, imported as JSON, or printed cleanly.',
      sec4Title: '4. Instant Link & WhatsApp Sharing Without a Backend',
      sec4Body:
        'Every Short and active channel state is encoded directly into the URL hash (#s=...). Share an exact Short on WhatsApp or copy the direct link with zero server tracking.',
      faqHeading: 'Frequently Asked Questions',
      faqs: [
        {
          q: 'How does ShortCue auto-advance work across categories?',
          a: 'Keep Auto-Advance ON to automatically move to the next Short inside your active category channel when a clip ends or reaches its durationSec fallback, preceded by a 3-second countdown.',
        },
        {
          q: 'Why do some YouTube videos require opening directly on YouTube?',
          a: 'Certain uploaders or regional copyright rules restrict third-party iframe embedding. When that happens, click Open on YouTube or use Skip Now to continue your feed.',
        },
        {
          q: 'Does ShortCue store my favorites or history on a server?',
          a: 'No. Everything—favorites, Watch Later, break counters, and notes—is saved locally in your browser via localStorage and can be backed up as a JSON file.',
        },
        {
          q: 'How can I share a specific Short and category on WhatsApp?',
          a: 'Click Share on WhatsApp or Copy Share Link. ShortCue encodes the channel, video ID, auto-advance setting, and language inside the #s= URL hash.',
        },
      ],
      transparencyNotice:
        '100% client-side themed shorts player with auto-advance over the official YouTube player. Uses a curated catalog and local browser storage without a backend, video scraping, or AI API calls.',
    },
    footer: {
      canonicalLabel: 'Canonical Edition:',
      rights: 'ShortCue — Curated Category Shorts Player.',
      adLabel: 'Sponsored',
    },
  },

  es: {
    seo: {
      title: 'ShortCue — Ver Shorts por Categorías con Avance Automático',
      description:
        'Ver Shorts temáticos por categoría con avance automático, píldora de descanso de 5 minutos, favoritos, Ver más tarde y envío por WhatsApp.',
      h1: 'Feed de Shorts Temáticos por Categorías con Avance Automático',
      subtitle:
        'Elige entre 10 canales estancos sin algoritmo—Deportes, Curiosidades, Ciencia e Historia o Cocina—con un único reproductor oficial y paso automático en 3 segundos.',
    },
    nav: {
      channels: 'Canales',
      saved: 'Guardados',
      howItWorks: 'Cómo Funciona',
      faq: 'Preguntas',
    },
    categories: {
      general: 'General',
      curiosities: 'Curiosidades',
      sports: 'Deportes',
      science: 'Ciencia e Historia',
      motor: 'Motor y Gadgets',
      reality: 'Reality',
      animals: 'Animales y Naturaleza',
      cooking: 'Cocina y Comida',
      humor: 'Humor y Viral',
      cinema: 'Cine, Series y Cultura',
    },
    player: {
      autoAdvanceLabel: 'Avance Automático',
      on: 'ACTIVO',
      off: 'APAGADO',
      nextIn: 'Siguiente en',
      cancel: 'Cancelar',
      skipNow: 'Saltar ahora',
      previous: 'Anterior',
      next: 'Siguiente',
      shuffle: 'Aleatorio',
      play: 'Reproducir',
      pause: 'Pausar',
      favorite: 'Favorito',
      favorited: 'En Favoritos',
      watchLater: 'Ver más tarde',
      inWatchLater: 'Guardado',
      openYoutube: 'Abrir en YouTube',
      embedNotice:
        '¿El vídeo tarda o restringe la inserción? Ábrelo directamente en YouTube o salta al siguiente.',
      durationLabel: 'Duración est.',
      elapsedLabel: 'Transcurrido',
      shortcutsHint: 'Teclas: ←/P Anterior · →/N Siguiente · Espacio Pausa',
      upNext: 'A continuación en el canal',
      channelLocked: 'Canal Estanco',
      nowPlaying: 'Reproduciendo',
    },
    breakMode: {
      title: 'Píldora de 5 Minutos',
      shortsWatched: 'Shorts Vistos',
      timeElapsed: 'Tiempo de Pausa',
      targetLabel: 'Meta 05:00',
      breakDone: 'Descanso de 5 minutos completado.',
      resetBreak: 'Reiniciar Pausa',
    },
    share: {
      whatsapp: 'Compartir en WhatsApp',
      copyLink: 'Copiar Enlace',
      copied: 'Enlace Copiado',
      whatsappMessage: 'Mira este Short temático de ShortCue en',
    },
    library: {
      heading: 'Biblioteca Local y Notas',
      favoritesTab: 'Favoritos',
      watchLaterTab: 'Ver más tarde',
      notesTab: 'Notas',
      emptyFavorites: 'Aún no tienes favoritos. Marca cualquier Short mientras lo ves.',
      emptyWatchLater: 'Tu cola de Ver más tarde está vacía.',
      notesPlaceholder: 'Anota ideas rápidas o apuntes de tu pausa de 5 minutos...',
      exportJson: 'Exportar JSON',
      importJson: 'Importar JSON',
      importSuccess: 'Copia importada en el navegador.',
      importError: 'Archivo JSON no válido.',
      printList: 'Imprimir Lista',
      playItem: 'Ver',
      removeItem: 'Quitar',
      printTitle: 'ShortCue — Favoritos, Ver más tarde y Notas',
    },
    diagram: {
      heading: 'Arquitectura de Canal Estanco',
      step1Title: 'Feed por Categoría (10 Canales)',
      step1Sub: 'Sin saltos algorítmicos entre temáticas',
      step2Title: 'Reproductor Único + Avance',
      step2Sub: 'API oficial de YouTube + cuenta atrás 3s y respaldo durationSec',
      step3Title: 'Favoritos, Notas y WhatsApp',
      step3Sub: 'Guardado JSON local, impresión limpia y enlace #s=',
    },
    affiliate: {
      heading: 'Accesorios Prácticos para Tus Pausas',
      subheading: 'Selección compacta de alto rendimiento para ver vídeos sin manos y desconectar mejor.',
      disclosure:
        'Aviso de afiliación: Como Afiliado de Amazon (tag: bastelar-21), ShortCue percibe ingresos por las compras adscritas que cumplen los requisitos en amazon.es sin coste adicional para ti.',
      viewOnAmazon: 'Ver en Amazon.es',
      approxPrice: 'Aprox.',
      items: {
        stand: {
          title: 'Soporte Plegable de Aluminio para Móvil y Tablet',
          reason: 'Ángulo vertical estable para escritorio o mesilla sin sujetar el teléfono.',
        },
        earbuds: {
          title: 'Auriculares Inalámbricos Ligeros Bluetooth',
          reason: 'Audio limpio al instante en pausas de 5 minutos sin cables.',
        },
        charger: {
          title: 'Cargador Rápido USB-C GaN 65W y Batería Externa',
          reason: 'Carga rápida para móvil y portátil en un formato compacto.',
        },
        cards: {
          title: 'Juego de Cartas Rápido para Desconectar',
          reason: 'Partidas breves de 10 minutos lejos de la pantalla.',
        },
      },
    },
    editorial: {
      heading: 'Cómo Ver Shorts por Categorías Sin Bucle Algorítmico',
      lead: 'Disfruta de vídeos cortos temáticos de deportes, curiosidades, ciencia o cocina con avance automático predecible.',
      sec1Title: '1. Canales Estancos por Temática',
      sec1Body:
        'A diferencia de los feeds tradicionales que mezclan contenido aleatorio tras pocos deslizamientos, ShortCue mantiene la cola dentro de la categoría que elijas.',
      sec2Title: '2. Avance Automático con API Oficial y Respaldo durationSec',
      sec2Body:
        'Solo se carga un iframe oficial de YouTube a la vez. Al finalizar el vídeo —o al alcanzarse la duración estimada durationSec si el embed restringe eventos— aparece una cuenta atrás discreta de 3 segundos con Cancelar o Saltar ahora.',
      sec3Title: '3. Píldora de 5 Minutos, JSON Local e Impresión',
      sec3Body:
        'Controla el tiempo de descanso y el contador de Shorts vistos. Tus favoritos, lista Ver más tarde y notas se almacenan localmente en localStorage y pueden exportarse a JSON o imprimirse.',
      sec4Title: '4. Compartir por Enlace Exacto y WhatsApp Sin Servidor',
      sec4Body:
        'La categoría, el Short activo, el idioma y el estado de avance se codifican en el hash #s= de la URL para compartir al instante.',
      faqHeading: 'Preguntas Frecuentes',
      faqs: [
        {
          q: '¿Cómo funciona el avance automático en ShortCue?',
          a: 'Con Avance Automático activo, ShortCue escucha el evento de fin de la API de YouTube e incorpora un respaldo determinista según durationSec para pasar al siguiente Short tras 3 segundos.',
        },
        {
          q: '¿Por qué algunos vídeos piden abrirse en YouTube?',
          a: 'Algunos propietarios limitan la reproducción embebida fuera de YouTube. Siempre tienes el botón Abrir en YouTube o Saltar ahora.',
        },
        {
          q: '¿Se guardan mis favoritos fuera de mi dispositivo?',
          a: 'No. Todo permanece en el localStorage de tu navegador con opción de copia de seguridad en JSON.',
        },
        {
          q: '¿Puedo compartir una categoría o vídeo exacto por WhatsApp?',
          a: 'Sí, pulsa Compartir en WhatsApp o Copiar Enlace; la ruta #s= abre exactamente ese Short en su canal.',
        },
      ],
      transparencyNotice:
        'Reproductor temático de Shorts 100 % client-side con avance automático sobre el reproductor oficial de YouTube. Utiliza un catálogo curado y almacenamiento local del navegador sin backend, scraping ni llamadas a APIs de IA.',
    },
    footer: {
      canonicalLabel: 'Edición Canónica:',
      rights: 'ShortCue — Reproductor Temático de Shorts.',
      adLabel: 'Publicidad',
    },
  },

  fr: {
    seo: {
      title: 'ShortCue — Flux Shorts Thématiques & Avance Automatique',
      description:
        'Regardez des YouTube Shorts par catégorie avec avance automatique, pause de 5 minutes, favoris locaux, À regarder plus tard et partage WhatsApp.',
      h1: 'Flux de YouTube Shorts par Catégorie avec Avance Automatique',
      subtitle:
        'Choisissez parmi 10 chaînes thématiques sans algorithme—Sports, Curiosités, Science ou Cuisine—avec un lecteur unique et compte à rebours de 3s.',
    },
    nav: {
      channels: 'Chaînes',
      saved: 'Enregistrés',
      howItWorks: 'Fonctionnement',
      faq: 'FAQ',
    },
    categories: {
      general: 'Général',
      curiosities: 'Curiosités',
      sports: 'Sports',
      science: 'Science & Histoire',
      motor: 'Auto & Gadgets',
      reality: 'Réalité',
      animals: 'Animaux & Nature',
      cooking: 'Cuisine & Gastronomie',
      humor: 'Humour & Viral',
      cinema: 'Cinéma, Séries & Culture',
    },
    player: {
      autoAdvanceLabel: 'Avance Auto',
      on: 'ACTIVÉ',
      off: 'DÉSACTIVÉ',
      nextIn: 'Suivant dans',
      cancel: 'Annuler',
      skipNow: 'Passer',
      previous: 'Précédent',
      next: 'Suivant',
      shuffle: 'Aléatoire',
      play: 'Lire',
      pause: 'Pause',
      favorite: 'Favori',
      favorited: 'En favoris',
      watchLater: 'À voir plus tard',
      inWatchLater: 'Enregistré',
      openYoutube: 'Ouvrir sur YouTube',
      embedNotice:
        'Lecture restreinte ou lente ? Ouvrez directement sur YouTube ou passez au suivant.',
      durationLabel: 'Durée est.',
      elapsedLabel: 'Écoulé',
      shortcutsHint: 'Raccourcis : ←/P Préc. · →/N Suiv. · Espace Pause',
      upNext: 'À suivre dans la chaîne',
      channelLocked: 'Chaîne Verrouillée',
      nowPlaying: 'En lecture',
    },
    breakMode: {
      title: 'Pause de 5 Minutes',
      shortsWatched: 'Shorts vus',
      timeElapsed: 'Chrono Pause',
      targetLabel: 'Objectif 05:00',
      breakDone: 'Pause de 5 minutes terminée.',
      resetBreak: 'Réinitialiser',
    },
    share: {
      whatsapp: 'Partager sur WhatsApp',
      copyLink: 'Copier le lien',
      copied: 'Lien copié',
      whatsappMessage: 'Découvre ce Short ShortCue dans',
    },
    library: {
      heading: 'Bibliothèque Locale & Notes',
      favoritesTab: 'Favoris',
      watchLaterTab: 'À voir plus tard',
      notesTab: 'Notes',
      emptyFavorites: 'Aucun favori enregistré pour le moment.',
      emptyWatchLater: 'Votre liste À voir plus tard est vide.',
      notesPlaceholder: 'Notez vos idées pendant votre pause de 5 minutes...',
      exportJson: 'Exporter JSON',
      importJson: 'Importer JSON',
      importSuccess: 'Sauvegarde importée.',
      importError: 'Fichier JSON invalide.',
      printList: 'Imprimer',
      playItem: 'Lire',
      removeItem: 'Retirer',
      printTitle: 'ShortCue — Favoris & Notes',
    },
    diagram: {
      heading: 'Flux Thématique Sans Dérive',
      step1Title: 'Flux par Catégorie (10 Chaînes)',
      step1Sub: 'Chaîne thématique fermée sans algorithme',
      step2Title: 'Lecteur Unique + Avance Auto',
      step2Sub: 'API YouTube officielle + compte à rebours 3s & durationSec',
      step3Title: 'Favoris, Notes & WhatsApp',
      step3Sub: 'Sauvegarde JSON locale, impression & lien #s=',
    },
    affiliate: {
      heading: 'Accessoires Pratiques pour Vos Pauses',
      subheading: 'Sélection compacte pour visionner confortablement mains libres.',
      disclosure:
        'Mention d’affiliation : En tant que Partenaire Amazon (tag : bastelar-21), ShortCue réalise un bénéfice sur les achats remplissant les conditions requises sur amazon.es.',
      viewOnAmazon: 'Voir sur Amazon.es',
      approxPrice: 'Env.',
      items: {
        stand: {
          title: 'Support Pliable en Aluminium Téléphone & Tablette',
          reason: 'Angle vertical stable pour bureau ou table de chevet.',
        },
        earbuds: {
          title: 'Écouteurs Sans Fil Bluetooth Légers',
          reason: 'Isolation sonore rapide pour une pause de 5 minutes.',
        },
        charger: {
          title: 'Chargeur Rapide USB-C GaN 65W & Batterie',
          reason: 'Recharge rapide et compacte au quotidien.',
        },
        cards: {
          title: 'Jeu de Cartes Rapide pour Déconnecter',
          reason: 'Parties de 10 minutes loin des écrans.',
        },
      },
    },
    editorial: {
      heading: 'Regarder des Shorts par Catégorie Sans Algorithme',
      lead: 'Une interface légère dédiée aux vidéos courtes thématiques avec avance automatique fiable.',
      sec1Title: '1. Des Chaînes Cloisonnées par Sujet',
      sec1Body:
        'ShortCue maintient chaque file dans la catégorie choisie afin d’éviter les recommandations aléatoires.',
      sec2Title: '2. API YouTube Officielle et Secours durationSec',
      sec2Body:
        'Un seul lecteur YouTube est chargé à la fois, avec passage automatique après 3 secondes à la fin du clip.',
      sec3Title: '3. Mode Pause 5 Minutes & Sauvegarde JSON',
      sec3Body:
        'Suivez votre durée de session et conservez vos favoris en local via localStorage avec export JSON et impression.',
      sec4Title: '4. Partage Direct WhatsApp sans Serveur',
      sec4Body:
        'Le hash #s= encode le Short exact et sa catégorie pour un partage instantané.',
      faqHeading: 'Questions Fréquentes',
      faqs: [
        {
          q: 'Comment fonctionne l’avance automatique ?',
          a: 'Lorsque la vidéo se termine (via l’API YouTube ou la durée durationSec), un compte à rebours de 3 secondes lance le Short suivant.',
        },
        {
          q: 'Pourquoi certains clips s’ouvrent sur YouTube ?',
          a: 'Certains créateurs limitent l’intégration externe. Un bouton direct vers YouTube est toujours affiché.',
        },
        {
          q: 'Mes favoris sont-ils stockés sur un serveur ?',
          a: 'Non, tout reste dans votre navigateur (localStorage) avec export/import JSON.',
        },
      ],
      transparencyNotice:
        'Lecteur de Shorts thématiques 100 % côté client avec avance automatique sur le lecteur officiel YouTube. Utilise un catalogue sélectionné et le stockage local du navigateur sans serveur ni appels API IA.',
    },
    footer: {
      canonicalLabel: 'Édition Canonique :',
      rights: 'ShortCue — Lecteur de Shorts Thématiques.',
      adLabel: 'Publicité',
    },
  },

  de: {
    seo: {
      title: 'ShortCue — Themen-Shorts nach Kategorie mit Auto-Advance',
      description:
        'YouTube Shorts nach Themenkanal mit Auto-Weiter, 5-Minuten-Pause, Favoriten, Später ansehen und WhatsApp-Sharing. 100 % Client-Side.',
      h1: 'Themen-Feed für YouTube Shorts mit Auto-Advance nach Kategorie',
      subtitle:
        'Wähle einen von 10 kuratierten Kanälen—Sport, Kuriositäten, Wissenschaft oder Kochen—mit nur einem offiziellen Player und 3s-Countdown.',
    },
    nav: {
      channels: 'Kanäle',
      saved: 'Gespeichert',
      howItWorks: 'So funktioniert es',
      faq: 'FAQ',
    },
    categories: {
      general: 'Allgemein',
      curiosities: 'Kuriositäten',
      sports: 'Sport',
      science: 'Wissenschaft & Geschichte',
      motor: 'Motor & Gadgets',
      reality: 'Reality',
      animals: 'Tiere & Natur',
      cooking: 'Kochen & Food',
      humor: 'Humor & Viral',
      cinema: 'Kino, Serien & Kultur',
    },
    player: {
      autoAdvanceLabel: 'Auto-Weiter',
      on: 'AN',
      off: 'AUS',
      nextIn: 'Nächstes in',
      cancel: 'Abbrechen',
      skipNow: 'Überspringen',
      previous: 'Zurück',
      next: 'Weiter',
      shuffle: 'Zufall',
      play: 'Abspielen',
      pause: 'Pause',
      favorite: 'Favorit',
      favorited: 'Favorisiert',
      watchLater: 'Später ansehen',
      inWatchLater: 'Gemerkt',
      openYoutube: 'Auf YouTube öffnen',
      embedNotice:
        'Einbettung eingeschränkt? Direkt auf YouTube öffnen oder zum nächsten Clip springen.',
      durationLabel: 'Gesch. Dauer',
      elapsedLabel: 'Laufzeit',
      shortcutsHint: 'Tasten: ←/P Zurück · →/N Weiter · Leertaste Pause',
      upNext: 'Als Nächstes im Kanal',
      channelLocked: 'Fester Kanal',
      nowPlaying: 'Läuft gerade',
    },
    breakMode: {
      title: '5-Minuten-Pause',
      shortsWatched: 'Gesehene Shorts',
      timeElapsed: 'Pausenzeit',
      targetLabel: 'Ziel 05:00',
      breakDone: '5-Minuten-Pause abgeschlossen.',
      resetBreak: 'Zurücksetzen',
    },
    share: {
      whatsapp: 'Per WhatsApp teilen',
      copyLink: 'Link kopieren',
      copied: 'Link kopiert',
      whatsappMessage: 'Schau dir diesen ShortCue-Clip an in',
    },
    library: {
      heading: 'Lokale Sammlung & Notizen',
      favoritesTab: 'Favoriten',
      watchLaterTab: 'Später ansehen',
      notesTab: 'Notizen',
      emptyFavorites: 'Noch keine Favoriten gespeichert.',
      emptyWatchLater: 'Deine Später-ansehen-Liste ist leer.',
      notesPlaceholder: 'Kurze Notizen zu deiner 5-Minuten-Pause...',
      exportJson: 'JSON exportieren',
      importJson: 'JSON importieren',
      importSuccess: 'Backup erfolgreich importiert.',
      importError: 'Ungültige JSON-Datei.',
      printList: 'Liste drucken',
      playItem: 'Abspielen',
      removeItem: 'Entfernen',
      printTitle: 'ShortCue — Favoriten & Notizen',
    },
    diagram: {
      heading: 'Ablauf des Themen-Players',
      step1Title: 'Kategorie-Feed (10 Kanäle)',
      step1Sub: 'Thematisch getrennt ohne Algorithmus-Drift',
      step2Title: 'Einzel-Player + Auto-Weiter',
      step2Sub: 'Offizielle YouTube-API + 3s-Countdown & durationSec-Fallback',
      step3Title: 'Favoriten, Druck & WhatsApp',
      step3Sub: 'Lokales JSON-Backup & #s=-Teilen-Link',
    },
    affiliate: {
      heading: 'Praktisches Zubehör für kurze Pausen',
      subheading: 'Kompakte Alltagshelfer für freihändiges Ansehen.',
      disclosure:
        'Affiliate-Hinweis: Als Amazon-Partner (Tag: bastelar-21) verdient ShortCue an qualifizierten Käufen auf amazon.es ohne Mehrkosten.',
      viewOnAmazon: 'Auf Amazon.es ansehen',
      approxPrice: 'Ca.',
      items: {
        stand: {
          title: 'Faltbarer Alu-Ständer für Smartphone & Tablet',
          reason: 'Stabiler Blickwinkel für Schreibtisch oder Nachttisch.',
        },
        earbuds: {
          title: 'Leichte Kabellose Bluetooth-Kopfhörer',
          reason: 'Klarer Klang für kurze 5-Minuten-Pausen unterwegs.',
        },
        charger: {
          title: '65W GaN USB-C Schnellladegerät & Powerbank',
          reason: 'Kompaktes Laden ohne Kabelsalat.',
        },
        cards: {
          title: 'Schnelles Kartenspiel für Bildschirmpausen',
          reason: 'Kurze 10-Minuten-Runde zum Abschalten.',
        },
      },
    },
    editorial: {
      heading: 'Warum Shorts nach Kategorien ohne Algorithmus schauen?',
      lead: 'Sauber kuratierte Kanäle mit automatischem Weiterlauf über den offiziellen YouTube-Player.',
      sec1Title: '1. Geschlossene Themenkanäle',
      sec1Body:
        'Jeder Kanal bleibt streng in seinem Thema, sodass Sport oder Wissenschaft nicht plötzlich von Zufallsclips verdrängt werden.',
      sec2Title: '2. Offizielle YouTube-API & durationSec-Absicherung',
      sec2Body:
        'Es läuft immer nur ein Iframe gleichzeitig. Endet der Clip, startet ein 3-Sekunden-Countdown.',
      sec3Title: '3. 5-Minuten-Pause & JSON-Export',
      sec3Body:
        'Alle Listen und Notizen bleiben lokal im Browser (localStorage) und lassen sich drucken oder als JSON sichern.',
      sec4Title: '4. Teilen über Hash-Links (#s=)',
      sec4Body:
        'Teile genau das aktuelle Video per Link oder WhatsApp ohne Backend.',
      faqHeading: 'Häufige Fragen',
      faqs: [
        {
          q: 'Wie funktioniert Auto-Weiter?',
          a: 'Der Player erkennt das Videoende über die YouTube-API oder die geschätzte Dauer durationSec und wechselt nach 3 Sekunden.',
        },
        {
          q: 'Warum verlangen manche Clips den direkten YouTube-Link?',
          a: 'Einige Rechteinhaber deaktivieren Einbettungen. Der direkte YouTube-Button steht immer bereit.',
        },
        {
          q: 'Werden Daten auf einem Server gespeichert?',
          a: 'Nein, ShortCue arbeitet zu 100 % client-seitig im Browser.',
        },
      ],
      transparencyNotice:
        '100 % client-seitiger Themen-Shorts-Player mit Auto-Weiter über den offiziellen YouTube-Player. Verwendet einen kuratierten Katalog und lokalen Browser-Speicher ohne Backend oder KI-API-Aufrufe.',
    },
    footer: {
      canonicalLabel: 'Kanonische URL:',
      rights: 'ShortCue — Themen-Shorts-Player.',
      adLabel: 'Anzeige',
    },
  },

  pt: {
    seo: {
      title: 'ShortCue — Shorts por Categorias com Avanço Automático',
      description:
        'Assista a YouTube Shorts por categoria com avanço automático, pausa de 5 minutos, favoritos locais, Assistir mais tarde e envio no WhatsApp.',
      h1: 'Feed de Shorts Temáticos por Categoria com Avanço Automático',
      subtitle:
        'Escolha entre 10 canais fechados sem algoritmo—Esportes, Curiosidades, Ciência ou Culinária—com player único oficial e contagem de 3s.',
    },
    nav: {
      channels: 'Canais',
      saved: 'Salvos',
      howItWorks: 'Como Funciona',
      faq: 'FAQ',
    },
    categories: {
      general: 'Geral',
      curiosities: 'Curiosidades',
      sports: 'Esportes',
      science: 'Ciência e História',
      motor: 'Motor e Gadgets',
      reality: 'Reality',
      animals: 'Animais e Natureza',
      cooking: 'Culinária e Comida',
      humor: 'Humor e Viral',
      cinema: 'Cinema, Séries e Cultura',
    },
    player: {
      autoAdvanceLabel: 'Avanço Automático',
      on: 'LIGADO',
      off: 'DESLIGADO',
      nextIn: 'Próximo em',
      cancel: 'Cancelar',
      skipNow: 'Pular Agora',
      previous: 'Anterior',
      next: 'Próximo',
      shuffle: 'Aleatório',
      play: 'Reproduzir',
      pause: 'Pausar',
      favorite: 'Favorito',
      favorited: 'Favoritado',
      watchLater: 'Ver depois',
      inWatchLater: 'Salvo',
      openYoutube: 'Abrir no YouTube',
      embedNotice:
        'Vídeo restrito ou demorando? Abra diretamente no YouTube ou pule para o próximo.',
      durationLabel: 'Duração est.',
      elapsedLabel: 'Decorrido',
      shortcutsHint: 'Teclas: ←/P Anterior · →/N Próximo · Espaço Pausa',
      upNext: 'A seguir no canal',
      channelLocked: 'Canal Fechado',
      nowPlaying: 'Reproduzindo',
    },
    breakMode: {
      title: 'Pausa de 5 Minutos',
      shortsWatched: 'Shorts Vistos',
      timeElapsed: 'Tempo de Pausa',
      targetLabel: 'Meta 05:00',
      breakDone: 'Pausa de 5 minutos concluída.',
      resetBreak: 'Reiniciar',
    },
    share: {
      whatsapp: 'Compartilhar no WhatsApp',
      copyLink: 'Copiar Link',
      copied: 'Link Copiado',
      whatsappMessage: 'Veja este Short do ShortCue em',
    },
    library: {
      heading: 'Biblioteca Local e Notas',
      favoritesTab: 'Favoritos',
      watchLaterTab: 'Ver depois',
      notesTab: 'Notas',
      emptyFavorites: 'Nenhum favorito salvo ainda.',
      emptyWatchLater: 'Sua fila de Ver depois está vazia.',
      notesPlaceholder: 'Anote ideias rápidas da sua pausa de 5 minutos...',
      exportJson: 'Exportar JSON',
      importJson: 'Importar JSON',
      importSuccess: 'Backup importado com sucesso.',
      importError: 'Arquivo JSON inválido.',
      printList: 'Imprimir Lista',
      playItem: 'Ver',
      removeItem: 'Remover',
      printTitle: 'ShortCue — Favoritos e Notas',
    },
    diagram: {
      heading: 'Fluxo do Reprodutor Temático',
      step1Title: 'Feed por Categoria (10 Canais)',
      step1Sub: 'Canal fechado sem desvios de algoritmo',
      step2Title: 'Player Único + Avanço Auto',
      step2Sub: 'API oficial YouTube + contagem 3s e respaldo durationSec',
      step3Title: 'Favoritos, Impressão e WhatsApp',
      step3Sub: 'Backup JSON local e link direto #s=',
    },
    affiliate: {
      heading: 'Acessórios Úteis para Pausas Rápidas',
      subheading: 'Itens compactos para assistir com conforto sem usar as mãos.',
      disclosure:
        'Aviso de afiliado: Como Associado da Amazon (tag: bastelar-21), o ShortCue recebe por compras qualificadas na amazon.es sem custo extra.',
      viewOnAmazon: 'Ver na Amazon.es',
      approxPrice: 'Aprox.',
      items: {
        stand: {
          title: 'Suporte Dobrável de Alumínio para Celular e Tablet',
          reason: 'Ângulo vertical firme para mesa ou cabeceira.',
        },
        earbuds: {
          title: 'Fones Sem Fio Bluetooth Leves',
          reason: 'Áudio isolado instantâneo em pausas de 5 minutos.',
        },
        charger: {
          title: 'Carregador Rápido USB-C GaN 65W e Power Bank',
          reason: 'Energia rápida e compacta em qualquer lugar.',
        },
        cards: {
          title: 'Jogo de Cartas Rápido para Desconectar',
          reason: 'Rodadas curtas de 10 minutos longe da tela.',
        },
      },
    },
    editorial: {
      heading: 'Como Assistir Shorts por Categoria Sem Algoritmo',
      lead: 'Mantenha o foco em um assunto por vez com avanço automático previsível.',
      sec1Title: '1. Canais Temáticos Isolados',
      sec1Body:
        'Cada categoria mantém sua própria sequência curada para evitar distrações aleatórias.',
      sec2Title: '2. API Oficial do YouTube + Respaldo durationSec',
      sec2Body:
        'Apenas um iframe ativo por vez, avançando após contagem de 3 segundos ao término do vídeo.',
      sec3Title: '3. Pausa de 5 Minutos e JSON Local',
      sec3Body:
        'Seus favoritos, lista Ver depois e notas ficam salvos no localStorage com exportação JSON e impressão.',
      sec4Title: '4. Compartilhamento Instantâneo via WhatsApp',
      sec4Body:
        'O hash #s= preserva o canal e o vídeo exato sem precisar de servidor.',
      faqHeading: 'Perguntas Frequentes',
      faqs: [
        {
          q: 'Como funciona o avanço automático?',
          a: 'Quando o vídeo termina pela API do YouTube ou pelo tempo durationSec, uma contagem de 3s inicia o próximo.',
        },
        {
          q: 'Por que alguns vídeos pedem para abrir no YouTube?',
          a: 'Alguns criadores restringem incorporação externa. Você pode abrir no YouTube ou pular imediatamente.',
        },
        {
          q: 'Os dados ficam salvos na nuvem?',
          a: 'Não. Tudo é armazenado localmente no seu navegador.',
        },
      ],
      transparencyNotice:
        'Reprodutor temático de Shorts 100% client-side com avanço automático no player oficial do YouTube. Usa catálogo curado e armazenamento local no navegador sem backend nem chamadas de API de IA.',
    },
    footer: {
      canonicalLabel: 'Versão Canônica:',
      rights: 'ShortCue — Player Temático de Shorts.',
      adLabel: 'Publicidade',
    },
  },

  ar: {
    seo: {
      title: 'ShortCue — فيديوهات قصيرة حسب التصنيف مع التشغيل التلقائي',
      description:
        'شاهد مقاطع YouTube Shorts حسب التصنيف مع الانتقال التلقائي، مؤقت استراحة 5 دقائق، المفضلة، المشاهدة لاحقاً والمشاركة عبر واتساب.',
      h1: 'تغذية مقاطع قصيرة مصنفة حسب الموضوع مع انتقال تلقائي',
      subtitle:
        'اختر واحدة من 10 قنوات منسقة بدون خوارزمية عشوائية—الرياضة، الغرائب، العلوم والتاريخ أو الطبخ—بمشغل رسمي واحد وعد تنازلي 3 ثوانٍ.',
    },
    nav: {
      channels: 'القنوات',
      saved: 'المحفوظات',
      howItWorks: 'آلية العمل',
      faq: 'الأسئلة',
    },
    categories: {
      general: 'عام',
      curiosities: 'غرائب وعجائب',
      sports: 'رياضة',
      science: 'العلوم والتاريخ',
      motor: 'محركات وتقنية',
      reality: 'واقع وحياة',
      animals: 'الحيوانات والطبيعة',
      cooking: 'الطبخ والطعام',
      humor: 'كوميديا وفيروسي',
      cinema: 'سينما ومسلسلات وثقافة',
    },
    player: {
      autoAdvanceLabel: 'الانتقال التلقائي',
      on: 'مفعل',
      off: 'متوقف',
      nextIn: 'التالي خلال',
      cancel: 'إلغاء',
      skipNow: 'تخطي الآن',
      previous: 'السابق',
      next: 'التالي',
      shuffle: 'عشوائي',
      play: 'تشغيل',
      pause: 'إيقاف مؤقت',
      favorite: 'مفضلة',
      favorited: 'في المفضلة',
      watchLater: 'مشاهدة لاحقاً',
      inWatchLater: 'تم الحفظ',
      openYoutube: 'فتح في يوتيوب',
      embedNotice:
        'هل التضمين مقيد أو بطيء؟ افتح المقطع مباشرة على يوتيوب أو انتقل للتالي.',
      durationLabel: 'المدة المقدرة',
      elapsedLabel: 'المنقضي',
      shortcutsHint: 'الاختصارات: ←/P السابق · →/N التالي · مسافة إيقاف',
      upNext: 'التالي في القناة',
      channelLocked: 'قناة مغلقة',
      nowPlaying: 'يعمل الآن',
    },
    breakMode: {
      title: 'استراحة 5 دقائق',
      shortsWatched: 'المقاطع المشاهدة',
      timeElapsed: 'وقت الاستراحة',
      targetLabel: 'الهدف 05:00',
      breakDone: 'انتهت استراحة الـ 5 دقائق.',
      resetBreak: 'إعادة ضبط',
    },
    share: {
      whatsapp: 'مشاركة عبر واتساب',
      copyLink: 'نسخ الرابط',
      copied: 'تم النسخ',
      whatsappMessage: 'شاهد هذا المقطع المختار على ShortCue في قسم',
    },
    library: {
      heading: 'المكتبة المحلية والملاحظات',
      favoritesTab: 'المفضلة',
      watchLaterTab: 'مشاهدة لاحقاً',
      notesTab: 'ملاحظات',
      emptyFavorites: 'لا توجد مقاطع مفضلة بعد.',
      emptyWatchLater: 'قائمة المشاهدة لاحقاً فارغة.',
      notesPlaceholder: 'دوّن أفكارك السريعة خلال استراحة الـ 5 دقائق...',
      exportJson: 'تصدير JSON',
      importJson: 'استيراد JSON',
      importSuccess: 'تم استيراد النسخة الاحتياطية.',
      importError: 'ملف JSON غير صالح.',
      printList: 'طباعة القائمة',
      playItem: 'تشغيل',
      removeItem: 'إزالة',
      printTitle: 'ShortCue — المفضلة والملاحظات',
    },
    diagram: {
      heading: 'كيف يحافظ ShortCue على تركيزك',
      step1Title: 'تغذية حسب الفئة (10 قنوات)',
      step1Sub: 'قفل موضوعي بدون تشتيت الخوارزمية',
      step2Title: 'مشغل واحد + انتقال تلقائي',
      step2Sub: 'واجهة يوتيوب الرسمية + عد تنازلي 3 ثوانٍ واحتياطي durationSec',
      step3Title: 'المفضلة والطباعة وواتساب',
      step3Sub: 'تخزين JSON محلي وروابط مشاركة #s=',
    },
    affiliate: {
      heading: 'ملحقات عملية للاستراحات القصيرة',
      subheading: 'أدوات مدمجة للمشاهدة المريحة دون استخدام اليدين.',
      disclosure:
        'إفصاح الشراكة: بصفتنا شركاء أمازون (المعرف: bastelar-21)، يحصل ShortCue على عمولة من المشتريات المؤهلة عبر amazon.es دون تكلفة إضافية.',
      viewOnAmazon: 'عرض في Amazon.es',
      approxPrice: 'تقريباً',
      items: {
        stand: {
          title: 'حامل ألمنيوم قابل للطي للهاتف والتابلت',
          reason: 'زاوية عمودية ثابتة للمكتب أو السرير.',
        },
        earbuds: {
          title: 'سماعات لاسلكية خفيفة بتقنية بلوتوث',
          reason: 'عزل صوتي فوري لاستراحات الـ 5 دقائق.',
        },
        charger: {
          title: 'شاحن سريع GaN 65W USB-C وبطارية متنقلة',
          reason: 'شحن سريع ومضغوط للأجهزة طوال اليوم.',
        },
        cards: {
          title: 'لعبة ورق سريعة للاستراحة الحقيقية',
          reason: 'جولة قصيرة لمدة 10 دقائق بعيداً عن الشاشة.',
        },
      },
    },
    editorial: {
      heading: 'لماذا تشاهد المقاطع القصيرة حسب التصنيف بدون خوارزمية؟',
      lead: 'قنوات موضوعية هادئة مع انتقال تلقائي منضبط ومؤقت استراحة مدمج.',
      sec1Title: '1. قنوات متخصصة مغلقة',
      sec1Body:
        'كل قناة تحافظ على موضوعها المحدد لمنع الانجراف نحو مقاطع عشوائية.',
      sec2Title: '2. واجهة يوتيوب الرسمية مع احتياطي durationSec',
      sec2Body:
        'يتم تحميل مشغل واحد فقط في الذاكرة مع عد تنازلي 3 ثوانٍ عند انتهاء الفيديو.',
      sec3Title: '3. وضع استراحة 5 دقائق والنسخ الاحتياطي JSON',
      sec3Body:
        'تحفظ المفضلة والملاحظات محلياً في المتصفح مع إمكانية التصدير والطباعة.',
      sec4Title: '4. مشاركة فورية عبر واتساب بدون خادم',
      sec4Body:
        'يتم ترميز القناة والمقطع الحالي داخل رابط #s= للمشاركة الفورية.',
      faqHeading: 'الأسئلة الشائعة',
      faqs: [
        {
          q: 'كيف يعمل الانتقال التلقائي؟',
          a: 'عند انتهاء الفيديو عبر واجهة يوتيوب أو مؤقت durationSec يبدأ عد تنازلي لـ 3 ثوانٍ قبل المقطع التالي.',
        },
        {
          q: 'لماذا تتطلب بعض المقاطع الفتح في يوتيوب؟',
          a: 'قد يقيد بعض الناشرين التضمين الخارجي، لذلك نوفر زر الفتح المباشر في يوتيوب.',
        },
        {
          q: 'هل تُحفظ بياناتي على خادم خارجي؟',
          a: 'لا، كل البيانات تبقى في متصفحك عبر localStorage.',
        },
      ],
      transparencyNotice:
        'مشغل فيديوهات قصيرة يعمل بالكامل في المتصفح مع انتقال تلقائي عبر مشغل يوتيوب الرسمي، باستخدام فهرس منسق وتخزين محلي دون خادم أو استدعاءات ذكاء اصطناعي.',
    },
    footer: {
      canonicalLabel: 'الرابط الأساسي:',
      rights: 'ShortCue — مشغل مقاطع قصيرة حسب التصنيف.',
      adLabel: 'إعلان',
    },
  },

  hi: {
    seo: {
      title: 'ShortCue — कैटेगरी के अनुसार शॉर्ट्स और ऑटो-एडवांस प्लेयर',
      description:
        'कैटेगरी के अनुसार YouTube Shorts देखें: ऑटो-नेक्स्ट, 5-मिनट ब्रेक टाइमर, पसंदीदा, वॉच लेटर और WhatsApp शेयर। 100% क्लाइंट-साइड।',
      h1: 'ऑटो-एडवांस के साथ कैटेगरी-आधारित थीम्ड Shorts फ़ीड',
      subtitle:
        '10 क्यूरेटेड चैनलों में से चुनें—स्पोर्ट्स, रोचक तथ्य, विज्ञान या कुकिंग—एक आधिकारिक प्लेयर और 3-सेकंड काउंटडाउन के साथ।',
    },
    nav: {
      channels: 'चैनल',
      saved: 'सहेजे गए',
      howItWorks: 'कैसे काम करता है',
      faq: 'सवाल-जवाब',
    },
    categories: {
      general: 'सामान्य',
      curiosities: 'रोचक तथ्य',
      sports: 'खेल',
      science: 'विज्ञान और इतिहास',
      motor: 'मोटर और गैजेट्स',
      reality: 'रियलिटी',
      animals: 'पशु और प्रकृति',
      cooking: 'कुकिंग और भोजन',
      humor: 'हंसी और वायरल',
      cinema: 'सिनेमा, सीरीज और संस्कृति',
    },
    player: {
      autoAdvanceLabel: 'ऑटो-एडवांस',
      on: 'चालू',
      off: 'बंद',
      nextIn: 'अगला वीडियो',
      cancel: 'रद्द करें',
      skipNow: 'अभी आगे बढ़ें',
      previous: 'पिछला',
      next: 'अगला',
      shuffle: 'शफ़ल',
      play: 'चलाएं',
      pause: 'रोकें',
      favorite: 'पसंदीदा',
      favorited: 'पसंद किया गया',
      watchLater: 'बाद में देखें',
      inWatchLater: 'सहेजा गया',
      openYoutube: 'YouTube पर खोलें',
      embedNotice:
        'वीडियो लोड होने में समस्या है? सीधे YouTube पर खोलें या अगले वीडियो पर जाएं।',
      durationLabel: 'अनुमानित समय',
      elapsedLabel: 'बीता समय',
      shortcutsHint: 'शॉर्टकट: ←/P पिछला · →/N अगला · Space रोकें',
      upNext: 'चैनल में अगला',
      channelLocked: 'लॉक्ड चैनल',
      nowPlaying: 'अभी चल रहा है',
    },
    breakMode: {
      title: '5-मिनट ब्रेक पिल',
      shortsWatched: 'देखे गए Shorts',
      timeElapsed: 'ब्रेक समय',
      targetLabel: 'लक्ष्य 05:00',
      breakDone: '5-मिनट का ब्रेक पूरा हुआ।',
      resetBreak: 'रीसेट करें',
    },
    share: {
      whatsapp: 'WhatsApp पर शेयर करें',
      copyLink: 'लिंक कॉपी करें',
      copied: 'लिंक कॉपी हुआ',
      whatsappMessage: 'ShortCue पर यह चुनिंदा Short देखें:',
    },
    library: {
      heading: 'लोकल लाइब्रेरी और नोट्स',
      favoritesTab: 'पसंदीदा',
      watchLaterTab: 'बाद में देखें',
      notesTab: 'नोट्स',
      emptyFavorites: 'अभी तक कोई पसंदीदा Short नहीं है।',
      emptyWatchLater: 'आपकी वॉच लेटर सूची खाली है।',
      notesPlaceholder: 'अपने 5-मिनट ब्रेक के विचार यहाँ लिखें...',
      exportJson: 'JSON निर्यात करें',
      importJson: 'JSON आयात करें',
      importSuccess: 'बैकअप आयात हो गया।',
      importError: 'अमान्य JSON फ़ाइल।',
      printList: 'प्रिंट सूची',
      playItem: 'चलाएं',
      removeItem: 'हटाएं',
      printTitle: 'ShortCue — पसंदीदा और नोट्स',
    },
    diagram: {
      heading: 'ShortCue का कार्य प्रवाह',
      step1Title: 'कैटेगरी फ़ीड (10 चैनल)',
      step1Sub: 'बिना एल्गोरिदम भटकाव के विषय-आधारित चैनल',
      step2Title: 'सिंगल प्लेयर + ऑटो-एडवांस',
      step2Sub: 'आधिकारिक YouTube API + 3s काउंटडाउन व durationSec बैकअप',
      step3Title: 'पसंदीदा, प्रिंट व WhatsApp',
      step3Sub: 'लोकल JSON स्टोरेज व #s= शेयर लिंक',
    },
    affiliate: {
      heading: 'क्विक ब्रेक के लिए उपयोगी एक्सेसरीज़',
      subheading: 'आरामदायक हैंड्स-फ़्री देखने के लिए कॉम्पैक्ट गियर।',
      disclosure:
        'एफिलिएट सूचना: Amazon एसोसिएट (tag: bastelar-21) के रूप में, ShortCue amazon.es पर योग्य खरीदारी से बिना किसी अतिरिक्त शुल्क के कमाता है।',
      viewOnAmazon: 'Amazon.es पर देखें',
      approxPrice: 'लगभग',
      items: {
        stand: {
          title: 'फोल्डेबल एल्युमिनियम फ़ोन और टैबलेट स्टैंड',
          reason: 'डेस्क या बेड के लिए स्थिर हैंड्स-फ़्री एंगल।',
        },
        earbuds: {
          title: 'हल्के ट्रू वायरलेस ब्लूटूथ ईयरबड्स',
          reason: '5-मिनट के ब्रेक के दौरान स्पष्ट साउंड।',
        },
        charger: {
          title: '65W GaN USB-C फ़ास्ट चार्जर और पावर बैंक',
          reason: 'कॉम्पैक्ट और तेज़ चार्जिंग समाधान।',
        },
        cards: {
          title: 'असली ब्रेक के लिए क्विक कार्ड गेम',
          reason: 'स्क्रीन से दूर 10 मिनट का मज़ेदार खेल।',
        },
      },
    },
    editorial: {
      heading: 'बिना एल्गोरिदम के कैटेगरी अनुसार Shorts क्यों देखें?',
      lead: 'अपनी पसंद की श्रेणी में रहें और 3-सेकंड के ऑटो-एडवांस के साथ समय बचाएं।',
      sec1Title: '1. लॉक्ड कैटेगरी चैनल',
      sec1Body:
        'हर चैनल केवल अपने विषय के क्यूरेटेड वीडियो दिखाता है।',
      sec2Title: '2. आधिकारिक YouTube API और durationSec फ़ॉलबैक',
      sec2Body:
        'एक समय में केवल एक iframe चलता है और क्लिप समाप्त होने पर 3 सेकंड का काउंटडाउन आता है।',
      sec3Title: '3. 5-मिनट ब्रेक मोड और लोकल JSON',
      sec3Body:
        'सभी पसंदीदा और नोट्स आपके ब्राउज़र में सुरक्षित रहते हैं और प्रिंट किए जा सकते हैं।',
      sec4Title: '4. बिना बैकएंड WhatsApp शेयर',
      sec4Body:
        '#s= URL हैश सटीक चैनल और वीडियो को सीधे साझा करता है।',
      faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
      faqs: [
        {
          q: 'ऑटो-एडवांस कैसे काम करता है?',
          a: 'वीडियो खत्म होने पर YouTube API या durationSec टाइमर 3 सेकंड का काउंटडाउन शुरू करता है।',
        },
        {
          q: 'कुछ वीडियो सीधे YouTube पर क्यों खुलते हैं?',
          a: 'कुछ क्रिएटर एम्बेड प्रतिबंधित रखते हैं; आप सीधे YouTube पर खोलें बटन का उपयोग कर सकते हैं।',
        },
      ],
      transparencyNotice:
        'आधिकारिक YouTube प्लेयर पर ऑटो-एडवांस के साथ 100% क्लाइंट-साइड थीम्ड शॉर्ट्स प्लेयर। बिना किसी बैकएंड या AI API कॉल के क्यूरेटेड कैटलॉग और ब्राउज़र स्टोरेज का उपयोग करता है।',
    },
    footer: {
      canonicalLabel: 'कैनोनिकल संस्करण:',
      rights: 'ShortCue — थीम्ड Shorts प्लेयर।',
      adLabel: 'विज्ञापन',
    },
  },

  ru: {
    seo: {
      title: 'ShortCue — Тематические Shorts по Категориям с Автопереходом',
      description:
        'Смотрите YouTube Shorts по категориям с автопереходом, таймером 5-минутного перерыва, избранным, списком Посмотреть позже и отправкой в WhatsApp.',
      h1: 'Тематическая лента Shorts по категориям с автопереходом',
      subtitle:
        'Выберите один из 10 каналов без алгоритмического шума—Спорт, Факты, Наука или Кулинария—с одним официальным плеером и 3-секундным отсчетом.',
    },
    nav: {
      channels: 'Каналы',
      saved: 'Сохраненное',
      howItWorks: 'Как это работает',
      faq: 'Вопросы',
    },
    categories: {
      general: 'Общее',
      curiosities: 'Интересное',
      sports: 'Спорт',
      science: 'Наука и История',
      motor: 'Авто и Гаджеты',
      reality: 'Реалити',
      animals: 'Животные и Природа',
      cooking: 'Кулинария и Еда',
      humor: 'Юмор и Вирусное',
      cinema: 'Кино, Сериалы и Культура',
    },
    player: {
      autoAdvanceLabel: 'Автопереход',
      on: 'ВКЛ',
      off: 'ВЫКЛ',
      nextIn: 'Следующее через',
      cancel: 'Отмена',
      skipNow: 'Пропустить',
      previous: 'Назад',
      next: 'Далее',
      shuffle: 'Случайно',
      play: 'Играть',
      pause: 'Пауза',
      favorite: 'В избранное',
      favorited: 'В избранном',
      watchLater: 'Посмотреть позже',
      inWatchLater: 'Сохранено',
      openYoutube: 'Открыть на YouTube',
      embedNotice:
        'Встраивание ограничено или задерживается? Откройте ролик на YouTube или перейдите к следующему.',
      durationLabel: 'Оценка длит.',
      elapsedLabel: 'Прошло',
      shortcutsHint: 'Клавиши: ←/P Назад · →/N Далее · Пробел Пауза',
      upNext: 'Далее в канале',
      channelLocked: 'Закрытый канал',
      nowPlaying: 'Сейчас играет',
    },
    breakMode: {
      title: '5-минутный перерыв',
      shortsWatched: 'Просмотрено',
      timeElapsed: 'Таймер паузы',
      targetLabel: 'Цель 05:00',
      breakDone: '5-минутный перерыв завершен.',
      resetBreak: 'Сбросить',
    },
    share: {
      whatsapp: 'Отправить в WhatsApp',
      copyLink: 'Копировать ссылку',
      copied: 'Ссылка скопирована',
      whatsappMessage: 'Посмотри этот Short на ShortCue в категории',
    },
    library: {
      heading: 'Локальная библиотека и заметки',
      favoritesTab: 'Избранное',
      watchLaterTab: 'Посмотреть позже',
      notesTab: 'Заметки',
      emptyFavorites: 'Пока нет избранных роликов.',
      emptyWatchLater: 'Список Посмотреть позже пуст.',
      notesPlaceholder: 'Быстрые заметки во время 5-минутного перерыва...',
      exportJson: 'Экспорт JSON',
      importJson: 'Импорт JSON',
      importSuccess: 'Резервная копия загружена.',
      importError: 'Неверный файл JSON.',
      printList: 'Печать списка',
      playItem: 'Смотреть',
      removeItem: 'Удалить',
      printTitle: 'ShortCue — Избранное и заметки',
    },
    diagram: {
      heading: 'Принцип работы ShortCue',
      step1Title: 'Лента по категориям (10 каналов)',
      step1Sub: 'Тематическая изоляция без ухода в случайные клипы',
      step2Title: 'Один плеер + Автопереход',
      step2Sub: 'YouTube API + 3с отсчет и таймер durationSec',
      step3Title: 'Избранное, печать и WhatsApp',
      step3Sub: 'Локальный JSON и точные ссылки #s=',
    },
    affiliate: {
      heading: 'Удобные аксессуары для перерыва',
      subheading: 'Компактные гаджеты для комфортного просмотра без рук.',
      disclosure:
        'Партнерское уведомление: Как участник программы Amazon (тег: bastelar-21), ShortCue получает комиссию за покупки на amazon.es без доплаты для вас.',
      viewOnAmazon: 'Открыть на Amazon.es',
      approxPrice: 'Около',
      items: {
        stand: {
          title: 'Складная алюминиевая подставка для телефона',
          reason: 'Удобный вертикальный угол для стола или кровати.',
        },
        earbuds: {
          title: 'Легкие беспроводные наушники Bluetooth',
          reason: 'Чистый звук на 5-минутном перерыве.',
        },
        charger: {
          title: 'Быстрая зарядка 65W GaN USB-C и пауэрбанк',
          reason: 'Компактное питание для смартфона и планшета.',
        },
        cards: {
          title: 'Быстрая карточная игра для отдыха от экрана',
          reason: 'Короткая партия на 10 минут для переключения внимания.',
        },
      },
    },
    editorial: {
      heading: 'Зачем смотреть Shorts по категориям без алгоритма?',
      lead: 'Предсказуемые тематические каналы с официальным плеером и контролем времени.',
      sec1Title: '1. Изолированные тематические каналы',
      sec1Body:
        'Очередь всегда остается внутри выбранной категории.',
      sec2Title: '2. Официальный YouTube API + резерв durationSec',
      sec2Body:
        'Активен только один iframe, а по завершении запускается 3-секундный отсчет.',
      sec3Title: '3. 5-минутный перерыв и локальный JSON',
      sec3Body:
        'Все списки хранятся в localStorage браузера с экспортом в JSON и печатью.',
      sec4Title: '4. Мгновенная ссылка в WhatsApp без сервера',
      sec4Body:
        'Параметры ролика и категории кодируются в хэше #s=.',
      faqHeading: 'Частые вопросы',
      faqs: [
        {
          q: 'Как работает автопереход?',
          a: 'После окончания ролика (через YouTube API или durationSec) идет 3-секундный отсчет перед следующим.',
        },
        {
          q: 'Почему некоторые видео нужно открывать на YouTube?',
          a: 'Авторы могут запрещать встраивание; кнопка Открыть на YouTube всегда доступна.',
        },
      ],
      transparencyNotice:
        'Тематический плеер Shorts на 100 % работает на стороне клиента поверх официального плеера YouTube. Использует курируемый каталог и локальное хранилище браузера без сервера и API ИИ.',
    },
    footer: {
      canonicalLabel: 'Канонический адрес:',
      rights: 'ShortCue — Тематический плеер Shorts.',
      adLabel: 'Реклама',
    },
  },

  zh: {
    seo: {
      title: 'ShortCue — 分类主题短视频与自动连播频道',
      description:
        '按分类观看精选 YouTube Shorts：支持自动连播、5分钟休息计时、本地收藏、稍后观看和 WhatsApp 分享。100% 纯前端运行。',
      h1: '支持自动连播的分类主题 YouTube Shorts 播放器',
      subtitle:
        '从体育、奇闻、科学与历史或美食等 10 个精选频道中选择，单播放器流畅切换，3 秒倒计时自动连播。',
    },
    nav: {
      channels: '频道',
      saved: '收藏夹',
      howItWorks: '工作原理',
      faq: '常见问题',
    },
    categories: {
      general: '综合',
      curiosities: '奇闻趣事',
      sports: '体育运动',
      science: '科学与历史',
      motor: '汽车与数码',
      reality: '纪实生活',
      animals: '动物与自然',
      cooking: '美食与烹饪',
      humor: '幽默搞笑',
      cinema: '影视与文化',
    },
    player: {
      autoAdvanceLabel: '自动连播',
      on: '开启',
      off: '关闭',
      nextIn: '即将播放',
      cancel: '取消',
      skipNow: '立即跳过',
      previous: '上一个',
      next: '下一个',
      shuffle: '随机播放',
      play: '播放',
      pause: '暂停',
      favorite: '收藏',
      favorited: '已收藏',
      watchLater: '稍后观看',
      inWatchLater: '已加入',
      openYoutube: '在 YouTube 打开',
      embedNotice:
        '视频受限或加载较慢？可直接前往 YouTube 观看或跳过当前视频。',
      durationLabel: '预计时长',
      elapsedLabel: '已播放',
      shortcutsHint: '快捷键：←/P 上一个 · →/N 下一个 · 空格 暂停',
      upNext: '频道即将播放',
      channelLocked: '锁定频道',
      nowPlaying: '正在播放',
    },
    breakMode: {
      title: '5 分钟小憩模式',
      shortsWatched: '已看条数',
      timeElapsed: '休息计时',
      targetLabel: '目标 05:00',
      breakDone: '5 分钟小憩已完成。',
      resetBreak: '重置计时',
    },
    share: {
      whatsapp: '分享到 WhatsApp',
      copyLink: '复制分享链接',
      copied: '链接已复制',
      whatsappMessage: '来看这个 ShortCue 精选短视频：',
    },
    library: {
      heading: '本地收藏库与笔记',
      favoritesTab: '我的收藏',
      watchLaterTab: '稍后观看',
      notesTab: '随手记',
      emptyFavorites: '暂无收藏视频。',
      emptyWatchLater: '稍后观看列表为空。',
      notesPlaceholder: '记录 5 分钟小憩时的灵感或笔记...',
      exportJson: '导出 JSON',
      importJson: '导入 JSON',
      importSuccess: '备份已导入本地存储。',
      importError: 'JSON 文件格式无效。',
      printList: '打印列表',
      playItem: '播放',
      removeItem: '移除',
      printTitle: 'ShortCue — 收藏与笔记清单',
    },
    diagram: {
      heading: 'ShortCue 无算法干扰架构',
      step1Title: '分类频道（10 大主题）',
      step1Sub: '严格限定单一主题，不被随机推荐带偏',
      step2Title: '单播放器 + 自动连播',
      step2Sub: '官方 YouTube API + 3 秒倒计时与 durationSec 兜底',
      step3Title: '收藏、打印与 WhatsApp',
      step3Sub: '本地 JSON 备份与 #s= 精确分享链接',
    },
    affiliate: {
      heading: '实用桌面与小憩好物',
      subheading: '提升舒适观看体验的便携配件推荐。',
      disclosure:
        '联盟披露：作为亚马逊联盟成员（标签：bastelar-21），ShortCue 通过 amazon.es 的合资格购买获得佣金，不会增加您的费用。',
      viewOnAmazon: '在 Amazon.es 查看',
      approxPrice: '约',
      items: {
        stand: {
          title: '折叠铝合金手机平板支架',
          reason: '桌面或床头免手持稳定视角。',
        },
        earbuds: {
          title: '轻量真无线蓝牙耳机',
          reason: '5 分钟小憩随时享受清晰音效。',
        },
        charger: {
          title: '65W GaN USB-C 快充头与充电宝',
          reason: '小巧便携，快速补充电量。',
        },
        cards: {
          title: '桌面快节奏卡牌桌游',
          reason: '10 分钟轻松局，真正离开屏幕放松。',
        },
      },
    },
    editorial: {
      heading: '为什么选择无算法的分类短视频播放器？',
      lead: '按兴趣频道专注观看，拒绝无休止的算法信息流。',
      sec1Title: '1. 锁定主题频道',
      sec1Body:
        '每个频道仅播放所属领域的精选内容，不会混入无关推送。',
      sec2Title: '2. 官方 YouTube API + durationSec 定时兜底',
      sec2Body:
        '每次仅加载一个官方播放器，播放结束触发 3 秒温和倒计时。',
      sec3Title: '3. 5 分钟休息计时与 JSON 备份',
      sec3Body:
        '数据完全保存在本地 localStorage，支持导出 JSON 与一键打印。',
      sec4Title: '4. 无需后端的 WhatsApp 链接分享',
      sec4Body:
        '通过 URL 哈希 #s= 编码当前频道和视频，随时分享给好友。',
      faqHeading: '常见问题解答',
      faqs: [
        {
          q: '自动连播如何触发？',
          a: '通过 YouTube IFrame API 监听结束事件，并配有 durationSec 计时兜底，倒计时 3 秒后自动切换。',
        },
        {
          q: '为什么部分视频需要跳转 YouTube 打开？',
          a: '部分作者限制第三方嵌入播放，页面提供直达 YouTube 链接与跳过按钮。',
        },
      ],
      transparencyNotice:
        '基于官方 YouTube 播放器的 100% 纯前端主题短视频播放器。使用精选目录与浏览器本地存储，无需后端服务器、抓取或 AI API 调用。',
    },
    footer: {
      canonicalLabel: '规范网址：',
      rights: 'ShortCue — 分类短视频播放器。',
      adLabel: '广告',
    },
  },

  ja: {
    seo: {
      title: 'ShortCue — カテゴリー別ショート動画＆自動再生プレイヤー',
      description:
        'カテゴリー別にYouTubeショートを自動再生。5分休憩タイマー、お気に入り、後で見る、WhatsApp共有に対応した100%クライアントサイドアプリ。',
      h1: 'カテゴリー別・自動再生対応のテーマ別ショート動画フィード',
      subtitle:
        'スポーツ、雑学、科学と歴史、料理など10の専用チャンネルから選択。単一公式プレイヤーと3秒カウントダウンで快適に視聴。',
    },
    nav: {
      channels: 'チャンネル',
      saved: '保存リスト',
      howItWorks: '仕組み',
      faq: 'FAQ',
    },
    categories: {
      general: '総合',
      curiosities: '雑学・豆知識',
      sports: 'スポーツ',
      science: '科学・歴史',
      motor: '車・ガジェット',
      reality: 'リアリティ',
      animals: '動物・自然',
      cooking: '料理・グルメ',
      humor: 'おもしろ・話題',
      cinema: '映画・ドラマ・カルチャー',
    },
    player: {
      autoAdvanceLabel: '自動再生',
      on: 'ON',
      off: 'OFF',
      nextIn: '次の動画まで',
      cancel: 'キャンセル',
      skipNow: '今すぐ次へ',
      previous: '前へ',
      next: '次へ',
      shuffle: 'シャッフル',
      play: '再生',
      pause: '一時停止',
      favorite: 'お気に入り',
      favorited: 'お気に入り済み',
      watchLater: '後で見る',
      inWatchLater: '追加済み',
      openYoutube: 'YouTubeで開く',
      embedNotice:
        '埋め込みが制限されている場合は、YouTubeで直接開くか次へスキップしてください。',
      durationLabel: '目安時間',
      elapsedLabel: '経過',
      shortcutsHint: '操作: ←/P 前へ · →/N 次へ · Space 停止/再生',
      upNext: 'チャンネル内の次の動画',
      channelLocked: '固定チャンネル',
      nowPlaying: '再生中',
    },
    breakMode: {
      title: '5分間の休憩モード',
      shortsWatched: '視聴数',
      timeElapsed: '経過時間',
      targetLabel: '目標 05:00',
      breakDone: '5分間の休憩が完了しました。',
      resetBreak: 'リセット',
    },
    share: {
      whatsapp: 'WhatsAppで共有',
      copyLink: 'リンクをコピー',
      copied: 'コピーしました',
      whatsappMessage: 'ShortCueのおすすめ動画をチェック:',
    },
    library: {
      heading: 'ローカル保存とメモ',
      favoritesTab: 'お気に入り',
      watchLaterTab: '後で見る',
      notesTab: 'メモ',
      emptyFavorites: 'お気に入りはまだありません。',
      emptyWatchLater: '後で見るリストは空です。',
      notesPlaceholder: '5分休憩中のアイデアやメモを記録...',
      exportJson: 'JSON書き出し',
      importJson: 'JSON読み込み',
      importSuccess: 'バックアップを読み込みました。',
      importError: '無効なJSONファイルです。',
      printList: 'リストを印刷',
      playItem: '再生',
      removeItem: '削除',
      printTitle: 'ShortCue — お気に入り＆メモ',
    },
    diagram: {
      heading: 'ShortCueの視聴フロー',
      step1Title: 'カテゴリー別フィード（10ch）',
      step1Sub: 'アルゴリズムに流されないテーマ固定再生',
      step2Title: '単一プレイヤー＋自動再生',
      step2Sub: '公式YouTube API＋3秒カウントダウン＆durationSec補完',
      step3Title: 'お気に入り・印刷・共有',
      step3Sub: 'ローカルJSON保存と#s= WhatsAppリンク',
    },
    affiliate: {
      heading: '快適な視聴のための周辺アイテム',
      subheading: 'ハンズフリー視聴や息抜きに便利なコンパクトアイテム。',
      disclosure:
        'アフィリエイト開示: Amazonアソシエイト（タグ: bastelar-21）として、ShortCueはamazon.esでの適格販売により収入を得ています。',
      viewOnAmazon: 'Amazon.esで見る',
      approxPrice: '約',
      items: {
        stand: {
          title: '折りたたみアルミ製スマホ・タブレットスタンド',
          reason: 'デスクやベッドサイドでの安定した縦置き視聴に。',
        },
        earbuds: {
          title: '軽量完全ワイヤレスBluetoothイヤホン',
          reason: '5分休憩中もクリアなサウンドを手軽に。',
        },
        charger: {
          title: '65W GaN USB-C急速充電器＆モバイルバッテリー',
          reason: '省スペースで素早く充電を確保。',
        },
        cards: {
          title: '息抜き用クイックカードゲーム',
          reason: '画面から離れて楽しめる10分間のリフレッシュ。',
        },
      },
    },
    editorial: {
      heading: 'アルゴリズムなしでカテゴリー別にショート動画を楽しむ理由',
      lead: 'テーマごとの専用チャンネルとタイマー管理で、意図した息抜きを実現します。',
      sec1Title: '1. テーマ固定の10チャンネル',
      sec1Body:
        '一般的なフィードのように無関係な動画へ流されず、選んだジャンル内で再生が続きます。',
      sec2Title: '2. 公式YouTube API＋durationSecバックアップ',
      sec2Body:
        '常に1つのiframeのみを読み込み、終了検知またはdurationSec経過後に3秒カウントダウンで次へ進みます。',
      sec3Title: '3. 5分休憩ピル＆JSONバックアップ',
      sec3Body:
        '視聴数や経過時間を等幅数字で表示。お気に入りやメモはブラウザに保存され、JSON出力や印刷が可能です。',
      sec4Title: '4. サーバー不要のWhatsApp共有',
      sec4Body:
        'URLハッシュ（#s=）にチャンネルと動画を記録し、そのままリンクを共有できます。',
      faqHeading: 'よくある質問',
      faqs: [
        {
          q: '自動再生はどのように動きますか？',
          a: 'YouTube IFrame APIの終了イベントまたはdurationSecのフォールバックにより、3秒のカウントダウン後に次の動画へ進みます。',
        },
        {
          q: 'YouTubeで直接開くリンクが表示されるのはなぜですか？',
          a: '一部の動画は外部サイトへの埋め込みが制限されているため、YouTubeで開くボタンとスキップを用意しています。',
        },
      ],
      transparencyNotice:
        '公式YouTubeプレイヤー上で動作する100%クライアントサイドのテーマ別ショート動画プレイヤー。サーバーやAI APIを使わず、厳選カタログとブラウザ保存のみを利用します。',
    },
    footer: {
      canonicalLabel: '正規URL:',
      rights: 'ShortCue — テーマ別ショート動画プレイヤー。',
      adLabel: '広告',
    },
  },
};
