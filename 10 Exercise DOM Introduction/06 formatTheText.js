function solve(){

    let input = document.getElementById("input").value;

    let output = document.getElementById("output");

    let sentences = input.split(".").filter(sentence=>sentence.trim().length>0);

    output.innerHTML="";

    for(let i =0; i< sentences.length; i+=3){

     let paragraphText = sentences.slice(i, i+3);

     let paragraph = `<p>${paragraphText.join(". ")}.</p>`;

     output.innerHTML += paragraph;

    }
}
