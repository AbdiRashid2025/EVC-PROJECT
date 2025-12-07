const shortcut = "*770#";
let loginShortcut = prompt("");
const pin = 1212;

let haraaga = 300;

if (loginShortcut === shortcut) {
  let loginPin = Number(prompt("Enter your pin: "));
  if (loginPin === pin) {
    let doorasho = prompt(
      "EVC-PLUS \n 1. Itus Haraaga \n 2. Kaarka Hadalka \n 3. Warbixin kooban \n 4. Maareynta"
    );
    if (doorasho === "1") {
      let checkPin = Number(prompt("Enter your Pin "));
      if (checkPin === pin) {
        console.log("Haraagaga waa $", haraaga, "dollar");
      } else {
        console.log("Nambarka Sirta ah waa khalad");
      }
    } else if (doorasho === "2") {
      let cardHadalka = prompt(
        "Kaarka ku Hadalka \n1. KU Shubo ku hadal\n 2. ku shubo Internet "
      );
      if (cardHadalka === "1") {
        let kuHdal = prompt("1. ku hadal gudaha ah \n 2. ku hadal dibada: ");
        if (kuHdal === "1") {
          let lcgtaKuHadalka = Number(prompt("Fadlan  gali lacagta"));
          let checkPin = Number(prompt("Enter your pin:"));
          if (checkPin === pin) {
            if (lcgtaKuHadalka <= haraaga) {
              console.log(
                `waxad ku shubatey $ ${lcgtaKuHadalka}dollar, haraagaaga waa $${
                  haraaga - lcgtaKuHadalka
                } dollar`
              );
            } else {
              console.log("Haraaga xisaabtaadu kuguma filna");
            }
          } else {
            console.log("Nambarka Sirta ah waa khalad");
          }
        } else if (kuHdal === "2") {
          let lcgtaKuHadalka = Number(prompt("Fadlan  gali lacagta"));
          let checkPin = Number(prompt("Enter your pin:"));
          if (checkPin === pin) {
            if (lcgtaKuHadalka <= haraaga) {
              console.log(
                `waxad ku shubatey $ ${lcgtaKuHadalka}dollar, haraagaaga waa $${
                  haraaga - lcgtaKuHadalka
                } dollar`
              );
            } else {
              console.log("Haraaga xisaabtaadu kuguma filna");
            }
          } else {
            console.log("Nambarka Sirta ah waa khalad");
          }
        } else {
          console.log("fadlan doro number sax ah");
        }
      } else if (cardHadalka === "2") {
        let lcgtaInternet = Number(prompt("Fadlan  gali lacagta"));
        let checkPin = Number(prompt("Enter your pin:"));
        if (checkPin === pin) {
          if (lcgtaInternet <= haraaga) {
            console.log(
              `waxad ku shubatey  $${lcgtaInternet}dollar, haraagaaga waa $${
                haraaga - lcgtaInternet
              } dollar`
            );
          } else {
            console.log("Haraaga xisaabtaadu kuguma filna");
          }
        } else {
          console.log("Nambarka Sirta ah waa khalad");
        }
      } else {
        console.log("fadlan doro number sax ah");
      }
    } else if (doorasho === "3") {
      let warbixiKoban = prompt(
        "warbixin kooban \n 1. last Action \n 2. wareejintii u dambeyse \n 3.last 3 action"
      );
      if (warbixiKoban === "1") {
        console.log(
          "$0.5 Ayaad u wareejisay 252612786733, Tariikhda: 15/10/25 11:03:04 "
        );
      } else if (warbixiKoban === "2") {
        let statementiga = prompt("statementiga \n 1. U dirtay\n 2.Kaheshay");
        if (statementiga === "1") {
          let lambarka = prompt("fadlan Geli mobile ka ");
          console.log(
            "$0.5 Ayaad u wareejisay 252612786733, Tariikhda: 15/10/25 12:13:04 "
          );
        } else if (statementiga === "2") {
          let lambarka = prompt("fadlan Geli mobile ka ");
          console.log(
            "$0.5 waxa ka heshay 252616778899, Tariikhda: 15/10/25 10:30:04 "
          );
        } else {
          console.log("fadlan doro number sax ah");
        }
      } else if (warbixiKoban === "3") {
        let lambarka = prompt("fadlan Geli mobile ka ");
        console.log(
          "$50 waxa ka heshay 252616778899, Tariikhda: 15/10/25 10:30:04 "
        );
        console.log(
          "$100 waxa ka heshay 252613997788, Tariikhda: 15/10/25 10:30:04 "
        );
        console.log(
          "$0.75 waxa ka heshay 252612554433, Tariikhda: 15/10/25 10:30:04 "
        );
      } else {
        console.log("fadlan doro number sax ah");
      }
    } else if (doorasho === "4") {
      let maareynta = prompt(
        "Maareynta \n 1.Bedel lambarka sirta ah \n 2. Bedel luuqada \n 3.lacag xirasho"
      );
      if (maareynta === "1") {
        let newPin = Number(prompt("fadlan Gali pin kaaga cusub"));
        let checkNewPin = Number(prompt("Hubi PIN-Kaaga cusub"));
        if (newPin === checkNewPin) {
          console.log("Waad ku guulaysatay inaad badasho PIN-Kaaga.");
        } else {
          console.log("Invalid input format (data type)");
        }
      } else if (maareynta === "2") {
        let badalLuuqada = prompt(
          "fadlan dooro luuqada \n 1. Somali \n 2. English"
        );
        if (badalLuuqada === "1") {
          console.log("Waad ku Guulaysatay inaad badasho luuqada.");
        } else if (badalLuuqada === "2") {
          console.log("Waad ku Guulaysatay inaad badasho luuqada.");
        } else {
          console.log("fadlan doro number sax ah");
        }
      } else if (maareynta === "3") {
        let lcgXirasho = Number(
          prompt("Fadlan soo Gali number-ka Khaladka ah")
        );
        let XirashoNumber = Number(prompt("Fadlan Gali number-kii loo rabay"));
        let lcgtaQaldoontey = Number(prompt("Fadlan Gali Macluumaad"));
        let check = prompt(
          "Ma hubtaa in aad xirto lacagta? \n 1. Haa \n 2. Maya"
        );
        if (check === "1") {
          if (lcgXirasho == XirashoNumber) {
            console.log("Dhaqdhaqaaqan waa lagu kuuleyste");
          } else {
            console.log("Dhaqdhaqaaqan ma ahan mid jiro");
          }
        } else if (check === "2") {
          console.log("Mahadsanid!");
        } else {
          console.log("Dhaqdhaqaaqan ma ahan mid jiro");
        }
      } else {
        console.log("fadlan doro number sax ah");
      }
    } else {
      console.log("fadlan doro number sax ah");
    }
  } else {
    console.log("Nambarka Sirta ah waa khalad");
  }
  console.log("Waxa Program kan qoray ABDI RASHID");
} else {
  console.log("Sorry,the operation failed due to the invalid message format");
}
