const myImage = document.querySelector("img");

myImage.onclick = () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/cat-spinning.gif") {
    myImage.setAttribute("src", "imagens/gato-dormindo.jpg");
  } else {
    myImage.setAttribute("src", "imagens/200.gif");
  }
};

let myButton = document.querySelector("button")
let myHeading = document.querySelector("h1")

function setUserName() {
  const myName = prompt("Por favor digite o seu nome.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Mozilla é legal, ${myName}`;
  }
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Gatos são legais, ${storedName}`;
}

myButton.onclick = () => {
  setUserName();
};