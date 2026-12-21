# Convite de 15 anos – Manuela Andrade

Um convite digital de página única, pensado primeiro para celular, no tema castelo de gelo da decoração e nos tons de azul gelo da paleta enviada, com branco, prata e brilhos.

## O que o convidado vê

1. **Envelope com neve**
   Tela de abertura com um envelope fechado, lacre com o monograma "MA" e flocos de neve caindo. Um toque no envelope faz ele se abrir com animação, a música começa e o convite aparece.

2. **Capa do convite**
   "Manuela Andrade – 15 anos" em letra cursiva elegante, com cristais de gelo, brilho suave e a neve continuando ao fundo.

3. **Contagem regressiva**
   Dias, horas, minutos e segundos até a festa.

4. **Data, horário e local**
   - 06 de março de 2027 (sábado), às 19:00
   - Colonial Garden – Mauá
   - Botão "Como chegar" que abre o mapa
   - Botão "Salvar na agenda"

5. **Dress code**
   Esporte fino, com um pedido delicado em destaque: "Por gentileza, não use nenhum tom de azul – essa cor está reservada para a debutante." Uma fileira de cores riscadas ilustra os tons a evitar.

6. **Sugestões de presentes**
   Quatro cartões com ícones: roupas, acessórios, calçados e eletrônicos. Abaixo, um aviso carinhoso: "A Manu é alérgica a creme corporal – por favor, evite esse tipo de presente."

7. **Confirmação de presença**
   Formulário com nome completo, telefone, se vai comparecer (sim / não), quantidade de acompanhantes e nomes deles, e um recado opcional para a debutante. Ao enviar, aparece uma mensagem de agradecimento.

8. **Encerramento**
   Mensagem final de agradecimento da Manuela.

Um botão flutuante de música (ligar / pausar) fica sempre visível.

## Para a família

Uma página reservada, com acesso por senha, mostrando a lista de confirmações: quem vai, quem não vai, total de convidados e os recados. Com opção de baixar a lista em planilha.

## Música

Música escolhida: **"Love Story – Piano Cover", de Andy Morris** (1min24, a do print do Spotify).

- Ela começa a tocar no toque do envelope (celulares não permitem som antes de um toque) e fica repetindo, com botão para pausar.
- O print mostra qual é a música, mas não traz o som, e não é possível tirar o áudio de dentro do Spotify. Para tocar exatamente essa gravação, é preciso enviar o arquivo de áudio dela (mp3, por exemplo).
- Enquanto o arquivo não chega, o convite fica com um piano suave e romântico no mesmo clima, criado para o site, e a troca depois é imediata.

## Inspiração no site de referência

Mesma ideia de convite que se abre e se revela em etapas rolando a tela, com animações suaves e seções curtas, mas com identidade própria: tema gelo, envelope com neve e paleta da Manuela.

## Pontos a confirmar

- Ano da festa: considerei 06/03/2027.
- Grafia do local: usei "Colonial Garden – Mauá"; o endereço completo ajuda no botão do mapa.
- Prazo para confirmar presença, se houver.
- Foto da Manuela para a capa, se quiser incluir.

## Detalhes técnicos

- Site em TanStack Start, uma rota pública (`/`) e uma rota protegida para a lista de confirmações.
- Lovable Cloud: tabela de confirmações (nome, telefone, presença, número e nomes de acompanhantes, recado, data). Convidados só podem inserir; leitura apenas para a conta da família, com papel de administrador em tabela própria de papéis.
- Validação do formulário com zod no navegador e no servidor (limites de tamanho, telefone, acompanhantes de 0 a um máximo definido).
- Neve em canvas leve, respeitando a preferência de movimento reduzido; envelope animado em CSS.
- Áudio como asset no CDN, iniciado no clique do envelope, em loop, com controle de pausa.
- Imagens decorativas (castelo de gelo, cristais, textura do envelope) geradas para o tema.
- Título, descrição e imagem de compartilhamento para o link ficar bonito no WhatsApp.
- Teste da regra de validação da confirmação de presença.
