var inputText   = document.querySelector("#inputText");
var outputText  = document.querySelector("#outputText");
var translateBtn = document.querySelector("#translateBtn");

async function translateText() {
    var text = inputText.value; 
    var encoded = encodeURIComponent(text);
    var url = "https://translate.googleapis.com/translate_a/single"+"?client=gtx&sl=en&tl=hi&dt=t&q="+encoded;

    var response = await fetch(url);
    var data = await response.json();
// console.log("data =", data);
    var mainPart  = data[0];
    var firstLine = mainPart[0];
    var translated = firstLine[0];

    outputText.value = translated; 
}

translateBtn.addEventListener("click", function () {
    translateText();
});
