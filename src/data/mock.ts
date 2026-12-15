export const kpis = [
  {
    id: 'revenus',
    label: 'Revenus locatifs',
    value: '128 450 €',
    delta: '+12,4 %',
    positive: true,
    hint: 'vs mois dernier',
  },
  {
    id: 'occupation',
    label: "Taux d'occupation",
    value: '94,2 %',
    delta: '+2,1 %',
    positive: true,
    hint: 'parc global',
  },
  {
    id: 'contrats',
    label: 'Contrats actifs',
    value: '186',
    delta: '+8',
    positive: true,
    hint: 'ce trimestre',
  },
  {
    id: 'alertes',
    label: 'Actions MILA',
    value: '23',
    delta: '5 urgentes',
    positive: false,
    hint: 'à traiter',
  },
];

export const revenueSeries = [
  { mois: 'Jan', revenus: 98000, charges: 32000 },
  { mois: 'Fév', revenus: 102000, charges: 33500 },
  { mois: 'Mar', revenus: 108500, charges: 34100 },
  { mois: 'Avr', revenus: 112000, charges: 35000 },
  { mois: 'Mai', revenus: 118200, charges: 36200 },
  { mois: 'Juin', revenus: 121800, charges: 37000 },
  { mois: 'Juil', revenus: 124500, charges: 37800 },
  { mois: 'Août', revenus: 122000, charges: 36500 },
  { mois: 'Sep', revenus: 126300, charges: 38200 },
  { mois: 'Oct', revenus: 127800, charges: 39000 },
  { mois: 'Nov', revenus: 128450, charges: 39500 },
];

export const portfolioSplit = [
  { name: 'Résidentiel', value: 52, color: '#00C9FF' },
  { name: 'Bureaux', value: 28, color: '#007BFF' },
  { name: 'Commerces', value: 14, color: '#40E0D0' },
  { name: 'Autres', value: 6, color: '#92FE9D' },
];

export const properties = [
  {
    id: 1,
    name: 'Résidence Horizon',
    city: 'Lyon',
    type: 'Résidentiel',
    occupation: 98,
    loyer: '4 280 €',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
  },
  {
    id: 2,
    name: 'Tour Atlas',
    city: 'Paris',
    type: 'Bureaux',
    occupation: 91,
    loyer: '18 600 €',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
  },
  {
    id: 3,
    name: 'Lofts Canal',
    city: 'Nantes',
    type: 'Résidentiel',
    occupation: 100,
    loyer: '3 150 €',
    image:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
  },
  {
    id: 4,
    name: 'Galerie Seine',
    city: 'Bordeaux',
    type: 'Commerce',
    occupation: 86,
    loyer: '7 920 €',
    image:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
  },
];

export const activities = [
  {
    id: 1,
    title: 'Bail renouvelé — Appart. 3B Horizon',
    time: 'Il y a 12 min',
    type: 'success' as const,
  },
  {
    id: 2,
    title: 'MILA a détecté un retard de loyer',
    time: 'Il y a 34 min',
    type: 'alert' as const,
  },
  {
    id: 3,
    title: 'Sync Microsoft 365 terminée',
    time: 'Il y a 1 h',
    type: 'info' as const,
  },
  {
    id: 4,
    title: 'Nouveau prospect commerce Bordeaux',
    time: 'Il y a 2 h',
    type: 'success' as const,
  },
  {
    id: 5,
    title: 'Audit agents IA — score 98/100',
    time: 'Il y a 3 h',
    type: 'info' as const,
  },
];

export const chatMessages = [
  {
    id: 1,
    role: 'mila' as const,
    text: "Bonjour Camille. J'ai analysé votre parc : 3 baux arrivent à échéance sous 30 jours. Souhaitez-vous que je prépare les relances ?",
  },
  {
    id: 2,
    role: 'user' as const,
    text: "Oui, priorise les lots à fort taux d'occupation historique.",
  },
  {
    id: 3,
    role: 'mila' as const,
    text: "Parfait. J'ai classé Résidence Horizon et Lofts Canal en priorité haute. Brouillons de courriers générés et prêts à valider.",
  },
];

export const navItems = [
  { id: 'vue', label: 'Vue globale' },
  { id: 'locatif', label: 'Gestion locative' },
  { id: 'entreprise', label: 'Entreprise' },
  { id: 'mila', label: 'Assistant MILA' },
  { id: 'sync', label: 'Synchronisation' },
];
