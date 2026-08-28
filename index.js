JavaScript
// RESPONSABILIDADE: Molde (Modelo) de Dados puros.
export default class Voo {
    constructor(codigo, destino) {
        this.codigo = codigo.toUpperCase();
        this.destino = destino.toUpperCase();
    }
}
// RESPONSABILIDADE: Molde (Modelo) de Dados puros.
export default class Voo {
    constructor(codigo, destino) {
        this.codigo = codigo.toUpperCase();
        this.destino = destino.toUpperCase();
        // Registra o horário exato do cadastro
        this.horario = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }
}
// RESPONSABILIDADE: Manipulação de DOM e Interface Gráfica (View).
export function renderizarTela(frota) {
    let tela = document.getElementById("telaPainel");
    
    // Se não houver voos cadastrados
    if (!frota || frota.length === 0) {
        tela.innerHTML = `<p class="sem-voos">Nenhum voo cadastrado no histórico do painel.</p>`;
        return;
    }

    // Constrói o cabeçalho e o corpo da tabela
    let htmlTabela = `
        <table class="tabela-voos">
            <thead>
                <tr>
                    <th>✈️ CÓDIGO DO VOO</th>
                    <th>📍 DESTINO</th>
                    <th>🕒 HORÁRIO</th>
                    <th>🟢 STATUS</th>
                </tr>
            </thead>
            <tbody>
    `;

    // Preenche as linhas da tabela com o histórico de voos
    frota.forEach(voo => {
        htmlTabela += `
            <tr>
                <td class="codigo-voo">${voo.codigo}</td>
                <td>${voo.destino}</td>
                <td>${voo.horario || '--:--'}</td>
                <td><span class="status-badge">CONFIRMADO</span></td>
            </tr>
        `;
    });

    htmlTabela += `
            </tbody>
        </table>
    `;

    tela.innerHTML = htmlTabela;
}