import { Card } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { TimelineData } from '@/types/facebook-ads';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface TimelineChartProps {
  data: TimelineData[];
}

export function TimelineChart({ data }: TimelineChartProps) {
  const formattedData = data.map(item => ({
    ...item,
    dateFormatted: format(new Date(item.date), 'dd/MM', { locale: ptBR })
  }));

  return (
    <Card className="glass-card p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        Evolução Temporal de Investimento
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={formattedData}>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.1)" />
          <XAxis 
            dataKey="dateFormatted" 
            stroke="oklch(0.70 0.04 270)"
            style={{ fontSize: '12px' }}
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
          />
          <Legend 
            wrapperStyle={{
              paddingTop: '20px',
              fontSize: '14px'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="spend" 
            stroke="oklch(0.65 0.20 200)" 
            strokeWidth={3}
            name="Investimento"
            dot={{ fill: 'oklch(0.65 0.20 200)', r: 5 }}
          />
          <Line 
            type="monotone" 
            dataKey="revenue" 
            stroke="oklch(0.60 0.22 150)" 
            strokeWidth={3}
            name="Receita"
            dot={{ fill: 'oklch(0.60 0.22 150)', r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
