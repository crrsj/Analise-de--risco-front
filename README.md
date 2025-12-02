🎨 ChurnInsight Frontend
Visão Geral
O ChurnInsight Frontend é a interface web responsável por consumir a API de previsão de churn do backend Spring Boot e apresentar os dados de risco em um Painel de Controle (Dashboard) simples e eficaz.

A interface utiliza tecnologias web padrão e o framework Bootstrap para garantir um design responsivo.

⚙️ Tecnologias
Linguagem: JavaScript (Vanilla JS)

Marcação: HTML5

Estilo: CSS3 & Bootstrap 5 (para responsividade e componentes)

Comunicação: Fetch API para requisições assíncronas ao backend.

🚀 Configuração e Execução
O frontend é composto por arquivos estáticos e não requer um servidor web complexo para rodar.

Pré-requisitos
O Backend ChurnInsight (Spring Boot) deve estar rodando em http://localhost:8080.

Passos para Rodar
Baixe os Arquivos: Certifique-se de que os arquivos index.html, app.js e style.css estejam na mesma pasta.

Abra no Navegador: Simplesmente abra o arquivo index.html diretamente em qualquer navegador (Chrome, Firefox, etc.).

💡 FuncionalidadesConexão com a API: O script app.js realiza uma requisição GET para http://localhost:8080/api/churn/clientes.

Visualização em Tabela: Os dados dos clientes são exibidos em uma tabela dinâmica do Bootstrap.Destaque de Risco: Clientes com alto risco de cancelamento são destacados com a cor amarela/laranja na linha.Contadores: 

Cards no topo da página mostram o total de clientes e quantos estão em risco imediato.Ação de Retenção: Botões dinâmicos aparecem para clientes em risco, simulando o início de uma ação de retenção.

📄 Estrutura do ProjetoArquivoDescriçãoindex.htmlEstrutura principal da página, inclui o Bootstrap e os scripts.app.jsContém a lógica JavaScript para buscar dados da API, calcular estatísticas e renderizar a tabela. 

É onde a comunicação com o backend acontece.style.cssEstilos customizados para aprimorar o visual do Bootstrap.

![can2](https://github.com/user-attachments/assets/5ae662c7-2fcf-4f16-96f4-e0d570b9cbf5)

