function adaugaCamera(camere, nume) {
  const curat = nume.trim();
  if (curat === "") {
    return camere;
  }
  return [...camere, { id: Date.now(), nume: curat, probleme: [] }];
}

function stergeCamera(camere, id) {
  return camere.filter((camera) => camera.id !== id);
}

function adaugaProblema(camere, idCamera, descriere, data, poza) {
  const curat = descriere.trim();
  if (curat === "") {
    return camere;
  }
  const problema = { id: Date.now(), descriere: curat, data: data, poza: poza };
  return camere.map((camera) =>
    camera.id === idCamera
      ? { ...camera, probleme: [...camera.probleme, problema] }
      : camera
  );
}

function stergeProblema(camere, idCamera, idProblema) {
  return camere.map((camera) =>
    camera.id === idCamera
      ? { ...camera, probleme: camera.probleme.filter((p) => p.id !== idProblema) }
      : camera
  );
}

if (typeof module !== "undefined") {
  module.exports = { adaugaCamera, stergeCamera, adaugaProblema, stergeProblema };
}