import { Card } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import type { CampaignData } from '@/types/facebook-ads';

interface SpendDistributionChartProps {
  data: CampaignData[];
}

const COLORS = [
  'oklch(0.65 0.20 200)',
  'oklch(0.55 0.18 60)',
  'oklch(0.60 0.22 150)',
  'oklch(0.60 0.22 330)',
  'oklch(0.62 0.20 30)'
];

export function SpendDistributionChart({ data }: SpendDistributionChartProps) {
  const chartData = data.map(campaign => ({
    name: campaign.campaign,
    value: campaign.spend
  }));

  const totalSpend = chartData.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className="glass-card p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        Distribuição de Investimento por Campanha
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => 
              `${name.length > 15 ? name.substring(0, 15) + '...' : name}: ${(percent * 100).toFixed(0)}%`
            }
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{
              backgroundColor: 'oklch(0.28 0.08 270)',
              border: '1px solid oklch(1 0 0 / 0.1)',
              borderRadius: '8px',
              color: 'oklch(0.98 0.01 270)'
            }}
            formatter={(value: number) => [
              `R$ ${value.toFixed(2)} (${((value / totalSpend) * 100).toFixed(1)}%)`,
              'Investimento'
            ]}
          />
          <Legend 
            wrapperStyle={{
              paddingTop: '20px',
              fontSize: '12px'
            }}
            formatter={(value) => value.length > 25 ? value.substring(0, 25) + '...' : value}
          />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}
