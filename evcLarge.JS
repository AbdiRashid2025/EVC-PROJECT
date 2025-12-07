const shortcut = "*770#";
const pin = 1212;
let haraaga = 300;

function askPin(message) {
  return Number(prompt(message));
}

function checkPin() {
  let userPin = askPin("Enter your Pin:");
  if (userPin === pin) return true;
  console.log("Nambarka Sirta ah waa khalad");
  return false;
}

let lastActions = [
  "$50 waxa ka heshay 252612786733",
  "$100 waxa ka heshay 252612673378",
  "$0.75 waxa ka heshay 252612554433",
];

function printLastActions() {
  for (let i = 0; i < lastActions.length; i++) {
    console.log(`${lastActions[i]} Tariikhda: 15/10/25 10:30:04`);
  }
}

// ----------------- PROGRAMKA WAA KAN --------------------

let loginShortcut = prompt("");

if (loginShortcut === shortcut) {
  if (checkPin()) {
    let doorasho = prompt(
      "EVC-PLUS \n 1. Itus Haraaga \n 2. Kaarka Hadalka \n 3. Warbixin kooban \n 4. Maareynta \n 5. Ka bax"
    );

    // ---------------- 1. HARAAGA ----------------
    if (doorasho === "1") {
      if (checkPin()) {
        console.log("Haraagaga waa $", haraaga, "dollar");
      }

      // ---------------- 2. KAARKA HADALKA ----------------
    } else if (doorasho === "2") {
      let card = prompt(
        "Kaarka ku Hadalka \n1. KU Shubo ku hadal\n2. ku shubo Internet"
      );

      if (card === "1") {
        let nooca = prompt("1. gudaha \n2. dibada");
        let lacag = Number(prompt("Fadlan gali lacagta"));

        if (checkPin()) {
          if (lacag <= haraaga) {
            console.log(
              `Waxaad ku shubatay $${lacag}, haraaga waa $${haraaga - lacag}`
            );
          } else {
            console.log("Haraaga kuguma filna");
          }
        }
      } else if (card === "2") {
        let lacag = Number(prompt("Fadlan gali lacagta"));
        if (checkPin()) {
          if (lacag <= haraaga) {
            console.log(
              `Waxaad ku shubatay $${lacag}, haraaga waa $${haraaga - lacag}`
            );
          } else console.log("Haraaga kuguma filna");
        }
      } else {
        console.log("fadlan doro number sax ah");
      }

      // ---------------- 3. WARBIXIN KOOBAN ----------------
    } else if (doorasho === "3") {
      let warbixin = prompt(
        "Warbixin kooban \n1. last Action \n2. wareejintii u dambeysay \n3. last 3 actions"
      );

      if (warbixin === "1") {
        console.log(lastActions[0]);
      } else if (warbixin === "2") {
        let n = prompt("1. U dirtay\n2. Ka heshay");
        if (n === "1") console.log(lastActions[0]);
        else if (n === "2") console.log(lastActions[1]);
      } else if (warbixin === "3") {
        printLastActions();
      } else {
        console.log("fadlan doro number sax ah");
      }

      // ---------------- 4. MAAREYNTA ----------------
    } else if (doorasho === "4") {
      let maareynta = prompt(
        "Maareynta \n1. Bedel PIN \n2. Bedel luuqada \n3. Lacag xirasho"
      );

      if (maareynta === "1") {
        let newPin = askPin("Gali PIN cusub");
        let checkNew = askPin("Hubi PIN-ka");
        if (newPin === checkNew) console.log("Waad badashay PIN-ka!");
        else console.log("PIN-koodu isma lahan");
      } else if (maareynta === "2") {
        let lang = prompt("Dooro luuqada \n1. Somali \n2. English");
        if (lang === "1" || lang === "2") console.log("Luuqada waa la bedelay");
      } else if (maareynta === "3") {
        let wrong = Number(prompt("Number-ka khaldan"));
        let correct = Number(prompt("Number-kii saxda ahaa"));
        let confirm = prompt("Hubtaa? \n1. Haa \n2. Maya");
        if (confirm === "1") {
          if (wrong !== correct) console.log("Dhaqdhaqaaqa waa la xiray");
          else console.log("Dhaqdhaqaaqan ma ahan mid jiro!");
        } else {
          console.log("Mahadsanid!");
        }
      } else {
        console.log("fadlan doro number sax ah");
      }
    } else if (doorasho === "5") {
      console.log("Mahadsanid!");
    } else {
      console.log("fadlan doro number sax ah");
    }
  }
  console.log("Waxa Programkan qoray ABDI-RASHID");
} else {
  console.log("Invalid message format");
}
