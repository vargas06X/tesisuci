"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { DollarSign, Package, ShoppingCart, TrendingUp } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useSalesStore } from "@/lib/stores/sales-store"
import { useState } from "react"

export default function ConsultaVentas() {
  const sales = useSalesStore((state) => state.sales)
  const getTotalRevenue = useSalesStore((state) => state.getTotalRevenue)
  const [filtroFecha, setFiltroFecha] = useState("")

  const ventasFiltradas = sales.filter((venta) => {
    if (!filtroFecha) return true
    return venta.fecha.includes(filtroFecha)
  })

  const totalVentas = ventasFiltradas.length
  const totalIngresos = getTotalRevenue()
  const totalProductos = ventasFiltradas.reduce(
    (sum, venta) => sum + venta.items.reduce((itemSum, item) => itemSum + item.quantity, 0),
    0,
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Consulta de Ventas</h1>
        <p className="text-muted-foreground mt-2">Historial y estadísticas de ventas realizadas</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-card/60 backdrop-blur-sm border-2 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Ventas</CardTitle>
            <ShoppingCart className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalVentas}</div>
            <p className="text-xs text-muted-foreground mt-1">Transacciones registradas</p>
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-sm border-2 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
            <DollarSign className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">${totalIngresos.toFixed(2)}</div>
            <div className="flex items-center text-xs text-accent mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              En el período seleccionado
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-sm border-2 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Productos Vendidos</CardTitle>
            <Package className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProductos}</div>
            <p className="text-xs text-muted-foreground mt-1">Unidades totales</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card/60 backdrop-blur-sm border-2 shadow-lg">
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="fecha">Filtrar por fecha</Label>
              <Input
                id="fecha"
                type="date"
                value={filtroFecha}
                onChange={(e) => setFiltroFecha(e.target.value)}
                className="shadow-sm"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card/60 backdrop-blur-sm border-2 shadow-lg">
        <CardHeader>
          <CardTitle>Historial de Ventas</CardTitle>
          <CardDescription>{ventasFiltradas.length} venta(s) encontrada(s)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {ventasFiltradas.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <ShoppingCart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No se encontraron ventas</p>
              </div>
            ) : (
              ventasFiltradas.reverse().map((venta) => (
                <Card key={venta.id} className="border-2 bg-muted/20">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Badge className="bg-primary text-primary-foreground">#{venta.id}</Badge>
                        <div>
                          <CardTitle className="text-base">
                            {new Date(venta.fecha).toLocaleDateString("es-ES", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </CardTitle>
                          <CardDescription>Vendedor: {venta.vendedor}</CardDescription>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-accent">${venta.total.toFixed(2)}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-md border border-border overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/50">
                            <TableHead>Producto</TableHead>
                            <TableHead>Precio Unit.</TableHead>
                            <TableHead>Cantidad</TableHead>
                            <TableHead className="text-right">Subtotal</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {venta.items.map((item, idx) => (
                            <TableRow key={idx}>
                              <TableCell className="font-medium">{item.productName}</TableCell>
                              <TableCell className="text-accent">${item.price.toFixed(2)}</TableCell>
                              <TableCell>{item.quantity}</TableCell>
                              <TableCell className="text-right font-bold">${item.subtotal.toFixed(2)}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
