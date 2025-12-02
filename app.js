// app.js

// URL do nosso endpoint no backend Spring Boot
const API_URL = 'http://localhost:8080/api/churn/clientes';

/**
 * Função principal para buscar os dados da API
 */
async function fetchClientes() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`Erro de rede: ${response.status}`);
        }
        
        const clientes = await response.json();
        
        renderizarCards(clientes);
        renderizarTabela(clientes);
        
    } catch (error) {
        console.error('Erro ao buscar dados da API:', error);
        document.getElementById('tabela-clientes-body').innerHTML = 
            `<tr><td colspan="8" class="text-center text-danger">Falha ao conectar ao Backend. Verifique se a aplicação Spring Boot está rodando em **${API_URL}**.</td></tr>`;
    }
}

/**
 * Renderiza os contadores de Clientes
 * @param {Array<Object>} clientes
 */
function renderizarCards(clientes) {
    const totalClientesElement = document.getElementById('total-clientes');
    const riscoElement = document.getElementById('clientes-em-risco');
    
    const total = clientes.length;
    const emRisco = clientes.filter(c => c.riscoDeCancelamento).length;
    
    totalClientesElement.innerHTML = `**Total de Clientes:** **${total}**`;
    
    // Atualiza o card de risco
    riscoElement.innerHTML = `**Clientes em Risco (Threshold 50%):** **${emRisco}**`;
    
    // Altera a classe do alerta de risco para 'warning' se houver risco
    if (emRisco > 0) {
        riscoElement.classList.remove('alert-info');
        riscoElement.classList.remove('alert-danger'); // Remove o danger inicial para evitar conflito
        riscoElement.classList.add('alert-warning');
    } else {
        riscoElement.classList.remove('alert-warning');
        riscoElement.classList.add('alert-success');
    }
}


/**
 * Renderiza a tabela HTML com os dados dos clientes
 * @param {Array<Object>} clientes
 */
function renderizarTabela(clientes) {
    const tabelaBody = document.getElementById('tabela-clientes-body');
    tabelaBody.innerHTML = ''; // Limpa o conteúdo anterior

    clientes.forEach(cliente => {
        // Formata a probabilidade para percentual
        const probabilidadeFormatada = `${(cliente.probabilidadeChurn * 100).toFixed(2)}%`;
        
        // Define a classe CSS para a linha (table-warning) se o risco for alto
        const rowClass = cliente.riscoDeCancelamento ? 'table-warning' : ''; 
        
        // Define a classe CSS para o texto da probabilidade (alto risco > 70%)
        const probClass = cliente.probabilidadeChurn >= 0.7 ? 'prob-alto-risco' : ''; 
            
        const riscoTexto = cliente.riscoDeCancelamento ? 
            `<span class="badge bg-danger">ALTO</span>` : 
            `<span class="badge bg-success">BAIXO</span>`;
            
        const acaoBtn = cliente.riscoDeCancelamento ?
            `<button class="btn btn-sm btn-primary btn-retencao" onclick="iniciarRetencao('${cliente.nome}')">Ação Retenção</button>` :
            '';

        const row = document.createElement('tr');
        
        // CORREÇÃO do erro: Adiciona a classe da linha APENAS se ela não for vazia
        if (rowClass) {
            row.classList.add(rowClass);
        }
        
        // Preenche o conteúdo da linha
        row.innerHTML = `
            <td>${cliente.id}</td>
            <td>${cliente.nome}</td>
            <td>${cliente.mesesDeContrato}</td>
            <td>${cliente.chamadasSuporte}</td>
            <td>${cliente.valorMensal.toFixed(2)}</td>
            <td class="${probClass}">${probabilidadeFormatada}</td>
            <td>${riscoTexto}</td>
            <td>${acaoBtn}</td>
        `;
        
        tabelaBody.appendChild(row);
    });
}

/**
 * Função de simulação de ação de retenção
 * @param {string} nomeCliente
 */
function iniciarRetencao(nomeCliente) {
    alert(`Iniciando fluxo de Retenção para: ${nomeCliente}. O time de Sucesso do Cliente será notificado!`);
    // Aqui você adicionaria uma chamada a outra API (ex: CRM) para registrar a ação.
}


// Chama a função para buscar os dados quando a página carregar
fetchClientes();