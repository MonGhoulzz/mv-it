const CHEIE = "mv-it-camere";

function incarca() {
  try {
    return JSON.parse(localStorage.getItem(CHEIE)) || [];
  } catch {
    return [];
  }
}

function salveazaDate() {
  try {
    localStorage.setItem(CHEIE, JSON.stringify(camere));
  } catch {
    alert("Nu am putut salva. Memoria poate fi plină.");
  }
}

let camere = incarca();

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
  salveazaDate();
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
    const salveaza = document.createElement("button");
    salveaza.textContent = "Notează";
    salveaza.addEventListener("click", () => {
      const azi = new Date().toLocaleDateString("ro-RO");
      camere = adaugaProblema(camere, camera.id, camp.value, azi);
      afiseaza();
    });

    const formular = document.createElement("div");
    formular.hidden = true;
    formular.append(camp, salveaza);

    const deschide = document.createElement("button");
    deschide.textContent = "+ Adaugă problema";
    deschide.addEventListener("click", () => {
      formular.hidden = false;
      deschide.hidden = true;
      camp.focus();
    });

    card.append(deschide, formular);
    lista.appendChild(card);
  }
}

buton.addEventListener("click", () => {
  camere = adaugaCamera(camere, input.value);
  input.value = "";
  afiseaza();
});
afiseaza();