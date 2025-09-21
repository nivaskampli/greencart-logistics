"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { KPICards } from "@/components/kpi-cards"
import { DeliveryChart } from "@/components/delivery-chart"
import { FuelCostChart } from "@/components/fuel-cost-chart"
import { SimulationPanel } from "@/components/simulation-panel"
import { ManagementTabs } from "@/components/management-tabs"
import { Leaf, LogOut, Settings, BarChart3 } from "lucide-react"
import type { KPIData } from "@/lib/types"

export function Dashboard() {
  const { user, logout } = useAuth()
  const [kpiData, setKpiData] = useState<KPIData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadKPIData()
  }, [])

  const loadKPIData = async () => {
    try {
      const response = await fetch("/api/kpi")
      if (response.ok) {
        const data = await response.json()
        setKpiData(data)
      }
    } catch (error) {
      console.error("Failed to load KPI data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSimulationComplete = (newKpiData: KPIData) => {
    setKpiData(newKpiData)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-accent/20 p-2 rounded-lg">
                <Leaf className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h1 className="text-xl font-bold">GreenCart Logistics</h1>
                <p className="text-sm text-muted-foreground">Delivery Management Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium">{user?.name}</p>
                <Badge variant="secondary" className="text-xs">
                  {user?.role}
                </Badge>
              </div>
              <Button variant="outline" size="sm" onClick={logout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="simulation" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Simulation
            </TabsTrigger>
            <TabsTrigger value="management" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Management
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
              </div>
            ) : (
              <>
                {kpiData && <KPICards data={kpiData} />}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {kpiData && <DeliveryChart data={kpiData.onTimeVsLateDeliveries} />}
                  {kpiData && <FuelCostChart data={kpiData.fuelCostBreakdown} />}
                </div>
              </>
            )}
          </TabsContent>

          <TabsContent value="simulation">
            <SimulationPanel onSimulationComplete={handleSimulationComplete} />
          </TabsContent>

          <TabsContent value="management">
            <ManagementTabs />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
