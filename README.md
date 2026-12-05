# Magaroti Digital Studio — apresentação para cerimonialistas

Site estático (HTML, CSS e JavaScript puro), sem build e sem servidor.

## Estrutura
    index.html                      redireciona para a apresentação
    .nojekyll
    cerimonialistas/
      index.html                    página principal
      profissional/index.html       R$ 800
      premium/index.html            R$ 1.200
      indicacoes/index.html         adicional de R$ 200
      assets/css/styles.css         estilos de todas as páginas
      assets/js/config.js           NÚMERO E MENSAGENS DO WHATSAPP
      assets/js/main.js             menu, carrosséis, abas, demonstração
      assets/img/favicon.svg

## Antes de enviar a clientes
1. Em `cerimonialistas/assets/js/config.js`, preencha `whatsapp` com 55 + DDD + número, só dígitos.
   Sem isso, os botões apenas avisam que o contato não foi configurado.
2. Abra no celular e teste um botão de WhatsApp em cada página.
3. Leia os textos e as condições comerciais.

## Publicar no GitHub Pages
1. Crie um repositório (ex.: `magaroti`). No plano gratuito do GitHub, use repositório público.
2. Em "Add file > Upload files", envie o CONTEÚDO desta pasta (não a pasta em si),
   mantendo a estrutura. O `index.html` deve ficar na raiz do repositório.
3. Em "Settings > Pages", escolha "Deploy from a branch", branch `main`, pasta `/ (root)`, e salve.
4. Aguarde alguns minutos. O endereço para enviar será:
   `https://SEU-USUARIO.github.io/magaroti/cerimonialistas/`

`.nojekyll` é um arquivo oculto; se não for enviado, este site funciona do mesmo jeito.
Todos os caminhos são relativos, então funciona em subpasta ou com domínio próprio.
Para o endereço ficar exatamente `seudominio.com.br/cerimonialistas`, configure o domínio em Settings > Pages.

## Trocar imagens
As fotos são carregadas do Unsplash. Para usar as suas, salve em `cerimonialistas/assets/img/`
e troque o `src` do `<img>`, apagando também o `srcset`.
Caminho: `assets/img/foto.jpg` na principal e `../assets/img/foto.jpg` nas demais.

Créditos (Unsplash License): CHUTTERSNAP, Natalie Thornley, Annie Gray, Paola Andrea, Oxana Melis, Mimi Thian.

## Observações
- Depoimentos, equipe, parceiros e planilha são exemplos marcados como ilustrativos.
- O formulário do Profissional é só uma demonstração: não envia nem armazena dados.
- O módulo de indicações é explicado, não implementado.
- Cabeçalho, rodapé e condições se repetem em cada HTML; ao alterar, replique nas quatro páginas.
- As fontes vêm do Google Fonts; sem conexão, o navegador usa fontes substitutas.
