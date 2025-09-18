"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Car,
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Clock,
  CreditCard,
  History,
  Settings,
  LogOut,
  Bell,
  User,
  PlusCircle,
  MinusCircle,
} from "lucide-react"

export default function PainelPage() {
  const [saldoAtual] = useState(125.5)
  const [tipoUsuario] = useState("Aluno")
  const [nomeUsuario] = useState("João Silva")
  const [matricula] = useState("2024001234")
  const router = useRouter()

  const transacoes = [
    {
      id: 1,
      tipo: "entrada",
      descricao: "Entrada - Estacionamento Central",
      valor: -5.0,
      data: "2024-01-15",
      hora: "08:30",
      status: "concluido",
    },
    {
      id: 2,
      tipo: "recarga",
      descricao: "Recarga via PIX",
      valor: 50.0,
      data: "2024-01-14",
      hora: "19:45",
      status: "concluido",
    },
    {
      id: 3,
      tipo: "saida",
      descricao: "Saída - Estacionamento Central",
      valor: -8.5,
      data: "2024-01-14",
      hora: "17:20",
      status: "concluido",
    },
    {
      id: 4,
      tipo: "entrada",
      descricao: "Entrada - Estacionamento Biblioteca",
      valor: -3.0,
      data: "2024-01-13",
      hora: "14:15",
      status: "concluido",
    },
    {
      id: 5,
      tipo: "recarga",
      descricao: "Recarga via Cartão",
      valor: 100.0,
      data: "2024-01-12",
      hora: "10:30",
      status: "concluido",
    },
  ]

  const handleLogout = () => {
    // Aqui você pode adicionar lógica para limpar tokens, sessões, etc.
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header do Painel */}
      <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <Car className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold">Painel</span>
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar com informações do usuário */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-lg">
              <CardHeader className="text-center">
                <Avatar className="w-20 h-20 mx-auto mb-4">
                  <AvatarImage src="/placeholder.svg?height=80&width=80" />
                  <AvatarFallback className="text-lg">
                    {nomeUsuario
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <CardTitle className="text-xl">{nomeUsuario}</CardTitle>
                <CardDescription>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {tipoUsuario}
                  </Badge>
                </CardDescription>
                <p className="text-sm text-muted-foreground mt-2">Matrícula: {matricula}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <User className="mr-2 h-4 w-4" />
                    Meu Perfil
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <History className="mr-2 h-4 w-4" />
                    Histórico Completo
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Settings className="mr-2 h-4 w-4" />
                    Configurações
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Conteúdo principal */}
          <div className="lg:col-span-3 space-y-8">
            {/* Saldo e ações rápidas */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="md:col-span-2 border-0 shadow-lg bg-gradient-to-br from-primary/10 to-primary/5">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Wallet className="h-5 w-5 text-primary" />
                    <span>Saldo Atual</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-primary mb-4">
                    R$ {saldoAtual.toFixed(2).replace(".", ",")}
                  </div>
                  <div className="flex space-x-3">
                    <Button className="flex-1 bg-primary hover:bg-primary/90">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Recarregar
                    </Button>
                    <Button variant="outline" className="flex-1 bg-transparent">
                      <MinusCircle className="mr-2 h-4 w-4" />
                      Sacar
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg">Ações Rápidas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Car className="mr-2 h-4 w-4" />
                    Registrar Entrada
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <ArrowUpRight className="mr-2 h-4 w-4" />
                    Registrar Saída
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <CreditCard className="mr-2 h-4 w-4" />
                    Pagar Pendência
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Estatísticas */}
            <div className="grid md:grid-cols-4 gap-4">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Hoje</span>
                  </div>
                  <div className="text-2xl font-bold mt-2">2h 30m</div>
                  <p className="text-xs text-muted-foreground">Tempo estacionado</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2">
                    <ArrowDownLeft className="h-4 w-4 text-red-500" />
                    <span className="text-sm font-medium">Gastos</span>
                  </div>
                  <div className="text-2xl font-bold mt-2">R$ 45,50</div>
                  <p className="text-xs text-muted-foreground">Este mês</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2">
                    <Car className="h-4 w-4 text-blue-500" />
                    <span className="text-sm font-medium">Entradas</span>
                  </div>
                  <div className="text-2xl font-bold mt-2">23</div>
                  <p className="text-xs text-muted-foreground">Este mês</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-2">
                    <PlusCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm font-medium">Recargas</span>
                  </div>
                  <div className="text-2xl font-bold mt-2">R$ 150</div>
                  <p className="text-xs text-muted-foreground">Este mês</p>
                </CardContent>
              </Card>
            </div>

            {/* Histórico de transações */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center space-x-2">
                    <History className="h-5 w-5" />
                    <span>Histórico de Transações</span>
                  </span>
                  <Button variant="outline" size="sm">
                    Ver todas
                  </Button>
                </CardTitle>
                <CardDescription>Suas últimas movimentações financeiras</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transacoes.map((transacao) => (
                    <div
                      key={transacao.id}
                      className="flex items-center justify-between p-4 rounded-lg border bg-card/50"
                    >
                      <div className="flex items-center space-x-4">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            transacao.tipo === "recarga" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                          }`}
                        >
                          {transacao.tipo === "recarga" ? (
                            <ArrowDownLeft className="h-4 w-4" />
                          ) : (
                            <ArrowUpRight className="h-4 w-4" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{transacao.descricao}</p>
                          <p className="text-sm text-muted-foreground">
                            {transacao.data} às {transacao.hora}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${transacao.valor > 0 ? "text-green-600" : "text-red-600"}`}>
                          {transacao.valor > 0 ? "+" : ""}R$ {Math.abs(transacao.valor).toFixed(2).replace(".", ",")}
                        </p>
                        <Badge variant="secondary" className="text-xs">
                          {transacao.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
