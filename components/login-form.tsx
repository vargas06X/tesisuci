"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { useAuthStore } from "@/lib/stores/auth-store"

export default function LoginForm() {
  const router = useRouter()
  const login = useAuthStore((state) => state.login)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const result = await login(username, password)

    if (result.success) {
      router.push("/dashboard")
    } else {
      setError(result.error || "Error al iniciar sesión")
    }

    setIsLoading(false)
  }

  return (
    <Card className="w-full max-w-md shadow-xl bg-card/95 backdrop-blur-sm border-2">
      <CardHeader className="space-y-4 text-center">
        <div className="mx-auto w-20 h-20 bg-primary rounded-xl flex items-center justify-center shadow-lg">
          <span className="text-4xl font-bold text-primary-foreground">MP</span>
        </div>
        <CardTitle className="text-3xl font-bold tracking-tight">MIPYME Plus</CardTitle>
        <CardDescription className="text-base">Sistema de Gestión de Productos y Ventas</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Usuario</Label>
            <Input
              id="username"
              type="text"
              placeholder="Ingrese su usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="shadow-sm"
              disabled={isLoading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
            <Input
              id="password"
              type="password"
              placeholder="Ingrese su contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="shadow-sm"
              disabled={isLoading}
            />
          </div>
          {error && <p className="text-destructive text-sm font-medium">{error}</p>}
          <Button type="submit" className="w-full shadow-sm" disabled={isLoading}>
            {isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
          </Button>
          <div className="text-xs text-muted-foreground text-center space-y-1 mt-4 pt-4 border-t">
            <p className="font-medium">Usuarios de prueba:</p>
            <p>Admin: admin / admin123</p>
            <p>Dependiente: dependiente / dep123</p>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
