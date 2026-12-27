# A Casa da Bemposta — Website Oficial

Código-fonte completo do website **casadabemposta.pt**, preparado para abrir e editar no **Visual Studio Code** e publicar através do **GitHub Desktop + GitHub Pages**.

## Estrutura das pastas

```text
Site Casa da Bemposta/
├── index.html                        # Página principal (obrigatório estar na raiz)
├── experiencias-e-utilidades.html    # Página de Património, Gastronomia, Trilhos e Info
├── CNAME                             # Domínio personalizado (www.casadabemposta.pt)
├── .gitignore                        # Ignora ficheiros temporários no GitHub
├── CSS/
│   └── styles.css                    # Cores, fontes, layout e responsividade
├── Script/
│   └── main.js                       # Menu móvel, galeria lightbox, modal de reserva e filtros
├── Imagens/
│   ├── logo-horizontal.png
│   ├── favicon.png
│   ├── hero-casa.jpg
│   ├── sobre-casa.png
│   ├── a-casa.png
│   ├── galeria-1.png ... galeria-6.png
│   ├── cat-patrimonio.png / cat-gastronomia.png / cat-trilhos.png / cat-servicos.png
│   ├── banner-experiencias.png
│   └── icones/                       # Os 20 ícones das comodidades
└── Index/                            # (Pasta criada inicialmente — mantida vazia;
                                      #  o index.html tem de ficar na raiz para o GitHub Pages)
```

## Como abrir e ver no Visual Studio Code

1. Abre o **Visual Studio Code**.
2. Clica em **File → Open Folder...** e escolhe `Site Casa da Bemposta`.
3. Instala a extensão **Live Server** (opcional, mas recomendada).
4. Clica com o botão direito em `index.html` e escolhe **Open with Live Server**.
   - Também podes simplesmente dar duplo clique em `index.html` para abrir no navegador!

## Como publicar com o GitHub Desktop (e GitHub Pages)

1. Abre o **GitHub Desktop**.
2. Clica em **File → Add Local Repository...** e escolhe a pasta `Site Casa da Bemposta`.
   - Se disser que não é um repositório Git, clica em **create a repository** no próprio aviso.
3. Escreve uma mensagem em *Summary* (ex: `Primeira versão do site`) e clica em **Commit to main**.
4. Clica em **Publish repository** para enviar para a tua conta do GitHub.
5. No site do GitHub, abre o repositório → **Settings → Pages**:
   - Em *Source*, escolhe **Deploy from a branch**.
   - Em *Branch*, escolhe **main** e pasta **/ (root)** → **Save**.

## Como ligar o domínio `casadabemposta.pt` (na Hostinger)

Sem perderes o teu domínio na Hostinger, basta alterar os registos DNS no painel da Hostinger:

1. No painel da Hostinger → **Domínios → casadabemposta.pt → DNS / Nameservers**.
2. Adiciona os **4 registos `A`** (para `@` / domínio principal) a apontar para os IPs oficiais do GitHub Pages:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
3. Adiciona um registo **`CNAME`** com nome `www` a apontar para `<o-teu-utilizador>.github.io`.
4. No GitHub → **Settings → Pages → Custom domain**, confirma `www.casadabemposta.pt` e ativa **Enforce HTTPS**.

## Melhorias e correções já aplicadas face ao site original

- Todas as imagens, logótipo e ícones guardados localmente na pasta `Imagens/`.
- Corrigidos os números de telefone com indicativo `+315` para **`+351`** na página de Gastronomia e Património.
- Removido o duplicado *Igreja Nossa Senhora da Luz* na secção de Património.
- Substituídos os textos genéricos (*"Write a short description..."* / *"See more"*) por descrições em português na secção **A visitar** e descrições corretas nos 8 cartões de comodidades.
- Adicionada **galeria com lightbox** (clicável, com setas do teclado).
- Adicionado **modal de pedido de reserva** no botão *Reservar agora* (que antes não tinha destino).
- Adicionada **pesquisa e filtro por localidade** na página *Experiências e utilidades*.
- Menu móvel responsivo e transição suave no cabeçalho ao fazer scroll.
