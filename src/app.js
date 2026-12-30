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

async function micsoreaza(fisier) {
  const imagine = await createImageBitmap(fisier);
  const scara = Math.min(1, 600 / Math.max(imagine.width, imagine.height));
  const canvas = document.createElement("canvas");
  canvas.width = imagine.width * scara;
  canvas.height = imagine.height * scara;
  canvas.getContext("2d").drawImage(imagine, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.6);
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
       if (problema.poza) {
        const img = document.createElement("img");
        img.src = problema.poza;
        img.alt = problema.descriere;
        card.appendChild(img);
      }
    }

    const camp = document.createElement("input");
    camp.placeholder = "Ce e stricat?";
    const poza = document.createElement("input");
    poza.type = "file";
    poza.accept = "image/*";

    const salveaza = document.createElement("button");
    salveaza.textContent = "Notează";
    salveaza.addEventListener("click", async () => {
      const azi = new Date().toLocaleDateString("ro-RO");
      const imagine = poza.files[0] ? await micsoreaza(poza.files[0]) : null;
      camere = adaugaProblema(camere, camera.id, camp.value, azi, imagine);
      afiseaza();
    });

    const formular = document.createElement("div");
    formular.hidden = true;
    formular.append(camp, poza, salveaza);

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