let prompt = require ('prompt-sync')();

let phrase = prompt("Entrez votre phrase terminé par un point: ") , words = 0 , voyelles = 0;


for ( let i = 0 ; i < phrase.length; i++){
    if (phrase[i] == " "){
        words++; 
    }else if (phrase[i] == "a" || phrase[i] == "e" || phrase[i] == "i" || phrase[i] == "o" || phrase[i] == "u" || phrase[i] == "y" ){
        voyelles++;
    }
}

words++;

console.log("La longueur de le phrase est de: " +  phrase.length);
console.log("La nombre de mots  est de: " + words);
console.log("La nombre de voyelles est de: " + voyelles);