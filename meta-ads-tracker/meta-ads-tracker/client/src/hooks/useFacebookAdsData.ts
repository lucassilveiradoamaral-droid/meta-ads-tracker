import { useState, useEffect, useMemo } from 'react';
import Papa from 'papaparse';
import type {
  FacebookAdsRow,
  ProcessedMetrics,
  CampaignData,
  AdSetData,
  CreativeData,
  Recommendation,
  TimelineData
} from '@/types/facebook-ads';

export function useFacebookAdsData() {
  const [rawData, setRawData] = useState<FacebookAdsRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState<{ start: Date | null; end: Date | null }>({
    start: null,
    end: null
  });

  // Carregar dados do CSV
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch('/sample-data.csv');
        const csvText = await response.text();
        
        Papa.parse<FacebookAdsRow>(csvText, {
          header: true,
          dynamicTyping: true,
          skipEmptyLines: true,
          complete: (results) => {
            setRawData(results.data);
            setLoading(false);
          },
          error: (error: Error) => {
            console.error('Erro ao processar CSV:', error);
            setLoading(false);
          }
        });
      } catch (error) {
        console.error('Erro ao carregar CSV:', error);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Processar dados do upload
  const processUploadedFile = (file: File) => {
    return new Promise<void>((resolve, reject) => {
      Papa.parse<FacebookAdsRow>(file, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
          setRawData(results.data);
          localStorage.setItem('facebookAdsData', JSON.stringify(results.data));
          resolve();
        },
        error: (error) => {
          console.error('Erro ao processar arquivo:', error);
          reject(error);
        }
      });
    });
  };

  // Filtrar dados por data
  const filteredData = useMemo(() => {
    if (!dateRange.start || !dateRange.end) return rawData;
    
    return rawData.filter(row => {
      const rowDate = new Date(row.Dia);
      return rowDate >= dateRange.start! && rowDate <= dateRange.end!;
    });
  }, [rawData, dateRange]);

  // Calcular métricas principais
  const metrics = useMemo((): ProcessedMetrics => {
    const totalSpend = filteredData.reduce((sum, row) => sum + (row['Valor usado (BRL)'] || 0), 0);
    const totalRevenue = filteredData.reduce((sum, row) => sum + (row['Valor de conversão da compra'] || 0), 0);
    const totalPurchases = filteredData.reduce((sum, row) => sum + (row['Compras'] || 0), 0);
    const totalImpressions = filteredData.reduce((sum, row) => sum + (row['Impressões'] || 0), 0);
    const totalClicks = filteredData.reduce((sum, row) => sum + (row['Cliques no link'] || 0), 0);
    const totalReach = filteredData.reduce((sum, row) => sum + (row['Alcance'] || 0), 0);
    const totalLandingPageViews = filteredData.reduce((sum, row) => sum + (row['Visualizações da página de destino'] || 0), 0);

    const roas = totalSpend > 0 ? totalRevenue / totalSpend : 0;
    const roi = totalSpend > 0 ? ((totalRevenue - totalSpend) / totalSpend) * 100 : 0;
    const cpa = totalPurchases > 0 ? totalSpend / totalPurchases : 0;
    const ctr = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;
    const cpm = totalImpressions > 0 ? (totalSpend / totalImpressions) * 1000 : 0;
    const cpc = totalClicks > 0 ? totalSpend / totalClicks : 0;
    const conversionRate = totalClicks > 0 ? (totalPurchases / totalClicks) * 100 : 0;

    // Contar campanhas únicas
    const campaigns = new Map<string, string>();
    filteredData.forEach(row => {
      campaigns.set(row['Nome da campanha'], row['Status de veiculação']);
    });

    const activeCampaigns = Array.from(campaigns.values()).filter(status => status === 'active').length;
    const pausedCampaigns = Array.from(campaigns.values()).filter(status => status !== 'active').length;

    const revenuePerClick = totalClicks > 0 ? totalRevenue / totalClicks : 0;
    const profit = totalRevenue - totalSpend;
    const profitMargin = totalRevenue > 0 ? (profit / totalRevenue) * 100 : 0;

    const totalFrequency = filteredData.reduce((sum, row) => sum + (row['Frequência'] || 0), 0);
    const frequency = filteredData.length > 0 ? totalFrequency / filteredData.length : 0;

    const costPerReach = totalReach > 0 ? totalSpend / totalReach : 0;

    return {
      totalSpend,
      totalRevenue,
      totalPurchases,
      totalImpressions,
      totalClicks,
      totalReach,
      totalLandingPageViews,
      roas,
      roi,
      cpa,
      ctr,
      cpm,
      cpc,
      conversionRate,
      activeCampaigns,
      pausedCampaigns,
      revenuePerClick,
      profitMargin,
      profit,
      frequency,
      costPerReach
    };
  }, [filteredData]);

  // Agregar dados por campanha
  const campaignData = useMemo((): CampaignData[] => {
    const campaignMap = new Map<string, CampaignData>();

    filteredData.forEach(row => {
      const campaign = row['Nome da campanha'];
      if (!campaignMap.has(campaign)) {
        campaignMap.set(campaign, {
          campaign,
          status: row['Status de veiculação'] === 'active' ? 'Ativo' : 'Pausado',
          spend: 0,
          purchases: 0,
          revenue: 0,
          roas: 0,
          cpa: 0,
          ctr: 0,
          impressions: 0,
          clicks: 0,
          landingPageViews: 0,
          cpm: 0,
          performance: 'Ruim'
        });
      }

      const data = campaignMap.get(campaign)!;
      data.spend += row['Valor usado (BRL)'] || 0;
      data.purchases += row['Compras'] || 0;
      data.revenue += row['Valor de conversão da compra'] || 0;
      data.impressions += row['Impressões'] || 0;
      data.clicks += row['Cliques no link'] || 0;
      data.landingPageViews += row['Visualizações da página de destino'] || 0;
    });

    // Calcular métricas derivadas
    campaignMap.forEach(data => {
      data.roas = data.spend > 0 ? data.revenue / data.spend : 0;
      data.cpa = data.purchases > 0 ? data.spend / data.purchases : 0;
      data.ctr = data.impressions > 0 ? (data.clicks / data.impressions) * 100 : 0;
      data.cpm = data.impressions > 0 ? (data.spend / data.impressions) * 1000 : 0;
      
      // Determinar performance
      if (data.roas >= 2) {
        data.performance = 'Ótimo';
      } else if (data.roas >= 1) {
        data.performance = 'Bom';
      } else {
        data.performance = 'Ruim';
      }
    });

    return Array.from(campaignMap.values()).sort((a, b) => b.spend - a.spend);
  }, [filteredData]);

  // Agregar dados por conjunto de anúncios
  const adSetData = useMemo((): AdSetData[] => {
    const adSetMap = new Map<string, AdSetData>();

    filteredData.forEach(row => {
      const adSet = row['Nome do conjunto de anúncios'];
      if (!adSetMap.has(adSet)) {
        adSetMap.set(adSet, {
          adSet,
          campaign: row['Nome da campanha'],
          spend: 0,
          impressions: 0,
          clicks: 0,
          ctr: 0,
          cpc: 0,
          purchases: 0,
          roas: 0
        });
      }

      const data = adSetMap.get(adSet)!;
      data.spend += row['Valor usado (BRL)'] || 0;
      data.impressions += row['Impressões'] || 0;
      data.clicks += row['Cliques no link'] || 0;
      data.purchases += row['Compras'] || 0;
    });

    // Calcular métricas derivadas
    adSetMap.forEach(data => {
      data.ctr = data.impressions > 0 ? (data.clicks / data.impressions) * 100 : 0;
      data.cpc = data.clicks > 0 ? data.spend / data.clicks : 0;
      
      // Calcular ROAS baseado na receita da campanha
      const campaignRevenue = campaignData.find(c => c.campaign === data.campaign)?.revenue || 0;
      const campaignSpend = campaignData.find(c => c.campaign === data.campaign)?.spend || 0;
      const revenueRatio = campaignSpend > 0 ? data.spend / campaignSpend : 0;
      const estimatedRevenue = campaignRevenue * revenueRatio;
      data.roas = data.spend > 0 ? estimatedRevenue / data.spend : 0;
    });

    return Array.from(adSetMap.values()).sort((a, b) => b.spend - a.spend);
  }, [filteredData, campaignData]);

  // Agregar dados por criativo
  const creativeData = useMemo((): CreativeData[] => {
    const creativeMap = new Map<string, CreativeData>();

    filteredData.forEach(row => {
      const creative = row['Nome do anúncio'];
      if (!creativeMap.has(creative)) {
        creativeMap.set(creative, {
          creative,
          spend: 0,
          clicks: 0,
          ctr: 0,
          roas: 0,
          performance: 'Ruim'
        });
      }

      const data = creativeMap.get(creative)!;
      data.spend += row['Valor usado (BRL)'] || 0;
      data.clicks += row['Cliques no link'] || 0;
      
      const impressions = row['Impressões'] || 0;
      const clicks = row['Cliques no link'] || 0;
      data.ctr += impressions > 0 ? (clicks / impressions) * 100 : 0;
    });

    // Calcular métricas derivadas
    creativeMap.forEach(data => {
      // Estimar ROAS baseado no investimento proporcional
      const totalCreativeSpend = Array.from(creativeMap.values()).reduce((sum, c) => sum + c.spend, 0);
      const spendRatio = totalCreativeSpend > 0 ? data.spend / totalCreativeSpend : 0;
      data.roas = metrics.totalRevenue > 0 && data.spend > 0 
        ? (metrics.totalRevenue * spendRatio) / data.spend 
        : 0;

      // Determinar performance
      if (data.roas >= 2) {
        data.performance = 'Ótimo';
      } else if (data.roas >= 1) {
        data.performance = 'Bom';
      } else {
        data.performance = 'Ruim';
      }
    });

    return Array.from(creativeMap.values()).sort((a, b) => b.spend - a.spend);
  }, [filteredData, metrics]);

  // Gerar recomendações
  const recommendations = useMemo((): Recommendation[] => {
    const recs: Recommendation[] = [];

    // Campanhas com ROAS baixo
    campaignData.forEach(campaign => {
      if (campaign.roas < 1 && campaign.roas > 0) {
        recs.push({
          type: 'Pausar Campanha',
          priority: 'Alta Prioridade',
          target: campaign.campaign,
          targetType: 'Campanha',
          description: `Pause a campanha "${campaign.campaign}" - ROAS baixo (${campaign.roas.toFixed(2)}x)`,
          currentValue: campaign.roas,
          targetValue: 1.0,
          metric: 'ROAS'
        });
      }
    });

    // Conjuntos com CPA alto
    const targetCPA = 50; // Meta de CPA
    adSetData.forEach(adSet => {
      const cpa = adSet.purchases > 0 ? adSet.spend / adSet.purchases : 0;
      if (cpa > targetCPA && adSet.purchases > 0) {
        recs.push({
          type: 'Ajustar Orçamento',
          priority: 'Média Prioridade',
          target: adSet.adSet,
          targetType: 'Conjunto de Anúncios',
          description: `Ajuste o orçamento do conjunto "${adSet.adSet}" - CPA alto (R$ ${cpa.toFixed(2)})`,
          currentValue: cpa,
          targetValue: targetCPA,
          metric: 'CPA'
        });
      }
    });

    return recs;
  }, [campaignData, adSetData]);

  // Dados de timeline
  const timelineData = useMemo((): TimelineData[] => {
    const timelineMap = new Map<string, TimelineData>();

    filteredData.forEach(row => {
      const date = row['Dia'];
      if (!timelineMap.has(date)) {
        timelineMap.set(date, {
          date,
          spend: 0,
          revenue: 0
        });
      }

      const data = timelineMap.get(date)!;
      data.spend += row['Valor usado (BRL)'] || 0;
      data.revenue += row['Valor de conversão da compra'] || 0;
    });

    return Array.from(timelineMap.values()).sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }, [filteredData]);

  return {
    loading,
    metrics,
    campaignData,
    adSetData,
    creativeData,
    recommendations,
    timelineData,
    dateRange,
    setDateRange,
    processUploadedFile
  };
}
