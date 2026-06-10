//0 = nasiona; 1 = konewka; 2 = nawóz; 3 = łopata

var wybraneNarzedzie = 0;
var tablicaPol = new Map();
const KolorPodlania = "aqua";
const SymbolRosliny = "r";
const KolorNawozu = "brown";
const SymbolPola = "P";


function WybierzNarzędzie(numerNarzedzia){
    wybraneNarzedzie = numerNarzedzia
    console.log("Aktualne narzędzie = " + wybraneNarzedzie);
}

window.onload = function () {
    let listaPol = document.querySelectorAll("#pole1 td");
    console.log(listaPol);
    for (let index = 0; index < listaPol.length; index++) {
        let pole = listaPol[index];
        pole.onclick = function () { WybranoPole(pole);}
        let nowePole = new Pole();
        tablicaPol.set(pole, nowePole);
    }
    console.log(tablicaPol);
}

function WybranoPole(pole){
    console.log(pole);
    //0 = nasiona; 1 = konewka; 2 = nawóz; 3 = łopata
    switch (wybraneNarzedzie) {
        case 0:
            Zasadz(pole);
            break;
        case 1:
            Podlej(pole);
            break;
        case 2:
            Nawiez(pole);
            break;
        case 3: 
            Kop(pole);
            break;
        default:
            console.log("Nie ma takiego narzędzia");
            break;
    }
}
function Podlej(pole){
    pole.style.backgroundColor = KolorPodlania;
}
function Zasadz(pole){
    pole.textContent = SymbolRosliny;
}
function Nawiez(pole){
    //nie ma rośliny = nie można nawieźć
    let klasaPola = tablicaPol.get(pole);
    console.log(klasaPola.nawozone);
    var nawazone = klasaPola.nawozone;
    if(nawazone == 0){
        pole.style.color = KolorNawozu;
        klasaPola.nawozone+=1;
        tablicaPol.set(pole, klasaPola);
        PrzyspieszWzrost(pole);
        }
        else{
            alert("To pole było nawozone!");
        }
}
function Kop(pole){
    pole.textContent = SymbolPola;

}

class Pole {
    constructor() {
        //0 - brak; 1 - pomidor; 2 - coś innego
        this.roslina = 0;
        this.podlane = 0;
        this.nawozone = 0;
    }
}
