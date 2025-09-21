"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"

interface FuelCostChartProps {
  data: {
    baseCost: number
    trafficSurcharge: number
    total: number
  }
}

export function FuelCostChart({ data }: FuelCostChartProps) {
  const chartData = [
    {
      name: "Base Cost",
      value: data.baseCost,
      fill: "hsl(var(--chart-2))",
    },
    {
      name: "Traffic Surcharge",
      value: data.trafficSurcharge,
      fill: "hsl(var(--chart-3))",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Fuel Cost Breakdown</CardTitle>
        <CardDescription>Base cost vs Traffic surcharge (₹)</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            baseCost: {
              label: "Base Cost",
              color: "hsl(var(--chart-2))",
            },
            trafficSurcharge: {
              label: "Traffic Surcharge",
              color: "hsl(var(--chart-3))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="value" fill="var(--color-chart-2)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
