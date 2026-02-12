// EXERCICE 1 : Declaration et manipulation des objets

// Tableau des étudiants
const etudiants = [
  { id: 1, nom: "JeanLuck", filiere: "GL", moyenne: 17 },
  { id: 2, nom: "Mamiratra", filiere: "ARSB", moyenne: 9 },
  { id: 3, nom: "Yandie", filiere: "IAD", moyenne: 12 },
  { id: 4, nom: "Fabio", filiere: "GL", moyenne: 11 },
  { id: 5, nom: "Leticia", filiere: "GL", moyenne: 8 },
  { id: 6, nom: "Princy", filiere: "ARSB", moyenne: 13 },
  { id: 7, nom: "Lucas", filiere: "IAD", moyenne: 11 },
];

// 1. Afficher le nom de tous les étudiants
console.log("Liste des noms :");
etudiants.forEach((e) => console.log(e.nom));

// 2. Utiliser la destructuration pour extraire nom et moyenne
console.log("\nDestructuration (nom et moyenne) :");
etudiants.forEach(({ nom, moyenne }) => {
  console.log(`${nom} : ${moyenne}`);
});




// EXERCICE 2 : Manipulation des tableau (map, filter)

// Étudiants ayant une moyenne ≥ 10
const admis = etudiants.filter((e) => e.moyenne >= 10);
console.log("\nÉtudiants admis (moyenne ≥ 10) :");
console.log(admis);

// Nouveau tableau contenant uniquement les noms
const noms = etudiants.map((e) => e.nom);
console.log("\nTableau des noms :");
console.log(noms);

// Ajouter 1 point à toutes les moyennes (sans modifier le tableau original)
const etudiantsBonus = etudiants.map((e) => ({
  ...e,
  moyenne: e.moyenne + 1,
}));

console.log("\nNouvelles moyennes (+1 point) :");
console.log(etudiantsBonus);




// EXERCICE 3 : Fonction flechees et template literals

// Fonction fléchée
const afficherEtudiant = (etudiant) => {
  console.log(
    `L’étudiant ${etudiant.nom} de la filière ${etudiant.filiere} a une moyenne de ${etudiant.moyenne}`,
  );
};

// Exemple d’utilisation
console.log("\nAffichage avec template literal :");
afficherEtudiant(etudiants[0]);



// EXERCICE 4 : Programmation asynchrone (async / await)

// Simulation appel API
function chargerEtudiants() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(etudiants);
    }, 2000);
  });
}

// 1,2,3,4. Fonction async avec try/catch
const afficherApresChargement = async () => {
  try {
    console.log("\nChargement des étudiants...");
    const data = await chargerEtudiants();
    console.log("Liste chargée :");
    console.log(data);
  } catch (error) {
    console.error("Erreur lors du chargement :", error);
  }
};

// Appel de la fonction
afficherApresChargement();



// EXERCICE 5 : Calcul de la moyenne generale de la 
// classe avec reduce()

// Calcul de la moyenne générale
const moyenneGenerale =
  etudiants.reduce((total, e) => total + e.moyenne, 0) / etudiants.length;

console.log("\nMoyenne générale de la classe :", moyenneGenerale);
