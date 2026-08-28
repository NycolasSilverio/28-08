// RESPONSABILIDADE: Comunicação com o Banco de Dados (LocalStorage).
export function salvarVooNoDisco(voo) {
    let frota = listarFrota();
    frota.push(voo);
    localStorage.setItem("frota", JSON.stringify(frota));
    console.log("✈️ Voo salvo com sucesso no radar local.");
}

export function listarFrota() {
    return JSON.parse(localStorage.getItem("frota")) || [];
}