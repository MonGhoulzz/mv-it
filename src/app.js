let camere = [];

const input = document.getElementById("nume-camera");
const buton = document.getElementById("adauga");
const lista = document.getElementById("camere");

function creeazaRand(text, laStergere) {
  const rand = document.createElement("p");
  rand.textContent = text + " ";
  const sterge = document.createElement("button");
  sterge.textContent = "Șterge";
  sterge.addEventListener("click", laStergere);
  rand.appendChild(sterge);
  return rand;
}

function afiseaza() {
  lista.innerHTML = "";
  for (const camera of camere) {
    const card = document.createElement("section");

    const titlu = creeazaRand(camera.nume, () => {
      camere = stergeCamera(camere, camera.id);
      afiseaza();
    });
    titlu.className = "titlu";
    card.appendChild(titlu);

    for (const problema of camera.probleme) {
      const text = problema.descriere + " (" + problema.data + ")";
      card.appendChild(creeazaRand(text, () => {
        camere = stergeProblema(camere, camera.id, problema.id);
        afiseaza();
      }));
    }

    const camp = document.createElement("input");
    camp.placeholder = "Ce e stricat?";
    const adauga = document.createElement("button");
    adauga.textContent = "Notează";
    adauga.addEventListener("click", () => {
      const azi = new Date().toLocaleDateString("ro-RO");
      camere = adaugaProblema(camere, camera.id, camp.value, azi);
      afiseaza();
    });
    card.append(camp, adauga);
    lista.appendChild(card);
  }
}

buton.addEventListener("click", () => {
  camere = adaugaCamera(camere, input.value);
  input.value = "";
  afiseaza();
});