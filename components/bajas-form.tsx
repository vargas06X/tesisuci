"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useProductsStore } from "@/lib/stores/products-store"
import { useAuthStore } from "@/lib/stores/auth-store"

interface Baja {
  id: number
  producto: string
  cantidad: number
  motivo: string
  fecha: string
  usuario: string
}

export default function BajasForm() {
  const products = useProductsStore((state) => state.products)
  const updateStock = useProductsStore((state) => state.updateStock)
  const user = useAuthStore((state) => state.user)

  const [selectedProductoId, setSelectedProductoId] = useState<string>("")
  const [cantidad, setCantidad] = useState<string>("1")
  const [motivo, setMotivo] = useState<string>("")
  const [bajas, setBajas] = useState<Baja[]>([
    {
      id: 1,
      producto: "Mouse Logitech MX",
      cantidad: 2,
      motivo: "Producto defectuoso detectado en control de calidad",
      fecha: new Date(Date.now() - 86400000).toISOString(),
      usuario: "dependiente",
    },
    {
      id: 2,
      producto: "Teclado Mecánico RGB",
      cantidad: 1,
      motivo: "Daño durante transporte interno",
      fecha: new Date(Date.now() - 172800000).toISOString(),
      usuario: "admin",
    },
  ])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedProductoId || !motivo) {
      alert("Completa todos los campos")
      return
    }

    const producto = products.find((p) => p.id === Number.parseInt(selectedProductoId))
    if (!producto) return

    const cantidadNum = Number.parseInt(cantidad)
    if (cantidadNum <= 0 || cantidadNum > producto.stock) {
      alert("Cantidad inválida o insuficiente stock")
      return
    }

    updateStock(producto.id, -cantidadNum)

    const nuevaBaja: Baja = {
      id: Math.max(...bajas.map((b) => b.id), 0) + 1,
      producto: producto.nombre,
      cantidad: cantidadNum,
      motivo,
      fecha: new Date().toISOString(),
      usuario: user?.username || "desconocido",
    }

    setBajas([nuevaBaja, ...bajas])
    setSelectedProductoId("")
    setCantidad("1")
    setMotivo("")
    alert("Baja registrada exitosamente")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Justificar Bajas</h1>
        <p className="text-muted-foreground mt-2">Registra y justifica las bajas de productos</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="bg-card/60 backdrop-blur-sm border-2 shadow-lg">
          <CardHeader>
            <CardTitle>Registrar Nueva Baja</CardTitle>
            <CardDescription>Completa la información de la baja de producto</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="producto">Producto</Label>
                <Select value={selectedProductoId} onValueChange={setSelectedProductoId}>
                  <SelectTrigger className="shadow-sm">
                    <SelectValue placeholder="Seleccionar producto" />
                  </SelectTrigger>
                  <SelectContent>
                    {products.map((producto) => (
                      <SelectItem key={producto.id} value={producto.id.toString()}>
                        {producto.codigo} - {producto.nombre} (Stock: {producto.stock})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cantidad">Cantidad</Label>
                <Input
                  id="cantidad"
                  type="number"
                  min="1"
                  value={cantidad}
                  onChange={(e) => setCantidad(e.target.value)}
                  className="shadow-sm"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="motivo">Motivo de la Baja</Label>
                <Textarea
                  id="motivo"
                  placeholder="Describe el motivo de la baja del producto..."
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value)}
                  className="shadow-sm min-h-[120px]"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Explica detalladamente la razón de la baja (daño, vencimiento, defecto, etc.)
                </p>
              </div>

              <Button type="submit" className="w-full shadow-sm">
                <CheckCircle className="mr-2 h-4 w-4" />
                Registrar Baja
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-sm border-2 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-destructive" />
              Información Importante
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3 text-sm">
              <div className="p-3 rounded-lg bg-muted/50 border-2">
                <h4 className="font-semibold mb-2">¿Qué es una baja de producto?</h4>
                <p className="text-muted-foreground">
                  Es el proceso de retirar productos del inventario por razones como daños, defectos, vencimiento o
                  pérdida.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-muted/50 border-2">
                <h4 className="font-semibold mb-2">Motivos comunes:</h4>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Producto defectuoso o dañado</li>
                  <li>Vencimiento o caducidad</li>
                  <li>Pérdida o robo</li>
                  <li>Devolución de cliente</li>
                  <li>Error en inventario</li>
                </ul>
              </div>

              <div className="p-3 rounded-lg bg-destructive/10 border-2 border-destructive/30">
                <h4 className="font-semibold mb-2 text-destructive">Importante:</h4>
                <p className="text-muted-foreground">
                  Todas las bajas deben estar debidamente justificadas para mantener la trazabilidad del inventario.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card/60 backdrop-blur-sm border-2 shadow-lg">
        <CardHeader>
          <CardTitle>Historial de Bajas</CardTitle>
          <CardDescription>{bajas.length} baja(s) registrada(s)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-border overflow-hidden shadow-sm">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>ID</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Producto</TableHead>
                  <TableHead>Cantidad</TableHead>
                  <TableHead>Motivo</TableHead>
                  <TableHead>Usuario</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bajas.map((baja) => (
                  <TableRow key={baja.id}>
                    <TableCell className="font-mono">#{baja.id}</TableCell>
                    <TableCell>{new Date(baja.fecha).toLocaleDateString("es-ES")}</TableCell>
                    <TableCell className="font-medium">{baja.producto}</TableCell>
                    <TableCell>
                      <Badge variant="destructive">{baja.cantidad} unidades</Badge>
                    </TableCell>
                    <TableCell className="max-w-xs">
                      <p className="text-sm text-muted-foreground truncate">{baja.motivo}</p>
                    </TableCell>
                    <TableCell className="capitalize">{baja.usuario}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
