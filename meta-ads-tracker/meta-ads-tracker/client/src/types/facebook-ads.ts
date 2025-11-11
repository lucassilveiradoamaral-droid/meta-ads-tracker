export interface FacebookAdsRow {
  'Nome da campanha': string;
  'Nome do conjunto de anúncios': string;
  'Nome do anúncio': string;
  'Dia': string;
  'Status de veiculação': string;
  'Nível de veiculação': string;
  'Valor usado (BRL)': number;
  'Retorno sobre o investimento em publicidade (ROAS) das compras': number;
  'Compras': number;
  'Valor de conversão da compra': number;
  'Tipo de resultado': string;
  'Custo por resultado': number;
  'Resultados': number;
  'Taxa de Conversão (de finalização para compra)': number;
  'Finalizações de compra iniciadas': number;
  'Custo por finalização de compra iniciada': number;
  '% Taxa de Conversão (da página para compra)': number;
  'Visualizações da página de destino': number;
  'Custo por visualização da página de destino': number;
  'Connect Rate': number;
  'Taxa de visualizações da página de destino por cliques no link': number;
  'Cliques no link': number;
  'CTR (taxa de cliques no link)': number;
  'Impressões': number;
  'Frequência': number;
  'Alcance': number;
  'CPM (custo por 1.000 impressões)': number;
  'CPC (custo por clique no link)': number;
  'Cliques (todos)': number;
  'CTR (todos)': number;
  'CPC (todos)': number;
  'Início dos relatórios': string;
  'Término dos relatórios': string;
}

export interface ProcessedMetrics {
  totalSpend: number;
  totalRevenue: number;
  totalPurchases: number;
  totalImpressions: number;
  totalClicks: number;
  totalReach: number;
  totalLandingPageViews: number;
  roas: number;
  roi: number;
  cpa: number;
  ctr: number;
  cpm: number;
  cpc: number;
  conversionRate: number;
  activeCampaigns: number;
  pausedCampaigns: number;
  revenuePerClick: number;
  profitMargin: number;
  profit: number;
  frequency: number;
  costPerReach: number;
}

export interface CampaignData {
  campaign: string;
  status: string;
  spend: number;
  purchases: number;
  revenue: number;
  roas: number;
  cpa: number;
  ctr: number;
  impressions: number;
  clicks: number;
  landingPageViews: number;
  cpm: number;
  performance: 'Ótimo' | 'Bom' | 'Ruim';
}

export interface AdSetData {
  adSet: string;
  campaign: string;
  spend: number;
  impressions: number;
  clicks: number;
  ctr: number;
  cpc: number;
  purchases: number;
  roas: number;
}

export interface CreativeData {
  creative: string;
  spend: number;
  clicks: number;
  ctr: number;
  roas: number;
  performance: 'Ótimo' | 'Bom' | 'Ruim';
}

export interface Recommendation {
  type: 'Pausar Campanha' | 'Ajustar Orçamento' | 'Escalar Campanha';
  priority: 'Alta Prioridade' | 'Média Prioridade' | 'Baixa Prioridade';
  target: string;
  targetType: 'Campanha' | 'Conjunto de Anúncios' | 'Criativo';
  description: string;
  currentValue: number;
  targetValue: number;
  metric: string;
}

export interface TimelineData {
  date: string;
  spend: number;
  revenue: number;
}
