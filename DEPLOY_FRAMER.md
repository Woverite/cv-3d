# Publicar e conectar ao Framer (`matheusdesign.framer.website/cv`)

Este projeto é **100% estático** (zero build, zero dependências npm).

## 1. Testar localmente
```powershell
node scripts/serve.mjs
```
Abra:
- Português (padrão): `http://localhost:5173/?lang=pt-BR`
- Inglês: `http://localhost:5173/?lang=en`
- Versão texto puro: `http://localhost:5173/?plain=1`

## 2. Subir o site estático (escolha 1 opção gratuita)
- **Vercel (mais rápido):** importe esta pasta ou repositório GitHub na Vercel (`Framework Preset: Other`, sem comando de build). Você receberá uma URL como `https://matheus-cv-3d.vercel.app/`.
- **GitHub Pages:** suba esta pasta para um repositório no GitHub e ative *Settings → Pages → Deploy from a branch (`main` / root)*.
- **Netlify:** arraste a pasta direto em *Netlify Drop* ou conecte via Git.

## 3. Criar a vertente `/cv` no Framer (`https://matheusdesign.framer.website/cv`)
1. No projeto **matheusdesign.framer.website** no Framer, crie uma nova página com slug `/cv` (ou `/curriculo-3d`).
2. Remova navbar/footer da página `/cv` (ou deixe um botão discreto "← Voltar ao Portfólio").
3. Em **Assets → Code → New Code File**, cole o conteúdo de [`framer/SceneCVEmbed.tsx`](framer/SceneCVEmbed.tsx).
4. Arraste o componente `SceneCVEmbed` para a página `/cv` com:
   - **Width:** `100%` (Fill)
   - **Height:** `100vh` (Viewport)
5. No painel direito do componente, cole a URL do deploy (ex.: `https://matheus-cv-3d.vercel.app/`) e escolha o idioma inicial (`Português (BR)` ou `English`).
6. Publique o Framer — seu currículo 3D ficará acessível em **`https://matheusdesign.framer.website/cv`**!

> **Opcional (dois links no Framer):** você pode criar `/cv` com `Idioma inicial = Português (BR)` e `/cv-en` com `Idioma inicial = English`, além do seletor bilíngue que já funciona ao vivo dentro do quarto 3D.
