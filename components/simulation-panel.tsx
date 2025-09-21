"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Play, RotateCcw, Clock, Users, Gauge } from "lucide-react"
import type { KPIData } from "@/lib/types"

interface SimulationPanelProps {
  onSimulationComplete: (data: KPIData) => void
}

export function SimulationPanel({ onSimulationComplete }: SimulationPanelProps) {
  const [inputs, setInputs] = useState({
    availableDrivers: 3,
    routeStartTime: "09:00",
    maxHoursPerDriver: 8,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [lastResult, setLastResult] = useState<KPIData | null>(null)

  const handleInputChange = (field: string, value: string | number) => {
    setInputs((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const validateInputs = () => {
    if (inputs.availableDrivers < 1 || inputs.availableDrivers > 10) {
      return "Available drivers must be between 1 and 10"
    }
    if (inputs.maxHoursPerDriver < 1 || inputs.maxHoursPerDriver > 12) {
      return "Max hours per driver must be between 1 and 12"
    }
    if (!inputs.routeStartTime.match(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)) {
      return "Route start time must be in HH:MM format"
    }
    return null
  }

  const runSimulation = async () => {
    const validationError = validateInputs()
    if (validationError) {
      setError(validationError)
      return
    }

    setError("")
    setLoading(true)

    try {
      const response = await fetch("/api/simulation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(inputs),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Simulation failed")
      }

      const result = await response.json()
      setLastResult(result.kpiData)
      onSimulationComplete(result.kpiData)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Simulation failed")
    } finally {
      setLoading(false)
    }
  }

  const resetInputs = () => {
    setInputs({
      availableDrivers: 3,
      routeStartTime: "09:00",
      maxHoursPerDriver: 8,
    })
    setError("")
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Play className="h-5 w-5" />
            Delivery Simulation
          </CardTitle>
          <CardDescription>
            Experiment with staffing, schedules, and route allocations to optimize delivery operations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Simulation Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="drivers" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Available Drivers
              </Label>
              <Input
                id="drivers"
                type="number"
                min="1"
                max="10"
                value={inputs.availableDrivers}
                onChange={(e) => handleInputChange("availableDrivers", Number.parseInt(e.target.value) || 1)}
              />
              <p className="text-xs text-muted-foreground">Number of drivers to assign (1-10)</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="startTime" className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Route Start Time
              </Label>
              <Input
                id="startTime"
                type="time"
                value={inputs.routeStartTime}
                onChange={(e) => handleInputChange("routeStartTime", e.target.value)}
              />
              <p className="text-xs text-muted-foreground">When routes begin (HH:MM)</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxHours" className="flex items-center gap-2">
                <Gauge className="h-4 w-4" />
                Max Hours/Driver
              </Label>
              <Input
                id="maxHours"
                type="number"
                min="1"
                max="12"
                value={inputs.maxHoursPerDriver}
                onChange={(e) => handleInputChange("maxHoursPerDriver", Number.parseInt(e.target.value) || 8)}
              />
              <p className="text-xs text-muted-foreground">Maximum work hours per driver (1-12)</p>
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button onClick={runSimulation} disabled={loading} className="flex-1">
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Running Simulation...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Run Simulation
                </>
              )}
            </Button>
            <Button variant="outline" onClick={resetInputs}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Business Rules Information */}
      <Card>
        <CardHeader>
          <CardTitle>GreenCart Business Rules</CardTitle>
          <CardDescription>Understanding how the simulation calculates KPIs</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Badge variant="outline" className="mt-1">
                  1
                </Badge>
                <div>
                  <h4 className="font-medium">Late Delivery Penalty</h4>
                  <p className="text-sm text-muted-foreground">
                    ₹50 penalty if delivery time exceeds base route time + 10 minutes
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Badge variant="outline" className="mt-1">
                  2
                </Badge>
                <div>
                  <h4 className="font-medium">Driver Fatigue Rule</h4>
                  <p className="text-sm text-muted-foreground">
                    30% speed decrease next day if driver works {">"} 8 hours
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Badge variant="outline" className="mt-1">
                  3
                </Badge>
                <div>
                  <h4 className="font-medium">High-Value Bonus</h4>
                  <p className="text-sm text-muted-foreground">10% bonus for orders {">"} ₹1000 delivered on time</p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Badge variant="outline" className="mt-1">
                  4
                </Badge>
                <div>
                  <h4 className="font-medium">Fuel Cost Calculation</h4>
                  <p className="text-sm text-muted-foreground">₹5/km base + ₹2/km surcharge for high traffic routes</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Badge variant="outline" className="mt-1">
                  5
                </Badge>
                <div>
                  <h4 className="font-medium">Overall Profit</h4>
                  <p className="text-sm text-muted-foreground">Order value + bonuses - penalties - fuel costs</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Badge variant="outline" className="mt-1">
                  6
                </Badge>
                <div>
                  <h4 className="font-medium">Efficiency Score</h4>
                  <p className="text-sm text-muted-foreground">(On-time deliveries / Total deliveries) × 100</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Last Simulation Result */}
      {lastResult && (
        <Card>
          <CardHeader>
            <CardTitle>Latest Simulation Results</CardTitle>
            <CardDescription>KPIs from your most recent simulation run</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">₹{lastResult.totalProfit.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Total Profit</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{lastResult.efficiencyScore}%</div>
                <div className="text-sm text-muted-foreground">Efficiency</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {lastResult.onTimeVsLateDeliveries.onTime + lastResult.onTimeVsLateDeliveries.late}
                </div>
                <div className="text-sm text-muted-foreground">Total Deliveries</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">₹{lastResult.fuelCostBreakdown.total}</div>
                <div className="text-sm text-muted-foreground">Fuel Cost</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
