// Catalogue des bouquets
// Les bouquets sont chargés depuis data/bouquets.json, puis affichés dans la page.

const liste = document.querySelector('#liste-bouquets');
const filtres = document.querySelector('#filtres');

let bouquets = [];

function formaterPrix(prix) {
  return prix.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });
}

function carte(bouquet) {
  return `
    <li class="overflow-hidden rounded-2xl bg-creme shadow-sm">
      <img
  src="${bouquet.image}"
  alt="${bouquet.alt}"
  class="aspect-4/3 w-full object-cover"
  width="480"
  height="360"
  loading="lazy"
>
      <div class="p-6">
        <h3 class="font-titre text-xl font-bold">${bouquet.nom}</h3>
        <p class="mt-2 text-sm text-encre/80">${bouquet.description}</p>
        <div class="mt-6 flex items-center justify-between">
          <p class="text-lg font-semibold text-bordeaux">${formaterPrix(bouquet.prix)}</p>
          <a href="https://boutique.fleurs-roussel.fr/?bouquet=${bouquet.id}" class="font-semibold text-framboise underline-offset-4 hover:underline">
            Commander<span class="sr-only"> le bouquet ${bouquet.nom}</span>
          </a>
        </div>
      </div>
    </li>`;
}

function afficher(occasion) {
  const choisis = occasion === 'toutes'
    ? bouquets
    : bouquets.filter((b) => b.occasions.includes(occasion));
  liste.innerHTML = choisis.map(carte).join('');
}

function afficherFiltres(occasions) {
  const boutons = [{ id: 'toutes', libelle: 'Toutes' }, ...occasions];

  filtres.innerHTML = boutons.map((o) => `
    <button
      type="button"
      data-occasion="${o.id}"
      class="rounded-full border-2 border-framboise px-4 py-2 text-sm font-semibold text-framboise transition-colors hover:bg-petale focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-framboise aria-pressed:bg-framboise aria-pressed:text-white"
      aria-pressed="${o.id === 'toutes'}"
    >
      ${o.libelle}
    </button>
  `).join('');
}

filtres.addEventListener('click', (evenement) => {
  const bouton = evenement.target.closest('button');
  if (!bouton) return;
  filtres.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === bouton));
  afficher(bouton.dataset.occasion);
});

async function charger() {
  try {
    const reponse = await fetch('data/bouquets.json');

    if (!reponse.ok) {
      throw new Error('Impossible de charger le catalogue.');
    }

    const donnees = await reponse.json();

    bouquets = donnees.bouquets;
    afficherFiltres(donnees.occasions);
    afficher('toutes');

  } catch (erreur) {
    console.error('Erreur lors du chargement des bouquets :', erreur);

    liste.innerHTML = `
      <li class="col-span-full rounded-xl bg-creme p-6 text-center">
        <p class="font-semibold">Le catalogue est momentanément indisponible.</p>
        <p class="mt-2 text-sm">Veuillez réessayer dans quelques instants.</p>
      </li>
    `;
  }
}

charger();