"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, ShoppingCart, DollarSign, AlertCircle, TrendingUp } from "lucide-react"
import { useAuthStore } from "@/lib/stores/auth-store"
import { useProductsStore } from "@/lib/stores/products-store"
import { useSalesStore } from "@/lib/stores/sales-store"

export default function DashboardHome() {
  const user = useAuthStore((state) => state.user)
  const products = useProductsStore((state) => state.products)
  const getLowStockProducts = useProductsStore((state) => state.getLowStockProducts)
  const sales = useSalesStore((state) => state.sales)
  const getTodaySales = useSalesStore((state) => state.getTodaySales)
  const getTotalRevenue = useSalesStore((state) => state.getTotalRevenue)

  const lowStockProducts = getLowStockProducts()
  const todaySales = getTodaySales()
  const totalRevenue = getTotalRevenue()
  const recentSales = [...sales].reverse().slice(0, 4)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Bienvenido al sistema de gestión MIPYME Plus</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card/60 backdrop-blur-sm hover:bg-card/80 hover:shadow-lg transition-all duration-300 border-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Productos</CardTitle>
            <Package className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{products.length}</div>
            <p className="text-xs text-muted-foreground mt-1">En inventario</p>
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-sm hover:bg-card/80 hover:shadow-lg transition-all duration-300 border-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Ventas del Día</CardTitle>
            <ShoppingCart className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todaySales.length}</div>
            <div className="flex items-center text-xs text-accent mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +12% vs ayer
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-sm hover:bg-card/80 hover:shadow-lg transition-all duration-300 border-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
            <DollarSign className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <div className="flex items-center text-xs text-accent mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +8% vs mes anterior
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-sm hover:bg-card/80 hover:shadow-lg transition-all duration-300 border-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Alertas de Stock</CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{lowStockProducts.length}</div>
            <p className="text-xs text-destructive mt-1">Productos con bajo stock</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-card/60 backdrop-blur-sm border-2 shadow-lg">
          <CardHeader>
            <CardTitle>Productos con Bajo Stock</CardTitle>
            <CardDescription>Requieren reabastecimiento urgente</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {lowStockProducts.slice(0, 4).map((producto) => (
                <div
                  key={producto.id}
                  className="flex items-center justify-between pb-2 border-b border-border last:border-0"
                >
                  <div>
                    <p className="font-medium text-sm">{producto.nombre}</p>
                    <p className="text-xs text-muted-foreground">Stock mínimo: {producto.stockMinimo}</p>
                  </div>
                  <Badge variant="destructive">{producto.stock} unidades</Badge>
                </div>
              ))}
              {lowStockProducts.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">No hay productos con bajo stock</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-sm border-2 shadow-lg">
          <CardHeader>
            <CardTitle>Últimas Ventas</CardTitle>
            <CardDescription>Actividad reciente del sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentSales.map((venta) => (
                <div
                  key={venta.id}
                  className="flex items-center justify-between pb-2 border-b border-border last:border-0"
                >
                  <div>
                    <p className="font-medium text-sm">{venta.items[0]?.productName}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(venta.fecha).toLocaleTimeString()} - {venta.items.length} producto(s)
                    </p>
                  </div>
                  <p className="font-bold text-accent">${venta.total.toFixed(2)}</p>
                </div>
              ))}
              {recentSales.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">No hay ventas registradas</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {user?.role === "dependiente" && (
        <Card className="bg-card/60 backdrop-blur-sm border-2 shadow-lg">
          <CardHeader>
            <CardTitle>Acciones Rápidas</CardTitle>
            <CardDescription>Funciones disponibles para tu rol</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground space-y-2">
              <p>Como dependiente puedes:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Registrar nuevas ventas</li>
                <li>Consultar historial de ventas</li>
                <li>Justificar bajas de productos</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
