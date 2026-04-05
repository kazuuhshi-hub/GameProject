localStorage.setItem("musicPlaying", true);

let game = JSON.parse(localStorage.getItem("game")) || {
    hunger: 100,
    level: 1,
    fruits: 0,
    plantedAt: null
};

let music = document.getElementById("Music");

if (localStorage.getItem("musicPlaying") === "true"){
  music.play();
}

function SaveGame(){
    localStorage.setItem("game", JSON.stringify(game));
}

function UpdateUI() {
  if (document.getElementById("Hunger"))
    document.getElementById("Hunger").innerText = game.hunger;

  if (document.getElementById("Level"))
    document.getElementById("Level").innerText = game.level;

  if (document.getElementById("Fruits"))
    document.getElementById("Fruits").innerText = game.fruits;

  if (document.getElementById("AcePet")) {
  let petImg = document.getElementById("AcePet");

  if (game.hunger <= 15) {
    petImg.src = "BabyAceCry.png";
  } else if(game.level >= 20) {
    petImg.src = "AdultAce.png";
  } else{
    petImg.src = "BabyAce.png";
  }
}
  
   if (document.getElementById("FarmImg")) {
    let FarImg = document.getElementById("FarmImg");
    let status = document.getElementById("farmstatus");


    if (!game.plantedAt) {
        FarImg.style.display = "none";
        status.innerText = "";
    } else {
      FarImg.style.display = "block";


      let diff = (Date.now() - game.plantedAt) / 1000;
      let growTime = 10;

      if (diff >= growTime) {
        FarImg.src = "APPLE.png";
        status.innerText = "Ready to harvest!";
      } else {
        FarImg.src = "seeds.png";

        let remaining = Math.ceil(growTime - diff);
        let m = Math.floor(remaining / 60);
        let s = remaining % 60;

         status.innerText = `Growing...`;
      }
    }
  }
}

function plant(){
    if(game.plantedAt) return alert("Already Planted!");
    game.plantedAt = Date.now();

    let PlantSound = document.getElementById("plantsound");
    PlantSound.currentTime = 0;
    PlantSound.play().catch(() => {});
    SaveGame();
    UpdateUI();
}

function harvest(){
    if (!game.plantedAt) return alert("Nothing Planted");

    let diff = (Date.now() - game.plantedAt) / 1000;

    if(diff < 10) return alert("Not Ready Yet!");

    game.fruits += 3;
    game.plantedAt = null;

    SaveGame();
    UpdateUI();
}

function feedpet(){
    if (game.fruits <= 0) return alert("No Fruits!");

    game.fruits--;
    game.hunger += 10;
    
    if (game.hunger > 100) game.hunger = 100;

    if(game.hunger === 100) {
        game.level++;
        game.hunger = 80;
    }
    let sound = document.getElementById("feedsound");
    sound.currentTime = 0;
    sound.play().catch(() => {});

    SaveGame();
    UpdateUI();
}

setInterval(() => {
    game.hunger--;
    if (game.hunger < 0) game.hunger = 0;
    SaveGame();
    UpdateUI();
}, 5000);

UpdateUI();