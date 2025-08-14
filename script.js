var showBtn = document.getElementById("showBtn");
var contentDiv = document.getElementById("contentDiv");
var backBtn = document.getElementById("backBtn");
var changeBtn = document.getElementById("changeBtn");
var pokeImage = document.getElementById("pokeImage");
var pokeDescription = document.getElementById("pokeDescription");
var pokeName = document.getElementById("pokeName");

var pokemons = [
  {
    name: "Absol",
    img: "https://unite.pokemon.com/images/pokemon/absol/stat/stat-absol.png",
    desc: "Absol is a Pokémon that can close the distance in an instant and deal massive amounts of damage."
  },
  {
    name: "Umbreon",
    img: "https://unite.pokemon.com/images/pokemon/umbreon/stat/stat-umbreon.png",
    desc: "Bask in the moonlight as you eclipse the competition with the Melee Defender Umbreon in Pokémon UNITE."
  },
  {
    name: "Pikachu",
    img: "https://unite.pokemon.com/images/pokemon/pikachu/stat/stat-pikachu.png",
    desc: "Pikachu is a Pokémon that excels at attacking opponents from far away with electricity. Sometimes the attacks even leave opposing Pokémon paralyzed!"
  },
  {
    name: "Cinderace",
    img: "https://unite.pokemon.com/images/pokemon/cinderace/stat/stat-cinderace.png",
    desc: "Cinderace doesn’t just have high attack power—it’s also got the speed to drive opponents crazy."
  },
  {
    name: "Zeraora",
    img: "https://unite.pokemon.com/images/pokemon/zeraora/stat/stat-zeraora.png",
    desc: "Zeraora can close the distance between itself and its opponents as fast as lightning, dealing massive amounts of damage all at once."
  },
  {
    name: "Snorlax",
    img: "https://unite.pokemon.com/images/pokemon/snorlax/stat/stat-snorlax.png",
    desc: "Snorlax can take a lot of hits. It’s a dependable Pokémon that can protect its allies from harm."
  }
];

var currentIndex = 0;

showBtn.onclick = function() {
  contentDiv.style.display = "block";
  showBtn.style.display = "none";
};

backBtn.onclick = function() {
  contentDiv.style.display = "none";
  showBtn.style.display = "inline-block";
};

changeBtn.onclick = function() {
  currentIndex = currentIndex + 1;
  if (currentIndex >= pokemons.length) {
    currentIndex = 0;
  }

  var currentPokemon = pokemons[currentIndex];
  pokeImage.src = currentPokemon.img;
  pokeDescription.textContent = currentPokemon.desc;
  pokeName.textContent = currentPokemon.name;
};
