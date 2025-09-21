"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, Target, Truck, Fuel } from "lucide-react"
import type { KPIData } from "@/lib/types"

interface KPICardsProps {
  data: KPIData
}

export function KPICards({ data }: KPICardsProps) {
  const totalDeliveries = data.onTimeVsLateDeliveries.onTime + data.onTimeVsLateDeliveries.late

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Profit */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Profit</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">₹{data.totalProfit.toLocaleString()}</div>
          <div className="flex items-center text-xs text-muted-foreground">
            {data.totalProfit > 0 ? (
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
            ) : (
              <TrendingDown className="h-3 w-3 mr-1 text-red-500" />
            )}
            Current simulation period
          </div>
        </CardContent>
      </Card>

      {/* Efficiency Score */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Efficiency Score</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{data.efficiencyScore}%</div>
          <div className="flex items-center text-xs text-muted-foreground">
            {data.efficiencyScore >= 80 ? (
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
            ) : (
              <TrendingDown className="h-3 w-3 mr-1 text-red-500" />
            )}
            On-time delivery rate
          </div>
        </CardContent>
      </Card>

      {/* Total Deliveries */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Deliveries</CardTitle>
          <Truck className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalDeliveries}</div>
          <div className="text-xs text-muted-foreground">
            {data.onTimeVsLateDeliveries.onTime} on-time, {data.onTimeVsLateDeliveries.late} late
          </div>
        </CardContent>
      </Card>

      {/* Fuel Cost */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Fuel Cost</CardTitle>
          <Fuel className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">₹{data.fuelCostBreakdown.total.toLocaleString()}</div>
          <div className="text-xs text-muted-foreground">
            ₹{data.fuelCostBreakdown.trafficSurcharge} traffic surcharge
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
