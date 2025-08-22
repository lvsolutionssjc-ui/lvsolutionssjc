# Configuração para Deploy no Vercel

## LV Solutions - Drywall & Steel Frame

### Configuração de Deploy

1. **Framework**: Static (não detectar automaticamente)
2. **Build Command**: `npm run build && cp -r attached_assets client/dist/`
3. **Output Directory**: `client/dist`
4. **Install Command**: `npm install`
5. **Root Directory**: `/` (raiz do projeto)

### Variáveis de Ambiente
Não são necessárias variáveis de ambiente pois o sistema usa WhatsApp diretamente.

### Estrutura de Arquivos
```
/
├── client/           # Aplicação React
├── attached_assets/  # Vídeos e imagens
├── vercel.json      # Configuração do Vercel
└── package.json     # Dependências root
```

### Como Configurar no Vercel

1. Conecte o repositório GitHub no Vercel
2. Nas configurações do projeto:
   - Framework Preset: `Other`
   - Build Command: `npm run build && cp -r attached_assets dist/public/`
   - Output Directory: `dist/public`
   - Install Command: `npm install`

### Configuração Manual no Vercel Dashboard

1. Acesse o projeto no Vercel Dashboard
2. Vá em Settings → General
3. Configure:
   - **Framework Preset**: Other
   - **Root Directory**: `/` (deixe vazio ou ponha `/`)
   - **Build Command**: `npm run build && cp -r attached_assets dist/public/`
   - **Output Directory**: `dist/public`
   - **Install Command**: `npm install`
4. Clique em "Save" e faça um novo deploy

### Problemas Comuns

- **Apenas texto aparece**: Certifique-se que o build command está correto
- **Vídeos não carregam**: Verifique se os attached_assets foram copiados
- **CSS não carrega**: Verifique se o output directory está como `client/dist`

### Teste Local
```bash
npm run build
cd client/dist
python3 -m http.server 3000
```

Acesse `http://localhost:3000` para testar o build localmente.