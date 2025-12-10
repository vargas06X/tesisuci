"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Plus, Trash2, ShoppingCart, Search } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useProductsStore } from "@/lib/stores/products-store"
import { useSalesStore } from "@/lib/stores/sales-store"
import { useAuthStore } from "@/lib/stores/auth-store"

export default function VentasForm() {
  const products = useProductsStore((state) => state.products)
  const updateStock = useProductsStore((state) => state.updateStock)
  const completeSale = useSalesStore((state) => state.completeSale)
  const addToCart = useSalesStore((state) => state.addToCart)
  const removeFromCart = useSalesStore((state) => state.removeFromCart)
  const clearCart = useSalesStore((state) => state.clearCart)
  const currentCart = useSalesStore((state) => state.currentCart)
  const user = useAuthStore((state) => state.user)

  const [selectedProductoId, setSelectedProductoId] = useState<string>("")
  const [cantidad, setCantidad] = useState<string>("1")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredProductos = products.filter(
    (p) =>
      p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.codigo.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const agregarItem = () => {
    if (!selectedProductoId) return

    const producto = products.find((p) => p.id === Number.parseInt(selectedProductoId))
    if (!producto) return

    const cantidadNum = Number.parseInt(cantidad)
    if (cantidadNum <= 0 || cantidadNum > producto.stock) {
      alert("Cantidad inválida o insuficiente stock")
      return
    }

    addToCart({
      productId: producto.id,
      productName: producto.nombre,
      quantity: cantidadNum,
      price: producto.precio,
      subtotal: cantidadNum * producto.precio,
    })

    setSelectedProductoId("")
    setCantidad("1")
  }

  const eliminarItem = (productoId: number) => {
    removeFromCart(productoId)
  }

  const total = currentCart.reduce((sum, item) => sum + item.subtotal, 0)

  const finalizarVenta = () => {
    if (currentCart.length === 0) {
      alert("Agrega productos a la venta")
      return
    }

    currentCart.forEach((item) => {
      updateStock(item.productId, -item.quantity)
    })

    completeSale(user?.username || "desconocido", "Efectivo")

    alert("Venta registrada exitosamente")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Registrar Venta</h1>
        <p className="text-muted-foreground mt-2">Gestiona las ventas en tiempo real</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-card/60 backdrop-blur-sm border-2 shadow-lg">
            <CardHeader>
              <CardTitle>Agregar Productos</CardTitle>
              <CardDescription>Selecciona productos y cantidad</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar producto..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 shadow-sm"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-[1fr_150px_100px]">
                <div className="space-y-2">
                  <Label>Producto</Label>
                  <Select value={selectedProductoId} onValueChange={setSelectedProductoId}>
                    <SelectTrigger className="shadow-sm">
                      <SelectValue placeholder="Seleccionar producto" />
                    </SelectTrigger>
                    <SelectContent>
                      {filteredProductos.map((producto) => (
                        <SelectItem key={producto.id} value={producto.id.toString()}>
                          {producto.codigo} - {producto.nombre} (Stock: {producto.stock})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Cantidad</Label>
                  <Input
                    type="number"
                    min="1"
                    value={cantidad}
                    onChange={(e) => setCantidad(e.target.value)}
                    className="shadow-sm"
                  />
                </div>
                <div className="flex items-end">
                  <Button onClick={agregarItem} className="w-full shadow-sm">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/60 backdrop-blur-sm border-2 shadow-lg">
            <CardHeader>
              <CardTitle>Items de la Venta</CardTitle>
              <CardDescription>{currentCart.length} producto(s) agregado(s)</CardDescription>
            </CardHeader>
            <CardContent>
              {currentCart.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <ShoppingCart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No hay productos agregados</p>
                </div>
              ) : (
                <div className="rounded-md border border-border overflow-hidden shadow-sm">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead>Producto</TableHead>
                        <TableHead>Precio Unit.</TableHead>
                        <TableHead>Cantidad</TableHead>
                        <TableHead>Subtotal</TableHead>
                        <TableHead className="text-right">Acción</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {currentCart.map((item) => (
                        <TableRow key={item.productId}>
                          <TableCell className="font-medium">{item.productName}</TableCell>
                          <TableCell className="text-accent">${item.price.toFixed(2)}</TableCell>
                          <TableCell>{item.quantity}</TableCell>
                          <TableCell className="font-bold">${item.subtotal.toFixed(2)}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon" onClick={() => eliminarItem(item.productId)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="bg-card/60 backdrop-blur-sm border-2 shadow-lg sticky top-24">
            <CardHeader>
              <CardTitle>Resumen de Venta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span className="font-medium">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Items:</span>
                  <span className="font-medium">{currentCart.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Unidades:</span>
                  <span className="font-medium">{currentCart.reduce((sum, item) => sum + item.quantity, 0)}</span>
                </div>
              </div>
              <div className="border-t border-border pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-bold">Total:</span>
                  <span className="text-2xl font-bold text-accent">${total.toFixed(2)}</span>
                </div>
                <Button onClick={finalizarVenta} className="w-full shadow-sm" disabled={currentCart.length === 0}>
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Finalizar Venta
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
