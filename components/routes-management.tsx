"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Plus, Edit, Trash2, Route } from "lucide-react"
import type { Route as RouteType } from "@/lib/types"

export function RoutesManagement() {
  const [routes, setRoutes] = useState<RouteType[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingRoute, setEditingRoute] = useState<RouteType | null>(null)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    routeId: "",
    distanceKm: 0,
    trafficLevel: "Low" as "Low" | "Medium" | "High",
    baseTimeMinutes: 0,
  })

  useEffect(() => {
    loadRoutes()
  }, [])

  const loadRoutes = async () => {
    try {
      const response = await fetch("/api/routes")
      if (response.ok) {
        const data = await response.json()
        setRoutes(data.routes)
      }
    } catch (error) {
      console.error("Failed to load routes:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    try {
      const url = editingRoute ? `/api/routes/${editingRoute.id}` : "/api/routes"
      const method = editingRoute ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        await loadRoutes()
        setDialogOpen(false)
        resetForm()
      } else {
        const errorData = await response.json()
        setError(errorData.error || "Operation failed")
      }
    } catch (error) {
      setError("Operation failed")
    }
  }

  const handleEdit = (route: RouteType) => {
    setEditingRoute(route)
    setFormData({
      routeId: route.routeId,
      distanceKm: route.distanceKm,
      trafficLevel: route.trafficLevel,
      baseTimeMinutes: route.baseTimeMinutes,
    })
    setDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this route?")) return

    try {
      const response = await fetch(`/api/routes/${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        await loadRoutes()
      } else {
        const errorData = await response.json()
        setError(errorData.error || "Delete failed")
      }
    } catch (error) {
      setError("Delete failed")
    }
  }

  const resetForm = () => {
    setFormData({
      routeId: "",
      distanceKm: 0,
      trafficLevel: "Low",
      baseTimeMinutes: 0,
    })
    setEditingRoute(null)
    setError("")
  }

  const openAddDialog = () => {
    resetForm()
    setDialogOpen(true)
  }

  const getTrafficBadgeVariant = (level: string) => {
    switch (level) {
      case "Low":
        return "default"
      case "Medium":
        return "secondary"
      case "High":
        return "destructive"
      default:
        return "secondary"
    }
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-accent"></div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Route className="h-5 w-5" />
              Routes Management
            </CardTitle>
            <CardDescription>Manage delivery routes and traffic conditions</CardDescription>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={openAddDialog}>
                <Plus className="h-4 w-4 mr-2" />
                Add Route
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingRoute ? "Edit Route" : "Add New Route"}</DialogTitle>
                <DialogDescription>
                  {editingRoute ? "Update route information" : "Add a new delivery route to the system"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="routeId">Route ID</Label>
                  <Input
                    id="routeId"
                    value={formData.routeId}
                    onChange={(e) => setFormData({ ...formData, routeId: e.target.value })}
                    placeholder="e.g., R001"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="distance">Distance (km)</Label>
                    <Input
                      id="distance"
                      type="number"
                      min="1"
                      step="0.1"
                      value={formData.distanceKm}
                      onChange={(e) => setFormData({ ...formData, distanceKm: Number.parseFloat(e.target.value) || 0 })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="baseTime">Base Time (minutes)</Label>
                    <Input
                      id="baseTime"
                      type="number"
                      min="1"
                      value={formData.baseTimeMinutes}
                      onChange={(e) =>
                        setFormData({ ...formData, baseTimeMinutes: Number.parseInt(e.target.value) || 0 })
                      }
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="traffic">Traffic Level</Label>
                  <Select
                    value={formData.trafficLevel}
                    onValueChange={(value: "Low" | "Medium" | "High") =>
                      setFormData({ ...formData, trafficLevel: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Low">Low</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
                <div className="flex gap-2">
                  <Button type="submit" className="flex-1">
                    {editingRoute ? "Update Route" : "Add Route"}
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Route ID</TableHead>
              <TableHead>Distance</TableHead>
              <TableHead>Base Time</TableHead>
              <TableHead>Traffic Level</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {routes.map((route) => (
              <TableRow key={route.id}>
                <TableCell className="font-medium">{route.routeId}</TableCell>
                <TableCell>{route.distanceKm} km</TableCell>
                <TableCell>{route.baseTimeMinutes} min</TableCell>
                <TableCell>
                  <Badge variant={getTrafficBadgeVariant(route.trafficLevel)}>{route.trafficLevel}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleEdit(route)}>
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDelete(route.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
