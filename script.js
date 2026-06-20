const cardContainer = document.querySelector('#cards');
const searchInput = document.getElementById('searchInput');
const typeFilter = document.getElementById('typeFilter');
const sortSelect = document.getElementById('sortSelect');
const searchButton = document.getElementById('searchButton');

function formatCandy(value) {
   return value === undefined || value === null ? 'undefined' : String(value);
}

function buildCard(pokemon) {
   const types = Array.isArray(pokemon.type) ? pokemon.type.join(' / ') : (pokemon.type || '');
   const weaknesses = Array.isArray(pokemon.weaknesses) ? pokemon.weaknesses.join(' ') : (pokemon.weaknesses || '');
   const candy = pokemon.candy_count !== undefined ? pokemon.candy_count : (pokemon.candy || 'undefined');
   const localImg = `images/${pokemon.num}.png`;
   const remoteImg = pokemon.img || '';

   return `
      <div class="card">
         <span class="card-id">#${pokemon.num}</span>
         <h2>${pokemon.name}</h2>
         <img src="${localImg}" alt="${pokemon.name}" onerror="this.onerror=null;this.src='${remoteImg}';" />
         <div class="types">${types}</div>
         <p><strong>Candy count:</strong> ${formatCandy(candy)}</p>
         <p>${pokemon.weight}</p>
         <p class="weaknesses">${weaknesses}</p>
         <div class="spawn-time">${pokemon.spawn_time || ''}</div>
      </div>
   `;
}

function render(list) {
   cardContainer.innerHTML = list.map(buildCard).join('');
}

function applyFilters() {
   const query = searchInput.value.trim().toLowerCase();
   const selectedType = typeFilter.value;

   let filtered = pokemons.filter(p => {
      const typeString = Array.isArray(p.type) ? p.type.join(' ').toLowerCase() : String(p.type || '').toLowerCase();
      const matchesText = query === '' || p.name.toLowerCase().includes(query) || p.num.toLowerCase() === query || String(p.id) === query || typeString.includes(query);
      const matchesType = selectedType === 'all' || (Array.isArray(p.type) && p.type.includes(selectedType));
      return matchesText && matchesType;
   });

   if (sortSelect.value === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
   } else {
      filtered.sort((a, b) => parseInt(a.num, 10) - parseInt(b.num, 10));
   }

   render(filtered);
}

// Events
searchButton.addEventListener('click', applyFilters);
searchInput.addEventListener('input', applyFilters);
typeFilter.addEventListener('change', applyFilters);
sortSelect.addEventListener('change', applyFilters);

// Initial render
render(pokemons);