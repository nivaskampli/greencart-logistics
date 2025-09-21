"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts"

interface DeliveryChartProps {
  data: {
    onTime: number
    late: number
  }
}

export function DeliveryChart({ data }: DeliveryChartProps) {
  const chartData = [
    {
      name: "On-time Deliveries",
      value: data.onTime,
      color: "hsl(var(--chart-1))",
    },
    {
      name: "Late Deliveries",
      value: data.late,
      color: "hsl(var(--chart-4))",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Delivery Performance</CardTitle>
        <CardDescription>On-time vs Late Deliveries</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            onTime: {
              label: "On-time",
              color: "hsl(var(--chart-1))",
            },
            late: {
              label: "Late",
              color: "hsl(var(--chart-4))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
