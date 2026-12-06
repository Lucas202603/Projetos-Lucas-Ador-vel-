# BELLA BROW STUDIO — Template comercial

Site demonstrativo premium para profissionais de design de sobrancelhas e estética.

## Arquivos
- `index.html`: estrutura, conteúdo e SEO básico.
- `styles.css`: identidade visual, layout responsivo e animações.
- `config.js`: **central de personalização comercial**.
- `script.js`: renderização dos serviços, WhatsApp, Instagram, mapa, menu e interações.

## Personalização para uma nova profissional
Edite somente `config.js` para trocar marca, WhatsApp, Instagram, endereço, link do Maps, horários, telefone e catálogo de serviços (nome, descrição, preço e foto). Depois, edite os textos e imagens editoriais do `index.html` para refletir a história e os materiais autorizados da profissional.

### WhatsApp
Informe o telefone em formato internacional, somente números, com DDI + DDD. Exemplo fictício: `5511999999999`.

### Fotos e conteúdo demonstrativo
As imagens externas são referências visuais de demonstração. Substitua por fotos próprias/licenciadas e autorizadas. Os preços são exemplos; confirme valores e condições antes de publicar. Depoimentos e endereço também são demonstrativos: não publique como informação real.

### Publicação
Pode ser publicado pelo GitHub Pages: Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save. O domínio ficará disponível após a conclusão da publicação pelo GitHub.

## Observações técnicas
- HTML sem framework e sem dependências de build.
- CSS mobile-first adaptativo, menu móvel e suporte a `prefers-reduced-motion`.
- Metadados SEO básicos e Open Graph.
- Serviços gerados a partir da configuração central.
- Links de agendamento montados com `https://wa.me/`.
