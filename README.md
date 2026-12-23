# Voltix — Assistência técnica

Site responsivo em português para uma oficina fictícia de eletrônicos no Recife Antigo, em Recife (PE). O visitante pode explorar os serviços para **celulares, videogames, computadores e televisões**, simular uma visita à loja e consultar o andamento de um reparo.

> **Projeto demonstrativo.** As ordens de serviço são fictícias e os agendamentos ficam no navegador. O Marco Zero é uma referência geográfica para o mapa. A Voltix não atende nesse endereço.

## Como executar

Se você baixou o `Voltix.zip`, extraia todo o conteúdo antes de abrir o [index.html](index.html) em um navegador moderno com JavaScript habilitado. O site funciona sem instalação de pacotes ou etapa de compilação.

Para desenvolver e testar o armazenamento local em um endereço estável, abra o terminal na pasta do projeto e execute com Python 3:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Acesse [http://127.0.0.1:8000](http://127.0.0.1:8000). Para encerrar o servidor, pressione `Ctrl+C`.

As imagens, a fonte e as bibliotecas de animação estão incluídas no projeto. O mapa incorporado e o link para o Google Maps precisam de internet.

## Como testar

### Consultar um reparo

Abra **Consultar reparo** no cabeçalho e digite um dos códigos abaixo ou selecione um exemplo na janela de consulta.

| Código | Aparelho | Resultado esperado |
| --- | --- | --- |
| `VX1024` | iPhone 15 Pro | Pronto para retirada |
| `VX1025` | PlayStation 5 | Em reparo |
| `VX1026` | Dell XPS | Em diagnóstico |

Use um código diferente, como `VX0000`, para conferir a mensagem de código não encontrado.

### Simular uma visita

1. Em **Nossos serviços**, abra uma categoria ou aguarde o destaque desejado na faixa azul.
2. Selecione **Agendar reparo** e confira se o formulário já mostra a categoria escolhida.
3. Preencha o nome, escolha o dia e o horário, descreva a falha e clique em **Simular agendamento**.
4. Recarregue a página no mesmo navegador e endereço para conferir o resumo. Use **Alterar** ou **Cancelar agendamento** para testar essas ações.

O formulário oferece horários nos próximos 30 dias a partir de amanhã, seguindo o fuso de Recife. Exclui domingos e uma lista de feriados fixos. Feriados móveis e locais exigem revisão manual.

Quando o armazenamento está disponível, o site salva apenas a categoria, a data e o horário na chave `voltix-visit` do `localStorage`. O nome e a descrição da falha ficam fora desse registro. A simulação não reserva uma vaga nem gera um código de reparo.

## Navegação e animações

- **Abertura** — A logo sobe, aparece um indicador de carregamento e um dos 18 aparelhos entra pela parte inferior da tela. Use **Pular abertura** ou `Esc` para ir direto à página.
- **Página inicial** — A vitrine alterna automaticamente entre as quatro categorias. Cada grupo permanece em destaque por cerca de um segundo entre as transições.
- **Serviços** — As galerias aceitam setas e gestos de deslizar. Na faixa azul, o texto e a imagem mudam a cada três segundos. O fundo e o botão permanecem fixos.
- **Sobre a oficina** — A página apresenta as etapas do reparo, a recepção, o laboratório, a fachada, os horários de atendimento e as dúvidas frequentes.

Para testar a versão com menos movimento, ative a preferência de redução de movimento no sistema e recarregue a página. A abertura e as trocas automáticas ficam desativadas. A faixa de serviços continua com controles manuais.

## Estrutura e personalização

O projeto usa HTML semântico, CSS responsivo e JavaScript puro. As animações de entrada e rolagem usam GSAP e ScrollTrigger 3.13.0.

| Arquivo ou pasta | Onde editar |
| --- | --- |
| [index.html](index.html) | Seções, textos institucionais, formulário, horários, endereço, link e mapa incorporado |
| [style.css](style.css) | Cores em `:root`, tipografia, layout, transições e regras para telas menores |
| [app.js](app.js) | Modelos e serviços em `devices`, destaques em `pitches` e códigos de demonstração em `orders` |
| [imagens/](imagens/) | Aparelhos em `celulares/`, `videogames/`, `computadores/` e `televisoes/`, fotos em `oficina/` e logo em `marca/` |
| [assets/](assets/) | Fonte Manrope, licença da fonte e bibliotecas de animação |

Ao renomear imagens, atualize também os caminhos em `app.js` ou `index.html`. Ao mudar o expediente, mantenha os horários da seção de localização e do rodapé alinhados com `refreshDays()` e `refreshHours()` em `app.js`.

## Antes de usar em uma oficina real

- Substitua o endereço ilustrativo, o mapa, os horários e as condições de atendimento pelos dados da empresa.
- Conecte o formulário a um servidor que valide a disponibilidade e confirme as reservas.
- Substitua os exemplos de `orders` por uma consulta com controle de acesso no servidor. Os dados incluídos em `app.js` são públicos para quem abre o site.
- Confira as permissões de uso das imagens e marcas. A licença da fonte Manrope está em [assets/OFL.txt](assets/OFL.txt). Os avisos de licença do GSAP e do ScrollTrigger estão nos respectivos arquivos em `assets/`.
