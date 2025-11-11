import { useFacebookAdsData } from '@/hooks/useFacebookAdsData';
import { MetricCard } from '@/components/MetricCard';
import { CSVUploader } from '@/components/CSVUploader';
import { GoogleSheetsIntegration } from '@/components/GoogleSheetsIntegration';
import { DateRangeFilter } from '@/components/DateRangeFilter';
import { RecommendationsPanel } from '@/components/RecommendationsPanel';
import { TimelineChart } from '@/components/TimelineChart';
import { CampaignPerformanceChart } from '@/components/CampaignPerformanceChart';
import { SpendDistributionChart } from '@/components/SpendDistributionChart';
import { DetailedMetrics } from '@/components/DetailedMetrics';
import { DetailedTables } from '@/components/DetailedTables';
import {
  DollarSign,
  TrendingUp,
  ShoppingCart,
  Target,
  MousePointerClick,
  Wallet,
  TrendingDown,
  BarChart3
} from 'lucide-react';
import { APP_LOGO, APP_TITLE } from '@/const';

export default function Dashboard() {
  const {
    loading,
    metrics,
    campaignData,
    adSetData,
    creativeData,
    recommendations,
    timelineData,
    setDateRange,
    processUploadedFile
  } = useFacebookAdsData();

  const handleDateRangeChange = (start: Date | null, end: Date | null) => {
    setDateRange({ start, end });
  };

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-foreground">Carregando dados...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-xl bg-card/30">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold gradient-text">{APP_TITLE}</h1>
                <p className="text-sm text-muted-foreground">
                  Controle completo das suas campanhas e métricas de performance
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-8 space-y-8">
        {/* Upload e Filtro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CSVUploader onFileUpload={processUploadedFile} />
          <GoogleSheetsIntegration onDataSync={async (data) => {
            // Converter dados do Google Sheets para CSV e processar
            const Papa = await import('papaparse');
            const csv = Papa.unparse(data);
            const blob = new Blob([csv], { type: 'text/csv' });
            const file = new File([blob], 'google-sheets-data.csv', { type: 'text/csv' });
            await processUploadedFile(file);
          }} />
        </div>
        
        <div className="flex justify-end">
          <DateRangeFilter onDateRangeChange={handleDateRangeChange} />
        </div>

        {/* Métricas Principais */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-6">Métricas Principais</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard
              title="Investimento Total"
              value={`R$ ${metrics.totalSpend.toFixed(2)}`}
              subtitle={`${metrics.activeCampaigns} campanhas ativas`}
              icon={DollarSign}
              iconColor="oklch(0.65 0.20 200)"
            />
            <MetricCard
              title="ROAS Geral"
              value={`${metrics.roas.toFixed(2)}x`}
              subtitle="Retorno sobre investimento"
              icon={TrendingUp}
              iconColor="oklch(0.55 0.18 60)"
            />
            <MetricCard
              title="Total de Compras"
              value={metrics.totalPurchases}
              subtitle={`Receita: R$ ${metrics.totalRevenue.toFixed(2)}`}
              icon={ShoppingCart}
              iconColor="oklch(0.60 0.22 150)"
            />
            <MetricCard
              title="CPA Médio"
              value={`R$ ${metrics.cpa.toFixed(2)}`}
              subtitle="Custo por aquisição"
              icon={Target}
              iconColor="oklch(0.60 0.22 330)"
            />
            <MetricCard
              title="CTR Geral"
              value={`${metrics.ctr.toFixed(2)}%`}
              subtitle={`${metrics.totalClicks.toLocaleString('pt-BR')} cliques totais`}
              icon={MousePointerClick}
              iconColor="oklch(0.62 0.20 30)"
            />
            <MetricCard
              title="Receita Total"
              value={`R$ ${metrics.totalRevenue.toFixed(2)}`}
              subtitle={`${metrics.totalImpressions.toLocaleString('pt-BR')} impressões`}
              icon={Wallet}
              iconColor="oklch(0.58 0.20 280)"
            />
            <MetricCard
              title="ROI Geral"
              value={`${metrics.roi.toFixed(2)}%`}
              subtitle="Retorno sobre investimento geral"
              icon={metrics.roi >= 0 ? TrendingUp : TrendingDown}
              iconColor={metrics.roi >= 0 ? "oklch(0.60 0.22 150)" : "oklch(0.62 0.24 20)"}
            />
          </div>
        </section>

        {/* Recomendações */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-6">Ações Recomendadas</h2>
          <RecommendationsPanel recommendations={recommendations} />
        </section>

        {/* Visualizações */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-6">Visualizações</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <TimelineChart data={timelineData} />
            <CampaignPerformanceChart data={campaignData} />
          </div>
          <SpendDistributionChart data={campaignData} />
        </section>

        {/* Métricas Completas */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-6">Métricas Completas</h2>
          <DetailedMetrics metrics={metrics} />
        </section>

        {/* Análise Detalhada */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-6">Análise Detalhada</h2>
          <DetailedTables
            campaignData={campaignData}
            adSetData={adSetData}
            creativeData={creativeData}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 backdrop-blur-xl bg-card/30 py-6 mt-12">
        <div className="container text-center text-sm text-muted-foreground">
          <p>Dashboard Facebook Ads - Controle de Campanhas</p>
        </div>
      </footer>
    </div>
  );
}
