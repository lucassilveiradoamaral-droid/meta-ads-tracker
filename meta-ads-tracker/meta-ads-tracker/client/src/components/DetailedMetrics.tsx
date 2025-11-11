import { Card } from '@/components/ui/card';
import type { ProcessedMetrics } from '@/types/facebook-ads';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface DetailedMetricsProps {
  metrics: ProcessedMetrics;
}

export function DetailedMetrics({ metrics }: DetailedMetricsProps) {
  const formatCurrency = (value: number) => `R$ ${value.toFixed(2)}`;
  const formatPercent = (value: number) => `${value.toFixed(2)}%`;
  const formatNumber = (value: number) => value.toLocaleString('pt-BR');

  const getStatusIcon = (value: number, threshold: number, higherIsBetter: boolean = true) => {
    const isGood = higherIsBetter ? value >= threshold : value <= threshold;
    return isGood ? (
      <TrendingUp className="w-4 h-4 text-green-500" />
    ) : (
      <TrendingDown className="w-4 h-4 text-red-500" />
    );
  };

  return (
    <Card className="glass-card p-6">
      <h2 className="text-xl font-bold text-foreground mb-6">Métricas Completas</h2>
      
      <div className="space-y-8">
        {/* Funil de Conversão */}
        <div>
          <h3 className="text-lg font-semibold text-primary mb-4">Funil de Conversão</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Métrica</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Valor</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">Impressões</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatNumber(metrics.totalImpressions)}
                  </td>
                  <td className="py-3 px-4 text-center"></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">Cliques</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatNumber(metrics.totalClicks)}
                  </td>
                  <td className="py-3 px-4 text-center"></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">Taxa de Cliques (CTR)</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatPercent(metrics.ctr)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {getStatusIcon(metrics.ctr, 2)}
                  </td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">Visualizações de Página</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatNumber(metrics.totalLandingPageViews)}
                  </td>
                  <td className="py-3 px-4 text-center"></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">Compras</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatNumber(metrics.totalPurchases)}
                  </td>
                  <td className="py-3 px-4 text-center"></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">Taxa de Conversão</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatPercent(metrics.conversionRate)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {getStatusIcon(metrics.conversionRate, 1)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Custos e Eficiência */}
        <div>
          <h3 className="text-lg font-semibold text-primary mb-4">Custos e Eficiência</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Métrica</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Valor</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">Investimento Total</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatCurrency(metrics.totalSpend)}
                  </td>
                  <td className="py-3 px-4 text-center"></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">CPM (Custo por 1000 Impressões)</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatCurrency(metrics.cpm)}
                  </td>
                  <td className="py-3 px-4 text-center"></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">CPC (Custo por Clique)</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatCurrency(metrics.cpc)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {getStatusIcon(metrics.cpc, 5, false)}
                  </td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">CPA (Custo por Aquisição)</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatCurrency(metrics.cpa)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {getStatusIcon(metrics.cpa, 50, false)}
                  </td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">Frequência Média</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {metrics.frequency.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-center"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Receita e Retorno */}
        <div>
          <h3 className="text-lg font-semibold text-primary mb-4">Receita e Retorno</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Métrica</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Valor</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">Receita Total</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatCurrency(metrics.totalRevenue)}
                  </td>
                  <td className="py-3 px-4 text-center"></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">ROAS (Retorno sobre Investimento em Publicidade)</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {metrics.roas.toFixed(2)}x
                  </td>
                  <td className="py-3 px-4 text-center">
                    {getStatusIcon(metrics.roas, 1)}
                  </td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">ROI (Retorno sobre Investimento)</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatPercent(metrics.roi)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {getStatusIcon(metrics.roi, 0)}
                  </td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">Receita por Clique</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatCurrency(metrics.revenuePerClick)}
                  </td>
                  <td className="py-3 px-4 text-center"></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">Margem de Lucro</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatPercent(metrics.profitMargin)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {getStatusIcon(metrics.profitMargin, 0)}
                  </td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">Lucro/Prejuízo</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatCurrency(metrics.profit)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {getStatusIcon(metrics.profit, 0)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Alcance e Engajamento */}
        <div>
          <h3 className="text-lg font-semibold text-primary mb-4">Alcance e Engajamento</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Métrica</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">Valor</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">Alcance Total</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatNumber(metrics.totalReach)}
                  </td>
                  <td className="py-3 px-4 text-center"></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">Campanhas Ativas</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {metrics.activeCampaigns}
                  </td>
                  <td className="py-3 px-4 text-center"></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">Campanhas Pausadas</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {metrics.pausedCampaigns}
                  </td>
                  <td className="py-3 px-4 text-center"></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-sm text-foreground">Custo por Alcance</td>
                  <td className="py-3 px-4 text-sm text-right text-foreground font-medium">
                    {formatCurrency(metrics.costPerReach)}
                  </td>
                  <td className="py-3 px-4 text-center"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Card>
  );
}
