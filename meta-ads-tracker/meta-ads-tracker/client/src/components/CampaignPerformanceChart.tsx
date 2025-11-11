import { Card } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { CampaignData } from '@/types/facebook-ads';

interface CampaignPerformanceChartProps {
  data: CampaignData[];
}

export function CampaignPerformanceChart({ data }: CampaignPerformanceChartProps) {
  const chartData = data.slice(0, 5).map(campaign => ({
    name: campaign.campaign.length > 20 
      ? campaign.campaign.substring(0, 20) + '...' 
      : campaign.campaign,
    fullName: campaign.campaign,
    Investimento: campaign.spend,
    Receita: campaign.revenue
  }));

  return (
    <Card className="glass-card p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        Performance por Campanha
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.1)" />
          <XAxis 
            dataKey="name" 
            stroke="oklch(0.70 0.04 270)"
            style={{ fontSize: '11px' }}
            angle={-15}
            textAnchor="end"
            height={80}
          />
          <YAxis 
            stroke="oklch(0.70 0.04 270)"
            style={{ fontSize: '12px' }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'oklch(0.28 0.08 270)',
              border: '1px solid oklch(1 0 0 / 0.1)',
              borderRadius: '8px',
              color: 'oklch(0.98 0.01 270)'
            }}
            formatter={(value: number) => `R$ ${value.toFixed(2)}`}
            labelFormatter={(label, payload) => {
              if (payload && payload[0]) {
                return payload[0].payload.fullName;
              }
              return label;
            }}
          />
          <Legend 
            wrapperStyle={{
              paddingTop: '20px',
              fontSize: '14px'
            }}
          />
          <Bar 
            dataKey="Investimento" 
            fill="oklch(0.65 0.20 200)" 
            radius={[8, 8, 0, 0]}
          />
          <Bar 
            dataKey="Receita" 
            fill="oklch(0.60 0.22 150)" 
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
