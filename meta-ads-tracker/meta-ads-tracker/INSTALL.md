# Meta Ads Tracker - Guia de Instalação Local

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 18 ou superior): [https://nodejs.org/](https://nodejs.org/)
- **pnpm** (gerenciador de pacotes): `npm install -g pnpm`
- **Git** (opcional, para controle de versão)

## Passos de Instalação

### 1. Extrair o Projeto

```bash
unzip meta-ads-tracker.zip
cd meta-ads-tracker
```

### 2. Instalar Dependências

```bash
pnpm install
```

Este comando instalará todas as dependências do projeto listadas no `package.json`.

### 3. Iniciar o Servidor de Desenvolvimento

```bash
pnpm dev
```

O servidor iniciará em `http://localhost:5173` (ou outra porta se 5173 estiver em uso).

## Estrutura do Projeto

```
meta-ads-tracker/
├── client/                 # Frontend React + Tailwind
│   ├── public/            # Arquivos estáticos
│   ├── src/
│   │   ├── components/    # Componentes React reutilizáveis
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── hooks/         # Custom React hooks
│   │   ├── contexts/      # React contexts
│   │   ├── types/         # Tipos TypeScript
│   │   ├── App.tsx        # Componente raiz
│   │   └── index.css      # Estilos globais
│   └── index.html         # HTML principal
├── package.json           # Dependências do projeto
├── vite.config.ts         # Configuração do Vite
├── tsconfig.json          # Configuração TypeScript
└── todo.md               # Lista de funcionalidades
```

## Funcionalidades Principais

### 📊 Dashboard de Métricas
- Visualização de 7 métricas principais (Investimento, ROAS, Compras, CPA, CTR, Receita, ROI)
- Cards com ícones coloridos e efeito glassmorphism
- Gradiente roxo claro para escuro

### 📁 Upload de Dados
- Upload de arquivos CSV do Facebook Ads com drag & drop
- Processamento automático de dados
- Armazenamento em localStorage

### 🔗 Integração Google Sheets
- Sincronização automática com planilhas públicas do Google Sheets
- Configuração de URL e range de dados
- Status de sincronização em tempo real

### 📈 Visualizações
- Gráfico de evolução temporal (timeline)
- Gráfico de performance por campanha (barras)
- Gráfico de distribuição de investimento (pizza)

### 🎯 Sistema de Recomendações
- Alertas automáticos para campanhas com ROAS baixo
- Recomendações para ajuste de orçamento
- Priorização de ações (Alta, Média)

### 📋 Análise Detalhada
- Tabelas de análise por conjunto de anúncios
- Análise detalhada de campanhas
- Performance de criativos

### 🔧 Filtros
- Filtro por intervalo de datas
- Processamento de dados em tempo real

## Como Usar

### 1. Fazer Upload de Dados

1. Clique em "Selecionar Arquivo" ou arraste um arquivo CSV
2. O arquivo deve conter as colunas padrão do relatório de campanhas do Facebook Ads
3. Os dados serão processados automaticamente

### 2. Sincronizar com Google Sheets

1. Exporte seus dados do Facebook Ads para uma planilha do Google Sheets
2. Configure a planilha como pública: Arquivo → Compartilhar → "Qualquer pessoa com o link"
3. Copie a URL da planilha
4. Cole a URL no campo "Integração com Google Sheets"
5. Clique em "Sincronizar Agora"

### 3. Filtrar por Data

1. Clique em "Filtrar por Data"
2. Selecione a data inicial e final
3. Os dados serão filtrados automaticamente

## Tecnologias Utilizadas

- **React 19**: Framework JavaScript para UI
- **TypeScript**: Tipagem estática
- **Tailwind CSS 4**: Framework CSS utilitário
- **shadcn/ui**: Componentes UI reutilizáveis
- **Recharts**: Biblioteca de gráficos
- **Vite**: Build tool rápido
- **PapaParse**: Parser de CSV
- **date-fns**: Manipulação de datas

## Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto (opcional):

```env
VITE_APP_TITLE=Meta Ads Tracker
VITE_APP_ID=meta-ads-tracker
```

## Troubleshooting

### Porta 5173 já está em uso

Se a porta 5173 estiver em uso, o Vite usará automaticamente a próxima porta disponível. Verifique o terminal para a URL correta.

### Erro ao processar CSV

Certifique-se de que:
- O arquivo está em formato CSV
- As colunas seguem o padrão do Facebook Ads
- O arquivo não está corrompido

### Google Sheets não sincroniza

Verifique se:
- A planilha está configurada como pública
- A URL está correta
- O range de dados (ex: A1:AG1000) está correto
- A planilha contém dados no formato esperado

## Desenvolvimento

### Adicionar Novo Componente

1. Crie o arquivo em `client/src/components/`
2. Exporte o componente
3. Importe e use no Dashboard ou em outros componentes

### Adicionar Nova Página

1. Crie o arquivo em `client/src/pages/`
2. Adicione a rota em `client/src/App.tsx`
3. Implemente a lógica da página

### Modificar Estilos

Os estilos globais estão em `client/src/index.css`. Você pode:
- Modificar as variáveis CSS (cores, espaçamento, etc.)
- Adicionar novas classes Tailwind
- Customizar componentes shadcn/ui

## Build para Produção

```bash
pnpm build
```

Os arquivos otimizados serão gerados em `dist/`.

## Suporte

Para dúvidas ou problemas, consulte:
- Documentação do React: [react.dev](https://react.dev)
- Documentação do Tailwind: [tailwindcss.com](https://tailwindcss.com)
- Documentação do Vite: [vitejs.dev](https://vitejs.dev)

## Licença

Este projeto é fornecido como está para uso pessoal e educacional.
