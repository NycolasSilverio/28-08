/* =========================================================
RELATÓRIO DE AUDITORIA DE CLEAN CODE E SOLID
Auditores: [Seu Nome Aqui] e [Nome do Parceiro Aqui]

1. O que significa a sigla SRP (Single Responsibility Principle) e por que aplicamos ela hoje?
R: O Princípio da Responsabilidade Única diz que cada arquivo ou classe deve ter apenas uma única responsabilidade no sistema. Aplicamos isso hoje para acabar com a "God Class", separando dados, banco e interface em arquivos diferentes, deixando o código mais fácil de entender e dar manutenção.

2. Se amanhã o Diretor do Aeroporto pedir para trocar a interface de "Cards" por uma "Tabela de Excel" no HTML, qual NOME DE ARQUIVO exato precisaremos alterar? Por que essa separação evita que a gente estrague o Banco de Dados sem querer?
R: Precisaremos alterar APENAS o arquivo 'PainelView.js'. Essa separação garante a segurança do sistema: como o HTML é manipulado em um arquivo e o LocalStorage em outro ('StorageService.js'), nós podemos quebrar a interface visual totalmente à vontade sem risco de corromper os dados salvos dos voos.

3. Para o código funcionar separado em 4 arquivos, tivemos que usar 'export' e 'import'. O que isso tem a ver com a "Modularização (ES6 Modules)"?
R: A Modularização nos permite dividir um programa grande em peças menores (módulos). O 'export' permite que um arquivo ofereça suas funcionalidades para o mundo exterior, e o 'import' permite que outro arquivo pegue essas ferramentas. Isso evita misturar todas as variáveis em um escopo global bagunçado.
=========================================================
*/

// O MAESTRO (Controller): Importa os atores e orquestra o fluxo.
import Voo from './Voo.js';
import { salvarVooNoDisco, listarFrota } from './StorageService.js';
import { renderizarTela } from './PainelView.js';

// Renderiza a tela inicial ao carregar a página
renderizarTela(listarFrota());

document.getElementById("btnCadastrar").addEventListener("click", () => {
    let codigoInput = document.getElementById("inputCod");
    let destinoInput = document.getElementById("inputDest");
    
    // Validação básica
    if(!codigoInput.value || !destinoInput.value) {
        alert("Preencha o código e o destino do voo!");
        return;
    }

    // 1. Cria o Modelo
    let novoVoo = new Voo(codigoInput.value, destinoInput.value);
    
    // 2. Salva no Banco
    salvarVooNoDisco(novoVoo);
    
    // 3. Atualiza a View
    renderizarTela(listarFrota());

    // Limpa os inputs
    codigoInput.value = "";
    destinoInput.value = "";
    codigoInput.focus();
});