let camere = [];

const input = document.getElementById("nume-camera");
const buton = document.getElementById("adauga");
const lista = document.getElementById("camere");

function afiseaza() {
  lista.innerHTML = "";
  for (const camera of camere) {
    const rand = document.createElement("p");
    rand.textContent = camera.nume + " ";

    const sterge = document.createElement("button");
    sterge.textContent = "Șterge";
    sterge.addEventListener("click", () => {
      camere = stergeCamera(camere, camera.id);
      afiseaza();
    });

    rand.appendChild(sterge);
    lista.appendChild(rand);
  }
}

buton.addEventListener("click", () => {
  camere = adaugaCamera(camere, input.value);
  input.value = "";
  afiseaza();
});