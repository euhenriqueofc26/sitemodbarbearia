# Ricardo's Barbearia - Como Adicionar Imagens

## 📁 Estrutura de Arquivos

Seu site está pronto para adicionar as imagens! Use a pasta `imagens/`:

```
sitemod2/
├── index.html
├── styles.css  
├── script.js
└── imagens/
    ├── logo-principal.png       ← Logotipo do cabeçalho
    ├── espaco-ricardo.jpg       ← Foto do espaço (fundo)
    ├── foto-barbearia.jpg       ← Foto da seção Sobre aqui
    └── (outras imagens)
```

## 🖼️ Imagens Necessárias

### 1. Logotipo Principal (`logo-principal.png`)
- **Formato:** PNG com fundo transparente (recomendado)
- **Tamanho:** Altura ~60px (ajusta automaticamente)
- **Local:** `imagens/logo-principal.png`
- **Uso:** Cabeçalho principal do site

### 2. Foto do Espaço (`espaco-ricardo.jpg`) 
- **Formato:** JPG, PNG ou WEBP
- **Tamanho:** 1920x1080px ou maior
- **Local:** `imagens/espaco-ricardo.jpg`
- **Uso:** Fundo das seções Serviços, Agendamento e Ser Aluno

### 3. Foto da Seção Sobre (`foto-barbearia.jpg`)
- **Formato:** JPG, PNG ou WEBP  
- **Tamanho:** 800x800px ou maior
- **Local:** `imagens/foto-barbearia.jpg`
- **Uso:** Imagem à direita na seção Sobre
- **Sugestão:** Foto do Ricardo trabalhando, ambiente da barbearia ou equipe

### 4. Configurar Google Maps
- **Endereço atual:** Rua das Acácias, 123 - Centro, São Paulo - SP
- **Como alterar:** Acesse o HTML, procure pelo iframe e troque a URL
- **Passos:**
  1. Vá para [Google Maps](https://maps.google.com)
  2. Pesquise o endereço real da barbearia
  3. Clique em "Compartilhar" → "Incorporar mapa"
  4. Copie o código e cole no lugar do iframe atual

## 📝 Passos Simples

1. **Copie suas imagens** para a pasta `imagens/`
2. **Use os nomes exatos:** 
   - `logo-barbearia.png` (para o logotipo)
   - `espaco-ricardo.jpg` (para o fundo)

3. **Pronto!** O site irá carregar automaticamente

## ⚙️ Se Quiser Usar Outros Nomes

Altere no HTML:
```html
<img src="imagens/seu-logo-aqui.png" alt="Ricardo's Barbearia">
```

E no CSS para o fundo:
```css
background: url('imagens/sua-imagem-aqui.jpg') center/cover;
```

## ✨ Efeito Automático

- Logotipo aparece no header e footer
- Foto do espaço como fundo das seções
- Design responsivo mantido
- Animações e efeitos funcionando