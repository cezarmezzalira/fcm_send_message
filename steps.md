1- recebe a mensagem do pubsub no pubsub controller
2- processa a mensagem no message service 
3- envia a mensagem pelo firebase service


O Controller do pubsub se inscreve no tópico e então começa a receber mensagens.
Ao receber uma mensagem, ele precisa processa-la, executando os seguintes passos:
1-converter para um evento
2-buscar os dados do dispositivo
3-buscar os usuários associados ao dispositivo
4-enviar o evento para os usuários
5-se o evento for o alarme, verifica se é entrada ou saída de cerca virtual
6-se for entrada ou saída de cerca virtual, busca os dados da cerca para adicionar o nome da cerca na mensagem
7-se for outro alarme, só coloca o tipo de alarme na mensagem