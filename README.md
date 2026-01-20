# Ned's Grill Buffet - Landing Page

Landing page moderna e responsiva para churrasqueiro com buffet completo.

## 🚀 Link https://neds-grill-buffet.vercel.app/

1. **Abra o link  em seu navegador
2. Não é necessário servidor ou instalação - funciona como site estático

## 📝 Onde Editar Informações Importantes

### 1. **Número do WhatsApp**
Procure por `5561999999999` nos arquivos e substitua pelo seu número real.

**Formato:** Número internacional sem espaços, parênteses ou hífens
- Exemplo: Se seu WhatsApp é `(61) 98765-4321`, use: `5561987654321`

**Arquivos para editar:**
- `index.html` - Linhas com links `href="https://wa.me/5561999999999..."`
- `script.js` - Linha 263: `const whatsappNumber = '5561999999999';`

### 2. **Cidade/Área de Atendimento**
Procure por `Brasília/DF` e substitua pela sua cidade/região.

**Arquivos para editar:**
- `index.html` - Seção "Contato" (linha ~685)
- `index.html` - Seção "FAQ" (linha ~647)

### 3. **Instagram**
Procure por `@nedsgrillbuffet` e substitua pelo seu @ do Instagram.

**Arquivos para editar:**
- `index.html` - Footer (linha ~720)
- `index.html` - Link: `https://instagram.com/nedsgrillbuffet`

### 4. **Telefone Formatado (exibido no site)**
Procure por `(61) 99999-9999` e substitua pelo seu telefone formatado.

**Arquivos para editar:**
- `index.html` - Seção "Contato" (linha ~695)

### 5. **Horário de Atendimento**
Procure por `Segunda a Sábado: 8h às 20h<br>Domingo: 9h às 18h` e edite conforme necessário.

**Arquivos para editar:**
- `index.html` - Seção "Contato" (linha ~690)

### 6. **Cardápio / Pacotes**
Os itens dos pacotes estão na seção "Cardápio" do `index.html`.

**Arquivos para editar:**
- `index.html` - Seção "Cardápio" (aproximadamente linhas 250-350)
- Procure por comentários `<!-- PACOTE ESSENCIAL -->`, `<!-- PACOTE COMPLETO -->`, `<!-- PACOTE PREMIUM -->`

**Para adicionar/remover itens:**
- Edite as listas `<ul class="pacote-lista">` dentro de cada `.pacote-card`
- Formato: `<li><i data-lucide="check"></i> Nome do item</li>`

### 7. **Depoimentos**
Os depoimentos estão na seção "Depoimentos" do `index.html`.

**Arquivos para editar:**
- `index.html` - Seção "Depoimentos" (aproximadamente linhas 400-480)

**Para adicionar/remover depoimentos:**
- Copie um bloco `.depoimento-card` e cole antes do fechamento de `.depoimentos-grid`
- Edite nome, evento e texto do depoimento

### 8. **Número de Eventos Realizados**
Procure por `+ de 200 eventos realizados` e edite o número.

**Arquivos para editar:**
- `index.html` - Seção "Depoimentos" (aproximadamente linha 380)

### 9. **Imagens da Galeria**
As imagens da galeria usam placeholders do Unsplash.

**Arquivos para editar:**
- `index.html` - Seção "Galeria" (aproximadamente linhas 360-390)

**Para trocar por suas imagens:**
1. Coloque suas imagens na pasta `/images/galeria/` (crie a pasta se necessário)
2. Edite os `src` das imagens:
   ```html
   <img src="images/galeria/sua-imagem.jpg" alt="Descrição da imagem">
   ```
3. Edite também o atributo `data-image` do `.galeria-item` (mesmo caminho)

**Dicas:**
- Otimize as imagens antes (máx 500KB por imagem)
- Use formato JPG ou WebP
- Tamanho recomendado: 800x600px ou similar

## 🎨 Personalização de Cores

As cores principais estão definidas no arquivo `styles.css` na seção `:root`.

**Arquivos para editar:**
- `styles.css` - Linhas 3-35 (variáveis CSS)

Principais variáveis:
- `--color-black`: Cor de fundo principal
- `--color-chumbo`: Cor de fundo alternada
- `--color-red-dark`: Vermelho escuro
- `--color-amber`: Dourado/âmbar
- `--color-gold`: Dourado claro

## 📱 Responsividade

O site é **mobile-first** e totalmente responsivo. Testado em:
- Mobile (320px+)
- Tablet (768px+)
- Desktop (1200px+)

## 🔍 SEO

- Meta tags configuradas no `<head>`
- Título e descrição editáveis
- Estrutura semântica HTML5
- Headings hierárquicos (H1, H2, H3)

**Para editar meta tags:**
- `index.html` - Linhas 6-9

## ⚡ Performance

- Ícones do Lucide carregados via CDN (leve)
- Imagens com lazy loading
- CSS otimizado
- JavaScript modular

## 🌐 Deploy

O site pode ser hospedado em qualquer serviço de hospedagem estática:

**Opções gratuitas:**
- GitHub Pages
- Netlify
- Vercel
- Firebase Hosting

**Passos básicos:**
1. Faça upload dos arquivos (`index.html`, `styles.css`, `script.js`)
2. Certifique-se de que `index.html` está na raiz
3. Opcional: adicione um arquivo `CNAME` se usar domínio customizado

## 📦 Estrutura de Arquivos

```
nedsgrill/
├── index.html          # Arquivo HTML principal
├── styles.css          # Estilos CSS
├── script.js           # JavaScript
├── README.md           # Este arquivo
└── images/             # Pasta para imagens (criar se necessário)
    └── galeria/        # Pasta para imagens da galeria
```

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos modernos com variáveis CSS
- **JavaScript (Vanilla)** - Sem dependências
- **Lucide Icons** - Ícones modernos (via CDN)
- **Google Fonts** - Tipografia (Inter + Poppins)

## 📞 Suporte

Para dúvidas sobre edição ou customização:
1. Revise os comentários no código (estão bem detalhados)
2. Use as ferramentas de desenvolvedor do navegador (F12)
3. Teste as mudanças localmente antes de publicar

## ✅ Checklist antes de Publicar

- [ ] Trocar número do WhatsApp em todos os locais
- [ ] Atualizar cidade/área de atendimento
- [ ] Atualizar Instagram
- [ ] Atualizar telefone formatado
- [ ] Revisar horário de atendimento
- [ ] Editar cardápio com seus produtos/serviços
- [ ] Adicionar depoimentos reais (ou manter placeholders)
- [ ] Atualizar número de eventos realizados
- [ ] Trocar imagens da galeria por fotos reais
- [ ] Testar formulário de contato
- [ ] Testar links do WhatsApp
- [ ] Testar responsividade (mobile, tablet, desktop)
- [ ] Verificar meta tags (título e descrição)

## 🎯 Recursos Implementados

✅ Design moderno "noite + fogo + carvão + gourmet"  
✅ Paleta preto/chumbo + vermelho + dourado  
✅ Animações suaves e efeitos glow  
✅ Botão WhatsApp flutuante (sticky)  
✅ Menu mobile responsivo  
✅ FAQ com accordion  
✅ Galeria com lightbox  
✅ Formulário de contato funcional  
✅ Scroll suave  
✅ Animações ao rolar (fade-in)  
✅ Totalmente responsivo (mobile-first)  
✅ Acessível (navegação por teclado, contrastes)  
✅ Otimizado para SEO  

---

**Desenvolvido com ❤️ para Ned's Grill Buffet**
