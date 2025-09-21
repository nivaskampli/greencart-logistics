"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { History, TrendingUp, TrendingDown } from "lucide-react"
import type { SimulationResult } from "@/lib/types"

export function SimulationHistory() {
  const [history, setHistory] = useState<SimulationResult[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = async () => {
    try {
      const response = await fetch("/api/simulation/history")
      if (response.ok) {
        const data = await response.json()
        setHistory(data.results)
      }
    } catch (error) {
      console.error("Failed to load simulation history:", error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleString()
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Simulation History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-accent"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="h-5 w-5" />
          Simulation History
        </CardTitle>
        <CardDescription>Past simulation results and performance trends</CardDescription>
      </CardHeader>
      <CardContent>
        {history.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <History className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No simulation history available</p>
            <p className="text-sm">Run your first simulation to see results here</p>
          </div>
        ) : (
          <ScrollArea className="h-[400px]">
            <div className="space-y-4">
              {history.map((result) => (
                <div key={result.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">{formatDate(result.createdAt)}</div>
                    <Badge variant={result.efficiencyScore >= 80 ? "default" : "secondary"}>
                      {result.efficiencyScore}% Efficiency
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <div className="font-medium flex items-center gap-1">
                        {result.totalProfit > 0 ? (
                          <TrendingUp className="h-3 w-3 text-green-500" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-red-500" />
                        )}
                        ₹{result.totalProfit.toLocaleString()}
                      </div>
                      <div className="text-muted-foreground">Profit</div>
                    </div>
                    <div>
                      <div className="font-medium">{result.totalDeliveries}</div>
                      <div className="text-muted-foreground">Deliveries</div>
                    </div>
                    <div>
                      <div className="font-medium">{result.onTimeDeliveries}</div>
                      <div className="text-muted-foreground">On-time</div>
                    </div>
                    <div>
                      <div className="font-medium">₹{result.fuelCostBreakdown.totalFuelCost}</div>
                      <div className="text-muted-foreground">Fuel Cost</div>
                    </div>
                  </div>

                  <div className="text-xs text-muted-foreground border-t pt-2">
                    <span>
                      {result.simulationInputs.availableDrivers} drivers, {result.simulationInputs.maxHoursPerDriver}h
                      max, start {result.simulationInputs.routeStartTime}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  )
}
