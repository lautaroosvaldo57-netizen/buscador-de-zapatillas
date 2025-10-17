const popularModels = [
    "Air Force 1", "Air Max 90", "Ultraboost", "NMD", 
    "RS-X", "Cali", "Suede Classic", "Disruptor", "Mindblower"
];

const shoeInput = document.getElementById('shoeInput');
const suggestionsDiv = document.getElementById('suggestions');
const brandSelect = document.getElementById('brandSelect');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');

const stores = [
    { name: "StockCenter", url: "https://www.stockcenter.com.ar/zapatillas?q=" },
    { name: "Solo Deportes", url: "https://www.solodeportes.com.ar/calzado/zapatillas?q=" },
    { name: "Dexter", url: "https://www.dexter.com.ar/zapatillas?q=" },
    { name: "Open Sports", url: "https://www.opensports.com.ar/hombre/zapatillas.html?q=" },
    { name: "Grid", url: "https://www.grid.com.ar/search?q=" },
    { name: "Dash", url: "https://www.dash.com.ar/search?q=" }
];

function generateResults(model) {
    resultsDiv.innerHTML = '';
    const selectedStore = brandSelect.value;

    const filteredStores = selectedStore === 'all' ? stores : stores.filter(s => s.name.toLowerCase() === selectedStore);

    filteredStores.forEach(store => {
        const div = document.createElement('div');
        div.className = 'result-item';
        div.innerHTML = `<a href="${store.url}${encodeURIComponent(model)}" target="_blank">${store.name} - ${model}</a>`;
        resultsDiv.appendChild(div);
    });
}

// Autocompletado
shoeInput.addEventListener('input', () => {
    const query = shoeInput.value.trim().toLowerCase();
    suggestionsDiv.innerHTML = '';

    if(query.length === 0) return;

    const matches = popularModels.filter(model => model.toLowerCase().includes(query));

    matches.forEach(model => {
        const div = document.createElement('div');
        div.className = 'suggestion-item';
        div.textContent = model;
        div.addEventListener('click', () => {
            shoeInput.value = model;
            suggestionsDiv.innerHTML = '';
            generateResults(model);
        });
        suggestionsDiv.appendChild(div);
    });
});

// Buscar y generar enlace compartible
searchBtn.addEventListener('click', () => {
    const model = shoeInput.value.trim();
    const store = brandSelect.value;
    if(model !== '') {
        window.location.href = `index.html?model=${encodeURIComponent(model)}&store=${encodeURIComponent(store)}`;
    }
});

// Leer parámetros al cargar la página
window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const modelParam = urlParams.get('model') || '';
    const storeParam = urlParams.get('store') || 'all';

    shoeInput.value = modelParam;
    brandSelect.value = storeParam;

    if(modelParam !== '') generateResults(modelParam);
});
