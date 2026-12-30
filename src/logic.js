function adaugaCamera(camere, nume) {
  const curat = nume.trim();
  if (curat === "") {
    return camere;
  }
  return [...camere, { id: Date.now(), nume: curat }];
}

function stergeCamera(camere, id) {
  return camere.filter((camera) => camera.id !== id);
}

if (typeof module !== "undefined") {
  module.exports = { adaugaCamera, stergeCamera };
}