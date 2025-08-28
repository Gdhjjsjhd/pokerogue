// Game state
let estagio = 1;
let time = [];
let pokemonAtivo = null;
let pokemonsEncontrados = [];
let currentEnemy = null;

// Image cache for Pokémon sprites
const imageCache = {};

// Sprite name mapping for special cases
const spriteMap = {
  'Nidoran♂': 'nidoranm',
  'Nidoran♀': 'nidoranf'
};

// Pokémon data
const iniciais = {
  "Bulbasaur": { evoluiPara: "Ivysaur", nivelEvolui: 16 },
  "Ivysaur": { evoluiPara: "Venusaur", nivelEvolui: 32 },
  "Venusaur": { evoluiPara: null, nivelEvolui: Infinity },
  "Charmander": { evoluiPara: "Charmeleon", nivelEvolui: 16 },
  "Charmeleon": { evoluiPara: "Charizard", nivelEvolui: 36 },
  "Charizard": { evoluiPara: null, nivelEvolui: Infinity },
  "Squirtle": { evoluiPara: "Wartortle", nivelEvolui: 16 },
  "Wartortle": { evoluiPara: "Blastoise", nivelEvolui: 36 },
  "Blastoise": { evoluiPara: null, nivelEvolui: Infinity },
  "Chikorita": { evoluiPara: "Bayleef", nivelEvolui: 16 },
  "Bayleef": { evoluiPara: "Meganium", nivelEvolui: 32 },
  "Meganium": { evoluiPara: null, nivelEvolui: Infinity },
  "Cyndaquil": { evoluiPara: "Quilava", nivelEvolui: 14 },
  "Quilava": { evoluiPara: "Typhlosion", nivelEvolui: 36 },
  "Typhlosion": { evoluiPara: null, nivelEvolui: Infinity },
  "Totodile": { evoluiPara: "Croconaw", nivelEvolui: 18 },
  "Croconaw": { evoluiPara: "Feraligatr", nivelEvolui: 30 },
  "Feraligatr": { evoluiPara: null, nivelEvolui: Infinity },
  "Treecko": { evoluiPara: "Grovyle", nivelEvolui: 16 },
  "Grovyle": { evoluiPara: "Sceptile", nivelEvolui: 36 },
  "Sceptile": { evoluiPara: null, nivelEvolui: Infinity },
  "Torchic": { evoluiPara: "Combusken", nivelEvolui: 16 },
  "Combusken": { evoluiPara: "Blaziken", nivelEvolui: 36 },
  "Blaziken": { evoluiPara: null, nivelEvolui: Infinity },
  "Mudkip": { evoluiPara: "Marshtomp", nivelEvolui: 16 },
  "Marshtomp": { evoluiPara: "Swampert", nivelEvolui: 36 },
  "Swampert": { evoluiPara: null, nivelEvolui: Infinity },
  "Turtwig": { evoluiPara: "Grotle", nivelEvolui: 18 },
  "Grotle": { evoluiPara: "Torterra", nivelEvolui: 32 },
  "Torterra": { evoluiPara: null, nivelEvolui: Infinity },
  "Chimchar": { evoluiPara: "Monferno", nivelEvolui: 14 },
  "Monferno": { evoluiPara: "Infernape", nivelEvolui: 36 },
  "Infernape": { evoluiPara: null, nivelEvolui: Infinity },
  "Piplup": { evoluiPara: "Prinplup", nivelEvolui: 16 },
  "Prinplup": { evoluiPara: "Empoleon", nivelEvolui: 36 },
  "Empoleon": { evoluiPara: null, nivelEvolui: Infinity },
  "Snivy": { evoluiPara: "Servine", nivelEvolui: 17 },
  "Servine": { evoluiPara: "Serperior", nivelEvolui: 36 },
  "Serperior": { evoluiPara: null, nivelEvolui: Infinity },
  "Tepig": { evoluiPara: "Pignite", nivelEvolui: 17 },
  "Pignite": { evoluiPara: "Emboar", nivelEvolui: 36 },
  "Emboar": { evoluiPara: null, nivelEvolui: Infinity },
  "Oshawott": { evoluiPara: "Dewott", nivelEvolui: 17 },
  "Dewott": { evoluiPara: "Samurott", nivelEvolui: 36 },
  "Samurott": { evoluiPara: null, nivelEvolui: Infinity },
  "Chespin": { evoluiPara: "Quilladin", nivelEvolui: 16 },
  "Quilladin": { evoluiPara: "Chesnaught", nivelEvolui: 36 },
  "Chesnaught": { evoluiPara: null, nivelEvolui: Infinity },
  "Fennekin": { evoluiPara: "Braixen", nivelEvolui: 16 },
  "Braixen": { evoluiPara: "Delphox", nivelEvolui: 36 },
  "Delphox": { evoluiPara: null, nivelEvolui: Infinity },
  "Froakie": { evoluiPara: "Frogadier", nivelEvolui: 16 },
  "Frogadier": { evoluiPara: "Greninja", nivelEvolui: 36 },
  "Greninja": { evoluiPara: null, nivelEvolui: Infinity },
  "Rowlet": { evoluiPara: "Dartrix", nivelEvolui: 17 },
  "Dartrix": { evoluiPara: "Decidueye", nivelEvolui: 34 },
  "Decidueye": { evoluiPara: null, nivelEvolui: Infinity },
  "Litten": { evoluiPara: "Torracat", nivelEvolui: 17 },
  "Torracat": { evoluiPara: "Incineroar", nivelEvolui: 34 },
  "Incineroar": { evoluiPara: null, nivelEvolui: Infinity },
  "Popplio": { evoluiPara: "Brionne", nivelEvolui: 17 },
  "Brionne": { evoluiPara: "Primarina", nivelEvolui: 34 },
  "Primarina": { evoluiPara: null, nivelEvolui: Infinity },
  "Grookey": { evoluiPara: "Thwackey", nivelEvolui: 16 },
  "Thwackey": { evoluiPara: "Rillaboom", nivelEvolui: 35 },
  "Rillaboom": { evoluiPara: null, nivelEvolui: Infinity },
  "Scorbunny": { evoluiPara: "Raboot", nivelEvolui: 16 },
  "Raboot": { evoluiPara: "Cinderace", nivelEvolui: 35 },
  "Cinderace": { evoluiPara: null, nivelEvolui: Infinity },
  "Sobble": { evoluiPara: "Drizzile", nivelEvolui: 16 },
  "Drizzile": { evoluiPara: "Inteleon", nivelEvolui: 35 },
  "Inteleon": { evoluiPara: null, nivelEvolui: Infinity },
  "Sprigatito": { evoluiPara: "Floragato", nivelEvolui: 16 },
  "Floragato": { evoluiPara: "Meowscarada", nivelEvolui: 35 },
  "Meowscarada": { evoluiPara: null, nivelEvolui: Infinity },
  "Fuecoco": { evoluiPara: "Crocalor", nivelEvolui: 16 },
  "Crocalor": { evoluiPara: "Skeledirge", nivelEvolui: 35 },
  "Skeledirge": { evoluiPara: null, nivelEvolui: Infinity },
  "Quaxly": { evoluiPara: "Quaxwell", nivelEvolui: 16 },
  "Quaxwell": { evoluiPara: "Quaquaval", nivelEvolui: 35 },
  "Quaquaval": { evoluiPara: null, nivelEvolui: Infinity },
  "Pidgey": { evoluiPara: "Pidgeotto", nivelEvolui: 18 },
  "Pidgeotto": { evoluiPara: "Pidgeot", nivelEvolui: 36 },
  "Pidgeot": { evoluiPara: null, nivelEvolui: Infinity },
  "Rattata": { evoluiPara: "Raticate", nivelEvolui: 20 },
  "Raticate": { evoluiPara: null, nivelEvolui: Infinity },
  "Caterpie": { evoluiPara: "Metapod", nivelEvolui: 7 },
  "Metapod": { evoluiPara: "Butterfree", nivelEvolui: 10 },
  "Butterfree": { evoluiPara: null, nivelEvolui: Infinity },
  "Weedle": { evoluiPara: "Kakuna", nivelEvolui: 7 },
  "Kakuna": { evoluiPara: "Beedrill", nivelEvolui: 10 },
  "Beedrill": { evoluiPara: null, nivelEvolui: Infinity },
  "Pikachu": { evoluiPara: "Raichu", nivelEvolui: 30 },
  "Raichu": { evoluiPara: null, nivelEvolui: Infinity },
  "Jigglypuff": { evoluiPara: "Wigglytuff", nivelEvolui: 30 },
  "Wigglytuff": { evoluiPara: null, nivelEvolui: Infinity },
  "Meowth": { evoluiPara: "Persian", nivelEvolui: 28 },
  "Persian": { evoluiPara: null, nivelEvolui: Infinity },
  "Psyduck": { evoluiPara: "Golduck", nivelEvolui: 33 },
  "Golduck": { evoluiPara: null, nivelEvolui: Infinity },
  "Poliwag": { evoluiPara: "Poliwhirl", nivelEvolui: 25 },
  "Poliwhirl": { evoluiPara: "Poliwrath", nivelEvolui: 40 },
  "Poliwrath": { evoluiPara: null, nivelEvolui: Infinity },
  "Abra": { evoluiPara: "Kadabra", nivelEvolui: 16 },
  "Kadabra": { evoluiPara: "Alakazam", nivelEvolui: 36 },
  "Alakazam": { evoluiPara: null, nivelEvolui: Infinity },
  "Machop": { evoluiPara: "Machoke", nivelEvolui: 28 },
  "Machoke": { evoluiPara: "Machamp", nivelEvolui: 40 },
  "Machamp": { evoluiPara: null, nivelEvolui: Infinity },
  "Geodude": { evoluiPara: "Graveler", nivelEvolui: 25 },
  "Graveler": { evoluiPara: "Golem", nivelEvolui: 40 },
  "Golem": { evoluiPara: null, nivelEvolui: Infinity },
  "Nidoran♂": { evoluiPara: "Nidorino", nivelEvolui: 16 },
  "Nidorino": { evoluiPara: "Nidoking", nivelEvolui: 36 },
  "Nidoking": { evoluiPara: null, nivelEvolui: Infinity },
  "Nidoran♀": { evoluiPara: "Nidorina", nivelEvolui: 16 },
  "Nidorina": { evoluiPara: "Nidoqueen", nivelEvolui: 36 },
  "Nidoqueen": { evoluiPara: null, nivelEvolui: Infinity },
  "Oddish": { evoluiPara: "Gloom", nivelEvolui: 21 },
  "Gloom": { evoluiPara: "Vileplume", nivelEvolui: 36 },
  "Vileplume": { evoluiPara: null, nivelEvolui: Infinity },
  "Bellsprout": { evoluiPara: "Weepinbell", nivelEvolui: 21 },
  "Weepinbell": { evoluiPara: "Victreebel", nivelEvolui: 36 },
  "Victreebel": { evoluiPara: null, nivelEvolui: Infinity },
  "Ekans": { evoluiPara: "Arbok", nivelEvolui: 22 },
  "Arbok": { evoluiPara: null, nivelEvolui: Infinity },
  "Sandshrew": { evoluiPara: "Sandslash", nivelEvolui: 22 },
  "Sandslash": { evoluiPara: null, nivelEvolui: Infinity },
  "Zubat": { evoluiPara: "Golbat", nivelEvolui: 22 },
  "Golbat": { evoluiPara: "Crobat", nivelEvolui: 40 },
  "Crobat": { evoluiPara: null, nivelEvolui: Infinity },
  "Paras": { evoluiPara: "Parasect", nivelEvolui: 24 },
  "Parasect": { evoluiPara: null, nivelEvolui: Infinity },
  "Venonat": { evoluiPara: "Venomoth", nivelEvolui: 31 },
  "Venomoth": { evoluiPara: null, nivelEvolui: Infinity },
  "Diglett": { evoluiPara: "Dugtrio", nivelEvolui: 26 },
  "Dugtrio": { evoluiPara: null, nivelEvolui: Infinity },
  "Mankey": { evoluiPara: "Primeape", nivelEvolui: 28 },
  "Primeape": { evoluiPara: null, nivelEvolui: Infinity },
  "Magnemite": { evoluiPara: "Magneton", nivelEvolui: 30 },
  "Magneton": { evoluiPara: "Magnezone", nivelEvolui: 50 },
  "Magnezone": { evoluiPara: null, nivelEvolui: Infinity },
  "Voltorb": { evoluiPara: "Electrode", nivelEvolui: 30 },
  "Electrode": { evoluiPara: null, nivelEvolui: Infinity },
  "Seel": { evoluiPara: "Dewgong", nivelEvolui: 34 },
  "Dewgong": { evoluiPara: null, nivelEvolui: Infinity },
  "Grimer": { evoluiPara: "Muk", nivelEvolui: 38 },
  "Muk": { evoluiPara: null, nivelEvolui: Infinity },
  "Shellder": { evoluiPara: "Cloyster", nivelEvolui: 40 },
  "Cloyster": { evoluiPara: null, nivelEvolui: Infinity },
  "Drowzee": { evoluiPara: "Hypno", nivelEvolui: 26 },
  "Hypno": { evoluiPara: null, nivelEvolui: Infinity },
  "Krabby": { evoluiPara: "Kingler", nivelEvolui: 28 },
  "Kingler": { evoluiPara: null, nivelEvolui: Infinity },
  "Exeggcute": { evoluiPara: "Exeggutor", nivelEvolui: 40 },
  "Exeggutor": { evoluiPara: null, nivelEvolui: Infinity },
  "Ponyta": { evoluiPara: "Rapidash", nivelEvolui: 40 },
  "Rapidash": { evoluiPara: null, nivelEvolui: Infinity },
  "Slowpoke": { evoluiPara: "Slowbro", nivelEvolui: 37 },
  "Slowbro": { evoluiPara: null, nivelEvolui: Infinity },
  "Doduo": { evoluiPara: "Dodrio", nivelEvolui: 31 },
  "Dodrio": { evoluiPara: null, nivelEvolui: Infinity },
  "Gastly": { evoluiPara: "Haunter", nivelEvolui: 25 },
  "Haunter": { evoluiPara: "Gengar", nivelEvolui: 40 },
  "Gengar": { evoluiPara: null, nivelEvolui: Infinity },
  "Cubone": { evoluiPara: "Marowak", nivelEvolui: 28 },
  "Marowak": { evoluiPara: null, nivelEvolui: Infinity },
  "Growlithe": { evoluiPara: "Arcanine", nivelEvolui: 40 },
  "Arcanine": { evoluiPara: null, nivelEvolui: Infinity },
  "Onix": { evoluiPara: "Steelix", nivelEvolui: 40 },
  "Steelix": { evoluiPara: null, nivelEvolui: Infinity },
  "Hitmonlee": { evoluiPara: null, nivelEvolui: Infinity },
  "Hitmonchan": { evoluiPara: null, nivelEvolui: Infinity },
  "Lickitung": { evoluiPara: "Lickilicky", nivelEvolui: 40 },
  "Lickilicky": { evoluiPara: null, nivelEvolui: Infinity },
  "Koffing": { evoluiPara: "Weezing", nivelEvolui: 35 },
  "Weezing": { evoluiPara: null, nivelEvolui: Infinity },
  "Rhyhorn": { evoluiPara: "Rhydon", nivelEvolui: 42 },
  "Rhydon": { evoluiPara: "Rhyperior", nivelEvolui: 55 },
  "Rhyperior": { evoluiPara: null, nivelEvolui: Infinity },
  "Chansey": { evoluiPara: "Blissey", nivelEvolui: 40 },
  "Blissey": { evoluiPara: null, nivelEvolui: Infinity },
  "Tangela": { evoluiPara: "Tangrowth", nivelEvolui: 40 },
  "Tangrowth": { evoluiPara: null, nivelEvolui: Infinity },
  "Scyther": { evoluiPara: "Scizor", nivelEvolui: 40 },
  "Scizor": { evoluiPara: null, nivelEvolui: Infinity },
  "Electabuzz": { evoluiPara: "Electivire", nivelEvolui: 50 },
  "Electivire": { evoluiPara: null, nivelEvolui: Infinity },
  "Magmar": { evoluiPara: "Magmortar", nivelEvolui: 50 },
  "Magmortar": { evoluiPara: null, nivelEvolui: Infinity },
  "Pinsir": { evoluiPara: null, nivelEvolui: Infinity },
  "Tauros": { evoluiPara: null, nivelEvolui: Infinity },
  "Magikarp": { evoluiPara: "Gyarados", nivelEvolui: 20 },
  "Gyarados": { evoluiPara: null, nivelEvolui: Infinity },
  "Lapras": { evoluiPara: null, nivelEvolui: Infinity },
  "Jynx": { evoluiPara: null, nivelEvolui: Infinity },
  "Dratini": { evoluiPara: "Dragonair", nivelEvolui: 30 },
  "Dragonair": { evoluiPara: "Dragonite", nivelEvolui: 55 },
  "Dragonite": { evoluiPara: null, nivelEvolui: Infinity },
  "Snorlax": { evoluiPara: null, nivelEvolui: Infinity },
  "Mewtwo": { evoluiPara: null, nivelEvolui: Infinity }
};

const selvagens = {
  "1-9": [
    "Caterpie", "Weedle", "Pidgey", "Rattata", "Bulbasaur", "Charmander", "Squirtle",
    "Chikorita", "Cyndaquil", "Totodile", "Treecko", "Torchic", "Mudkip", "Turtwig",
    "Chimchar", "Piplup", "Snivy", "Tepig", "Oshawott", "Chespin", "Fennekin",
    "Froakie", "Rowlet", "Litten", "Popplio", "Grookey", "Scorbunny", "Sobble",
    "Sprigatito", "Fuecoco", "Quaxly"
  ],
  "10-19": [
    "Pikachu", "Jigglypuff", "Meowth", "Psyduck", "Poliwag", "Abra", "Machop",
    "Geodude", "Nidoran♂", "Nidoran♀", "Oddish", "Bellsprout", "Ekans", "Sandshrew",
    "Zubat", "Paras", "Venonat", "Diglett", "Mankey", "Ivysaur", "Charmeleon",
    "Wartortle", "Bayleef", "Quilava", "Croconaw", "Grovyle", "Combusken",
    "Marshtomp", "Grotle", "Monferno", "Prinplup", "Servine", "Pignite", "Dewott",
    "Quilladin", "Braixen", "Frogadier", "Dartrix", "Torracat", "Brionne",
    "Thwackey", "Raboot", "Drizzile", "Floragato", "Crocalor", "Quaxwell"
  ],
  "20-29": [
    "Pidgeotto", "Poliwhirl", "Kadabra", "Machoke", "Graveler", "Nidorino", "Nidorina",
    "Gloom", "Weepinbell", "Golbat", "Parasect", "Dugtrio", "Primeape", "Ponyta",
    "Slowpoke", "Doduo", "Gastly", "Cubone", "Magnemite"
  ],
  "30-39": [
    "Growlithe", "Onix", "Lickitung", "Koffing", "Rhyhorn", "Chansey", "Tangela",
    "Scyther", "Electabuzz", "Magmar", "Magikarp", "Dratini"
  ],
  "40-59": [
    "Venusaur", "Charizard", "Blastoise", "Meganium", "Typhlosion", "Feraligatr",
    "Sceptile", "Blaziken", "Swampert", "Torterra", "Infernape", "Empoleon",
    "Serperior", "Emboar", "Samurott", "Chesnaught", "Delphox", "Greninja",
    "Decidueye", "Incineroar", "Primarina", "Rillaboom", "Cinderace", "Inteleon",
    "Meowscarada", "Skeledirge", "Quaquaval", "Pidgeot", "Raticate", "Butterfree",
    "Beedrill", "Raichu", "Wigglytuff", "Persian", "Golduck", "Poliwrath",
    "Alakazam", "Machamp", "Golem", "Nidoking", "Nidoqueen", "Vileplume",
    "Victreebel", "Arbok", "Sandslash", "Crobat"
  ],
  "60-79": [
    "Haunter", "Gengar", "Kingler", "Hypno", "Dodrio", "Muk", "Cloyster", "Weezing",
    "Rhydon", "Magneton", "Exeggutor", "Rapidash", "Slowbro", "Hitmonlee",
    "Hitmonchan", "Marowak", "Lickilicky", "Blissey", "Tangrowth", "Scizor"
  ],
  "80-99": [
    "Dragonair", "Dragonite", "Snorlax", "Lapras", "Gyarados", "Arcanine", "Steelix",
    "Rhyperior", "Electivire", "Magmortar", "Pinsir", "Tauros", "Jynx"
  ],
  "100": ["Mewtwo"]
};

// DOM elements
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const endScreen = document.getElementById('end-screen');
const regionSelect = document.getElementById('region-select');
const starterOptions = document.getElementById('starter-options');
const confirmStarter = document.getElementById('confirm-starter');
const stageDisplay = document.getElementById('stage-display');
const wildPokemon = document.getElementById('wild-pokemon');
const teamList = document.getElementById('team-list');
const activePokemon = document.getElementById('active-pokemon');
const actionButtons = document.getElementById('action-buttons');
const battleBtn = document.getElementById('battle-btn');
const captureBtn = document.getElementById('capture-btn');
const runBtn = document.getElementById('run-btn');
const capturePrompt = document.getElementById('capture-prompt');
const addToTeamYes = document.getElementById('add-to-team-yes');
const addToTeamNo = document.getElementById('add-to-team-no');
const replacementPrompt = document.getElementById('replacement-prompt');
const replacePokemon = document.getElementById('replace-pokemon');
const replaceYes = document.getElementById('replace-yes');
const replaceNo = document.getElementById('replace-no');
const gameLog = document.getElementById('game-log');
const endMessage = document.getElementById('end-message');
const restartBtn = document.getElementById('restart-btn');
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

// Utility functions
function rand(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

function getListaSelvagens(estagio) {
  if (estagio <= 9) return selvagens["1-9"];
  if (estagio <= 19) return selvagens["10-19"];
  if (estagio <= 29) return selvagens["20-29"];
  if (estagio <= 39) return selvagens["30-39"];
  if (estagio <= 59) return selvagens["40-59"];
  if (estagio <= 79) return selvagens["60-79"];
  if (estagio <= 99) return selvagens["80-99"];
  return ["Mewtwo"];
}

function getPokemonSelvagem(estagio) {
  let pokemonsDisponiveis = getListaSelvagens(estagio).filter(p => !pokemonsEncontrados.includes(p));
  if (pokemonsDisponiveis.length === 0) {
    return null;
  }
  return rand(pokemonsDisponiveis);
}

function logMessage(message) {
  const p = document.createElement('p');
  p.textContent = message;
  gameLog.appendChild(p);
  gameLog.scrollTop = gameLog.scrollHeight;
}

function updateTeamList() {
  teamList.innerHTML = '<h3>Seu Time:</h3>';
  time.forEach(p => {
    const pElement = document.createElement('p');
    pElement.textContent = `${p.nome} (XP: ${p.xp})`;
    teamList.appendChild(pElement);
  });
}

function updateActivePokemon() {
  activePokemon.innerHTML = '';
  time.forEach((p, i) => {
    const option = document.createElement('option');
    option.value = i;
    option.textContent = `${p.nome} (XP: ${p.xp})`;
    activePokemon.appendChild(option);
  });
  pokemonAtivo = time[activePokemon.value] || time[0]; // Default to first if no selection
  drawPokemon(); // Ensure canvas updates when active Pokémon changes
}

function drawPokemon() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  function drawPokemonSprite(name, x, y, isPlayer) {
    const spriteName = spriteMap[name] || name.toLowerCase();
    const spriteUrl = `https://play.pokemonshowdown.com/sprites/ani/${spriteName}.gif`;
    const fallbackUrl = `https://play.pokemonshowdown.com/sprites/gen5ani/${spriteName}.gif`;

    if (imageCache[spriteName]) {
      ctx.drawImage(imageCache[spriteName], x, y, 128, 128);
      ctx.fillStyle = 'black';
      ctx.fillText(name, x, y + 140);
      console.log(`Sprite loaded from cache for ${name}`);
    } else {
      const img = new Image();
      img.src = spriteUrl;
      img.onload = () => {
        imageCache[spriteName] = img;
        ctx.drawImage(img, x, y, 128, 128);
        ctx.fillStyle = 'black';
        ctx.fillText(name, x, y + 140);
        console.log(`Sprite loaded successfully for ${name} from ${spriteUrl}`);
      };
      img.onerror = () => {
        console.warn(`Failed to load sprite for ${name} from ${spriteUrl}, trying fallback`);
        img.src = fallbackUrl;
        img.onload = () => {
          imageCache[spriteName] = img;
          ctx.drawImage(img, x, y, 128, 128);
          ctx.fillStyle = 'black';
          ctx.fillText(name, x, y + 140);
          console.log(`Fallback sprite loaded for ${name} from ${fallbackUrl}`);
        };
        img.onerror = () => {
          console.error(`Failed to load sprite for ${name} from both ${spriteUrl} and ${fallbackUrl}`);
          ctx.fillStyle = isPlayer ? 'blue' : 'red';
          ctx.fillRect(x, y + 30, 50, 50);
          ctx.fillStyle = 'black';
          ctx.fillText(name, x, y + 20);
        };
      };
    }
  }

  if (pokemonAtivo) {
    drawPokemonSprite(pokemonAtivo.nome, 50, 50, true);
  }
  if (currentEnemy) {
    drawPokemonSprite(currentEnemy, 250, 50, false);
  }
}

function ganharXP(pokemon, valor) {
  pokemon.xp += valor;
  logMessage(`⭐ ${pokemon.nome} ganhou ${valor} XP (total: ${pokemon.xp})`);
  let info = iniciais[pokemon.nome];
  while (info && pokemon.xp >= info.nivelEvolui && info.evoluiPara) {
    logMessage(`⚡✨ ${pokemon.nome} está evoluindo... ✨⚡`);
    logMessage(`🔥 ${pokemon.nome} evoluiu para ${info.evoluiPara}! 🔥`);
    pokemon.nome = info.evoluiPara;
    info = iniciais[pokemon.nome];
  }
  time.forEach(p => {
    let pInfo = iniciais[p.nome];
    while (pInfo && p.xp >= pInfo.nivelEvolui && pInfo.evoluiPara) {
      logMessage(`⚡✨ ${p.nome} está evoluindo... ✨⚡`);
      logMessage(`🔥 ${p.nome} evoluiu para ${pInfo.evoluiPara}! 🔥`);
      p.nome = pInfo.evoluiPara;
      pInfo = iniciais[p.nome];
    }
  });
  updateTeamList();
  updateActivePokemon();
}

// Game flow
function comecar() {
  startScreen.classList.remove('hidden');
  gameScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  regionSelect.addEventListener('change', () => {
    const regiao = regionSelect.value;
    let iniciaisRegiao = [];
    switch (regiao) {
      case "Kanto": iniciaisRegiao = ["Bulbasaur", "Charmander", "Squirtle"]; break;
      case "Johto": iniciaisRegiao = ["Chikorita", "Cyndaquil", "Totodile"]; break;
      case "Hoenn": iniciaisRegiao = ["Treecko", "Torchic", "Mudkip"]; break;
      case "Sinnoh": iniciaisRegiao = ["Turtwig", "Chimchar", "Piplup"]; break;
      case "Unova": iniciaisRegiao = ["Snivy", "Tepig", "Oshawott"]; break;
      case "Kalos": iniciaisRegiao = ["Chespin", "Fennekin", "Froakie"]; break;
      case "Alola": iniciaisRegiao = ["Rowlet", "Litten", "Popplio"]; break;
      case "Galar": iniciaisRegiao = ["Grookey", "Scorbunny", "Sobble"]; break;
      case "Paldea": iniciaisRegiao = ["Sprigatito", "Fuecoco", "Quaxly"]; break;
    }
    starterOptions.innerHTML = '<h3>Escolha seu Pokémon inicial:</h3>';
    iniciaisRegiao.forEach(p => {
      const btn = document.createElement('button');
      btn.textContent = p;
      btn.addEventListener('click', () => {
        time = [{ nome: p, xp: 0 }];
        pokemonAtivo = time[0];
        confirmStarter.classList.remove('hidden');
      });
      starterOptions.appendChild(btn);
    });
  });
  regionSelect.dispatchEvent(new Event('change')); // Trigger initial region
  confirmStarter.addEventListener('click', comecarJogo);
}

function comecarJogo() {
  startScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  logMessage(`🔥 Seu Pokémon inicial é ${pokemonAtivo.nome}!`);
  logMessage("=== O JOGO COMEÇOU! ===");
  logMessage("Você deve vencer até o estágio 100!");
  proximoEstagio();
}

function proximoEstagio() {
  if (estagio > 100) {
    gameScreen.classList.add('hidden');
    endScreen.classList.remove('hidden');
    endMessage.innerHTML = "🎉 PARABÉNS! VOCÊ VENCEU O JOGO! 🎉<br>Seu time final:";
    time.forEach(p => {
      const pElement = document.createElement('p');
      pElement.textContent = `- ${p.nome} (XP: ${p.xp})`;
      endMessage.appendChild(pElement);
    });
    return;
  }

  stageDisplay.textContent = `Estágio ${estagio}`;
  const pokemonsSelvagens = getListaSelvagens(estagio);
  logMessage(`--- Estágio ${estagio} ---`);
  logMessage("Pokémons selvagens que podem aparecer neste estágio:");
  pokemonsSelvagens.forEach(p => logMessage(`- ${p}`));

  currentEnemy = getPokemonSelvagem(estagio);
  if (!currentEnemy) {
    logMessage("Você encontrou todos os Pokémon deste estágio!");
    pokemonsEncontrados = [];
    estagio++;
    proximoEstagio();
    return;
  }

  pokemonsEncontrados.push(currentEnemy);
  logMessage(`Um ${currentEnemy} selvagem apareceu!`);
  wildPokemon.textContent = `Inimigo: ${currentEnemy}`;
  updateTeamList();
  updateActivePokemon();
  actionButtons.classList.remove('hidden');
  capturePrompt.classList.add('hidden');
  replacementPrompt.classList.add('hidden');
}

function batalhar() {
  let chance = 0.6;
  if (Math.random() < chance) {
    logMessage(`✅ Você derrotou ${currentEnemy}!`);
    ganharXP(pokemonAtivo, 5);
    pokemonsEncontrados = [];
    estagio++;
    proximoEstagio();
  } else {
    logMessage(`❌ ${pokemonAtivo.nome} foi derrotado!`);
    time = time.filter(p => p !== pokemonAtivo);
    if (time.length > 0) {
      logMessage("Escolha outro Pokémon para continuar a batalha:");
      updateActivePokemon();
      activePokemon.addEventListener('change', () => {
        pokemonAtivo = time[activePokemon.value];
        drawPokemon();
        batalhar();
      }, { once: true });
    } else {
      gameScreen.classList.add('hidden');
      endScreen.classList.remove('hidden');
      endMessage.textContent = "😢 Todos os seus pokémons foram derrotados. Fim de jogo.";
    }
  }
}

function correr() {
  logMessage("🏃 Você correu com sucesso!");
  pokemonsEncontrados = [];
  estagio++;
  proximoEstagio();
}

function capturar() {
  let chance = 0.4;
  if (Math.random() < chance) {
    logMessage(`🎊 Você capturou ${currentEnemy}!`);
    actionButtons.classList.add('hidden');
    capturePrompt.classList.remove('hidden');
    capturePrompt.querySelector('p').textContent = `Deseja adicionar ${currentEnemy} ao time?`;
    if (time.length >= 6) {
      capturePrompt.classList.add('hidden');
      replacementPrompt.classList.remove('hidden');
      replacePokemon.innerHTML = '';
      time.forEach((p, i) => {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = p.nome;
        replacePokemon.appendChild(option);
      });
    }
  } else {
    logMessage(`${currentEnemy} escapou!`);
    pokemonsEncontrados = [];
    estagio++;
    proximoEstagio();
  }
}

// Event listeners
battleBtn.addEventListener('click', batalhar);
captureBtn.addEventListener('click', capturar);
runBtn.addEventListener('click', correr);
activePokemon.addEventListener('click', () => {
  pokemonAtivo = time[activePokemon.value];
  drawPokemon();
});
addToTeamYes.addEventListener('click', () => {
  if (time.length < 6) {
    time.push({ nome: currentEnemy, xp: 0 });
    logMessage(`${currentEnemy} foi adicionado ao time!`);
    updateTeamList();
    updateActivePokemon();
  }
  ganharXP(pokemonAtivo, 2);
  capturePrompt.classList.add('hidden');
  pokemonsEncontrados = [];
  estagio++;
  proximoEstagio();
});
addToTeamNo.addEventListener('click', () => {
  logMessage(`${currentEnemy} foi descartado.`);
  ganharXP(pokemonAtivo, 2);
  capturePrompt.classList.add('hidden');
  pokemonsEncontrados = [];
  estagio++;
  proximoEstagio();
});
replaceYes.addEventListener('click', () => {
  const index = parseInt(replacePokemon.value);
  const oldPokemon = time[index].nome;
  time[index] = { nome: currentEnemy, xp: 0 };
  logMessage(`${oldPokemon} foi substituído por ${currentEnemy}!`);
  if (parseInt(activePokemon.value) === index) {
    pokemonAtivo = time[index]; // Update active Pokémon if replaced
  }
  ganharXP(pokemonAtivo, 2);
  replacementPrompt.classList.add('hidden');
  updateTeamList();
  updateActivePokemon();
  pokemonsEncontrados = [];
  estagio++;
  proximoEstagio();
});
replaceNo.addEventListener('click', () => {
  logMessage(`${currentEnemy} foi descartado.`);
  ganharXP(pokemonAtivo, 2);
  replacementPrompt.classList.add('hidden');
  pokemonsEncontrados = [];
  estagio++;
  proximoEstagio();
});
restartBtn.addEventListener('click', () => {
  estagio = 1;
  time = [];
  pokemonAtivo = null;
  pokemonsEncontrados = [];
  currentEnemy = null;
  gameLog.innerHTML = '';
  imageCache = {}; // Clear image cache on restart
  endScreen.classList.add('hidden');
  comecar();
});

// Start game
comecar();