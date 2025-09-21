"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DriversManagement } from "@/components/drivers-management"
import { RoutesManagement } from "@/components/routes-management"
import { OrdersManagement } from "@/components/orders-management"
import { SimulationHistory } from "@/components/simulation-history"
import { Users, Route, Package, History } from "lucide-react"

export function ManagementTabs() {
  return (
    <Tabs defaultValue="drivers" className="space-y-6">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="drivers" className="flex items-center gap-2">
          <Users className="h-4 w-4" />
          Drivers
        </TabsTrigger>
        <TabsTrigger value="routes" className="flex items-center gap-2">
          <Route className="h-4 w-4" />
          Routes
        </TabsTrigger>
        <TabsTrigger value="orders" className="flex items-center gap-2">
          <Package className="h-4 w-4" />
          Orders
        </TabsTrigger>
        <TabsTrigger value="history" className="flex items-center gap-2">
          <History className="h-4 w-4" />
          History
        </TabsTrigger>
      </TabsList>

      <TabsContent value="drivers">
        <DriversManagement />
      </TabsContent>

      <TabsContent value="routes">
        <RoutesManagement />
      </TabsContent>

      <TabsContent value="orders">
        <OrdersManagement />
      </TabsContent>

      <TabsContent value="history">
        <SimulationHistory />
      </TabsContent>
    </Tabs>
  )
}
