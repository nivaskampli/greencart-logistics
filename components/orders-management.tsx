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
import { Plus, Edit, Trash2, Package } from "lucide-react"
import type { Order, Route } from "@/lib/types"

export function OrdersManagement() {
  const [orders, setOrders] = useState<Order[]>([])
  const [routes, setRoutes] = useState<Route[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingOrder, setEditingOrder] = useState<Order | null>(null)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    orderId: "",
    valueRs: 0,
    assignedRouteId: "",
    deliveryTimestamp: "",
    isDelivered: false,
  })

  useEffect(() => {
    loadOrders()
    loadRoutes()
  }, [])

  const loadOrders = async () => {
    try {
      const response = await fetch("/api/orders")
      if (response.ok) {
        const data = await response.json()
        setOrders(data.orders)
      }
    } catch (error) {
      console.error("Failed to load orders:", error)
    } finally {
      setLoading(false)
    }
  }

  const loadRoutes = async () => {
    try {
      const response = await fetch("/api/routes")
      if (response.ok) {
        const data = await response.json()
        setRoutes(data.routes)
      }
    } catch (error) {
      console.error("Failed to load routes:", error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    try {
      const url = editingOrder ? `/api/orders/${editingOrder.id}` : "/api/orders"
      const method = editingOrder ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          deliveryTimestamp: new Date(formData.deliveryTimestamp).toISOString(),
        }),
      })

      if (response.ok) {
        await loadOrders()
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

  const handleEdit = (order: Order) => {
    setEditingOrder(order)
    setFormData({
      orderId: order.orderId,
      valueRs: order.valueRs,
      assignedRouteId: order.assignedRouteId,
      deliveryTimestamp: new Date(order.deliveryTimestamp).toISOString().slice(0, 16),
      isDelivered: order.isDelivered,
    })
    setDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this order?")) return

    try {
      const response = await fetch(`/api/orders/${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        await loadOrders()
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
      orderId: "",
      valueRs: 0,
      assignedRouteId: "",
      deliveryTimestamp: "",
      isDelivered: false,
    })
    setEditingOrder(null)
    setError("")
  }

  const openAddDialog = () => {
    resetForm()
    setDialogOpen(true)
  }

  const getRouteById = (id: string) => {
    return routes.find((route) => route.id === id)
  }

  const formatDateTime = (date: Date) => {
    return new Date(date).toLocaleString()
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
              <Package className="h-5 w-5" />
              Orders Management
            </CardTitle>
            <CardDescription>Manage delivery orders and their assignments</CardDescription>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={openAddDialog}>
                <Plus className="h-4 w-4 mr-2" />
                Add Order
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingOrder ? "Edit Order" : "Add New Order"}</DialogTitle>
                <DialogDescription>
                  {editingOrder ? "Update order information" : "Add a new delivery order to the system"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="orderId">Order ID</Label>
                  <Input
                    id="orderId"
                    value={formData.orderId}
                    onChange={(e) => setFormData({ ...formData, orderId: e.target.value })}
                    placeholder="e.g., ORD001"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="value">Order Value (₹)</Label>
                    <Input
                      id="value"
                      type="number"
                      min="1"
                      value={formData.valueRs}
                      onChange={(e) => setFormData({ ...formData, valueRs: Number.parseInt(e.target.value) || 0 })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="route">Assigned Route</Label>
                    <Select
                      value={formData.assignedRouteId}
                      onValueChange={(value) => setFormData({ ...formData, assignedRouteId: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select route" />
                      </SelectTrigger>
                      <SelectContent>
                        {routes.map((route) => (
                          <SelectItem key={route.id} value={route.id}>
                            {route.routeId} - {route.distanceKm}km
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deliveryTime">Delivery Time</Label>
                  <Input
                    id="deliveryTime"
                    type="datetime-local"
                    value={formData.deliveryTimestamp}
                    onChange={(e) => setFormData({ ...formData, deliveryTimestamp: e.target.value })}
                    required
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isDelivered"
                    checked={formData.isDelivered}
                    onChange={(e) => setFormData({ ...formData, isDelivered: e.target.checked })}
                  />
                  <Label htmlFor="isDelivered">Order Delivered</Label>
                </div>
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
                <div className="flex gap-2">
                  <Button type="submit" className="flex-1">
                    {editingOrder ? "Update Order" : "Add Order"}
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
              <TableHead>Order ID</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Route</TableHead>
              <TableHead>Delivery Time</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => {
              const route = getRouteById(order.assignedRouteId)
              return (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.orderId}</TableCell>
                  <TableCell>₹{order.valueRs.toLocaleString()}</TableCell>
                  <TableCell>{route ? route.routeId : "Unknown"}</TableCell>
                  <TableCell>{formatDateTime(order.deliveryTimestamp)}</TableCell>
                  <TableCell>
                    <Badge variant={order.isDelivered ? "default" : "secondary"}>
                      {order.isDelivered ? "Delivered" : "Pending"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(order)}>
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete(order.id)}>
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
