function solve() {

 let input = document.getElementById("input").value;

 let output = document.getElementById("output");

 output.innerHTML = "";

 let sentences = input.split(".").filter(sentence => sentence.trim().length >0);

 for(let i = 0; i < sentences.length; i+=3){

 let paragraphSentence = sentences.slice(i, i+3);

 let paragraph =  `<p> {paragraphSentence} </p>`;

 output.innerHTML += paragraph

 }

}
