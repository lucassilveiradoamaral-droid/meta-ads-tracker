import { Card } from '@/components/ui/card';
import type { CampaignData, AdSetData, CreativeData } from '@/types/facebook-ads';

interface DetailedTablesProps {
  campaignData: CampaignData[];
  adSetData: AdSetData[];
  creativeData: CreativeData[];
}

export function DetailedTables({ campaignData, adSetData, creativeData }: DetailedTablesProps) {
  const formatCurrency = (value: number) => `R$ ${value.toFixed(2)}`;
  const formatPercent = (value: number) => `${value.toFixed(2)}%`;
  const formatNumber = (value: number) => value.toLocaleString('pt-BR');

  const getPerformanceBadge = (performance: string) => {
    const colors = {
      'Ótimo': 'oklch(0.55 0.18 160)',
      'Bom': 'oklch(0.65 0.20 80)',
      'Ruim': 'oklch(0.60 0.24 27)'
    };
    const color = colors[performance as keyof typeof colors];
    
    return (
      <span 
        className="px-2 py-1 rounded text-xs font-semibold"
        style={{ 
          backgroundColor: `${color}20`,
          color: color
        }}
      >
        {performance}
      </span>
    );
  };

  return (
    <div className="space-y-8">
      {/* Tabela de Conjuntos de Anúncios */}
      <Card className="glass-card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Análise Detalhada por Conjunto de Anúncios
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Conjunto de Anúncios</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Campanha</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Investimento</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Impressões</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Cliques</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">CTR</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">CPC</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Compras</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">ROAS</th>
              </tr>
            </thead>
            <tbody>
              {adSetData.map((adSet, index) => (
                <tr key={index} className="border-b border-border/50 hover:bg-card/50">
                  <td className="py-3 px-4 text-sm text-foreground">{adSet.adSet}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">{adSet.campaign}</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatCurrency(adSet.spend)}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground">
                    {formatNumber(adSet.impressions)}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground">
                    {formatNumber(adSet.clicks)}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground">
                    {formatPercent(adSet.ctr)}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground">
                    {formatCurrency(adSet.cpc)}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground">
                    {adSet.purchases}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-semibold">
                    {adSet.roas > 0 ? `${adSet.roas.toFixed(2)}x` : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Tabela de Campanhas */}
      <Card className="glass-card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Análise Detalhada de Campanhas
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Campanha</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-foreground">Status</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-foreground">Performance</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Investimento</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Compras</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">ROAS</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">CPA</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">CTR</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Vis. Página Destino</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">CPM</th>
              </tr>
            </thead>
            <tbody>
              {campaignData.map((campaign, index) => (
                <tr key={index} className="border-b border-border/50 hover:bg-card/50">
                  <td className="py-3 px-4 text-sm text-foreground">{campaign.campaign}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      campaign.status === 'Ativo' 
                        ? 'bg-green-500/20 text-green-500' 
                        : 'bg-gray-500/20 text-gray-400'
                    }`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    {getPerformanceBadge(campaign.performance)}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatCurrency(campaign.spend)}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground">
                    {campaign.purchases}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-semibold">
                    {campaign.roas > 0 ? `${campaign.roas.toFixed(2)}x` : '-'}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground">
                    {campaign.cpa > 0 ? formatCurrency(campaign.cpa) : '-'}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground">
                    {formatPercent(campaign.ctr)}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground">
                    {formatNumber(campaign.landingPageViews)}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground">
                    {formatCurrency(campaign.cpm)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Tabela de Criativos */}
      <Card className="glass-card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Performance de Criativos
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Criativo</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-foreground">Performance</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Investimento</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Cliques</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">CTR</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">ROAS</th>
              </tr>
            </thead>
            <tbody>
              {creativeData.map((creative, index) => (
                <tr key={index} className="border-b border-border/50 hover:bg-card/50">
                  <td className="py-3 px-4 text-sm text-foreground">{creative.creative}</td>
                  <td className="py-3 px-4 text-center">
                    {getPerformanceBadge(creative.performance)}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatCurrency(creative.spend)}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground">
                    {formatNumber(creative.clicks)}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground">
                    {formatPercent(creative.ctr)}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-semibold">
                    {creative.roas > 0 ? `${creative.roas.toFixed(2)}x` : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
