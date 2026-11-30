const DATA = {
  portfolio: {
    or_suisse_g: 201.51,
    or_belgique_g: 0,
    argent_g: 373.21,

    or_suisse_cost: 9125,
    or_belgique_cost: 0,
    argent_cost: 663.02
  },

  etf: {
    monde: { parts: 7, buy: 1171.44 },
    seniors: { parts: 14, buy: 1028.89 },
    juniors: { parts: 0, buy: 0 },
    petrole: { parts: 0, buy: 0},
    or: {parts: 0, buy: 0.0},
    argent: {parts: 22, buy: 1059.90}
  }
};

// ⚠️ IMPORTANT
// Les parts ETF sont gérées ici (source de vérité)
// Le Google Sheet doit être mis à jour pour rester cohérent avec l’historique
