import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Car,
  BarChart3,
  Clock,
  Users,
  Smartphone,
  CheckCircle,
  ArrowRight,
  Timer,
  Wallet,
  ScanLine,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <Badge variant="secondary" className="w-fit bg-primary/10 text-primary border-primary/20">
                  Sistema Inteligente de Estacionamento
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                  Automatize a gestão do seu <span className="text-primary">estacionamento</span>
                </h1>
                <p className="text-xl text-muted-foreground text-pretty max-w-2xl">
                  Plataforma completa para universidades com reconhecimento automático de placas, controle financeiro e
                  gestão de usuários para alunos, professores e funcionários.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/cadastro">
                  <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
                    Começar agora
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="#funcionalidades">
                  <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
                    Ver funcionalidades
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="bg-card border rounded-2xl p-8 shadow-2xl backdrop-blur-sm">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-semibold">Dashboard</h3>
                    <Badge className="bg-accent/10 text-accent border-accent/20">Ao vivo</Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg p-4 border border-primary/10">
                      <div className="flex items-center space-x-2">
                        <Car className="h-5 w-5 text-primary" />
                        <span className="text-sm font-medium">Veículos</span>
                      </div>
                      <p className="text-2xl font-bold mt-2">247</p>
                      <p className="text-xs text-muted-foreground">+12% hoje</p>
                    </div>

                    <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg p-4 border border-accent/10">
                      <div className="flex items-center space-x-2">
                        <Wallet className="h-5 w-5 text-accent" />
                        <span className="text-sm font-medium">Receita</span>
                      </div>
                      <p className="text-2xl font-bold mt-2">R$ 3.2k</p>
                      <p className="text-xs text-muted-foreground">+8% hoje</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm p-2 bg-muted/30 rounded">
                      <span>ABC-1234 - Entrada</span>
                      <span className="text-muted-foreground">14:32</span>
                    </div>
                    <div className="flex items-center justify-between text-sm p-2 bg-muted/30 rounded">
                      <span>XYZ-5678 - Saída</span>
                      <span className="text-muted-foreground">14:28</span>
                    </div>
                    <div className="flex items-center justify-between text-sm p-2 bg-muted/30 rounded">
                      <span>DEF-9012 - Entrada</span>
                      <span className="text-muted-foreground">14:25</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="funcionalidades" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="secondary" className="w-fit mx-auto bg-primary/10 text-primary border-primary/20">
              Funcionalidades Principais
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold text-balance">
              Tudo que você precisa para <span className="text-primary">gerenciar</span> seu estacionamento
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Tecnologia avançada desenvolvida especialmente para universidades, com foco na experiência de alunos,
              professores e funcionários.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-card to-card/80">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Timer className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Registro de Entrada e Saída</CardTitle>
                <CardDescription>
                  Gestão automática de horários de veículos com controle preciso de permanência e ocupação de vagas.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Registro automático de entrada
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Cálculo preciso de tempo de permanência
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Controle de vagas em tempo real
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-card to-card/80">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Wallet className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Controle Financeiro</CardTitle>
                <CardDescription>
                  Gerenciamento completo de saldos, pagamentos e saques com relatórios detalhados para administração.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Gestão de saldos por usuário
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Múltiplas formas de pagamento
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Relatórios financeiros detalhados
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-card to-card/80">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <ScanLine className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Leitura Automática de Placas</CardTitle>
                <CardDescription>
                  Tecnologia avançada de reconhecimento automático com precisão superior a 98% em qualquer condição.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Reconhecimento em tempo real
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Funciona em qualquer condição de luz
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Histórico completo de registros
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-card to-card/80">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Gestão de Usuários</CardTitle>
                <CardDescription>
                  Sistema completo para alunos, professores e funcionários com diferentes níveis de acesso e permissões.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Perfis diferenciados por tipo
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Controle de acesso granular
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Integração com sistemas acadêmicos
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-card to-card/80">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Relatórios Inteligentes</CardTitle>
                <CardDescription>
                  Analytics avançados com insights sobre ocupação, receita e padrões de uso específicos para
                  universidades.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Dashboards em tempo real
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Análise de padrões acadêmicos
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Exportação de dados
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-card to-card/80">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Smartphone className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>App Mobile</CardTitle>
                <CardDescription>
                  Aplicativo móvel para gestores e usuários com todas as funcionalidades principais disponíveis offline.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Interface intuitiva
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Notificações em tempo real
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-accent mr-2" />
                    Funciona offline
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit bg-accent/10 text-accent border-accent/20">
                  Para Universidades
                </Badge>
                <h2 className="text-3xl lg:text-5xl font-bold text-balance">
                  Transforme o estacionamento da sua <span className="text-primary">universidade</span>
                </h2>
                <p className="text-xl text-muted-foreground text-pretty">
                  Solução completa desenvolvida especialmente para o ambiente acadêmico, atendendo alunos, professores e
                  funcionários com eficiência e segurança.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Clock className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Economia de Tempo</h3>
                    <p className="text-muted-foreground">
                      Automatize processos manuais e reduza o tempo de gestão em até 80% com nossa tecnologia.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <BarChart3 className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Controle Total</h3>
                    <p className="text-muted-foreground">
                      Tenha visibilidade completa sobre ocupação, receita e padrões de uso do estacionamento.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Users className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Experiência Aprimorada</h3>
                    <p className="text-muted-foreground">
                      Proporcione uma experiência fluida e moderna para toda a comunidade acadêmica.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-card rounded-xl p-6 shadow-lg border border-primary/10">
                    <div className="text-3xl font-bold text-primary mb-2">98%</div>
                    <div className="text-sm text-muted-foreground">Precisão de leitura</div>
                  </div>
                  <div className="bg-card rounded-xl p-6 shadow-lg border border-accent/10">
                    <div className="text-3xl font-bold text-accent mb-2">80%</div>
                    <div className="text-sm text-muted-foreground">Redução de custos</div>
                  </div>
                  <div className="bg-card rounded-xl p-6 shadow-lg border border-primary/10">
                    <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                    <div className="text-sm text-muted-foreground">Monitoramento</div>
                  </div>
                  <div className="bg-card rounded-xl p-6 shadow-lg border border-accent/10">
                    <div className="text-3xl font-bold text-accent mb-2">+50%</div>
                    <div className="text-sm text-muted-foreground">Eficiência</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-5xl font-bold text-balance">Pronto para modernizar seu estacionamento?</h2>
            <p className="text-xl text-primary-foreground/90 text-pretty">
              Junte-se a universidades que já transformaram seus estacionamentos com nossa tecnologia. Comece hoje
              mesmo!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/cadastro">
                <Button
                  size="lg"
                  variant="secondary"
                  className="text-lg px-8 py-6 bg-background text-foreground hover:bg-background/90"
                >
                  Começar gratuitamente
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="#contato">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                >
                  Falar com especialista
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Car className="h-8 w-8 text-primary" />
                <span className="text-2xl font-bold">Sistema de Estacionamento</span>
              </div>
              <p className="text-muted-foreground">
                Transformando a gestão de estacionamentos universitários com tecnologia inteligente.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Produto</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#funcionalidades" className="hover:text-primary transition-colors">
                    Funcionalidades
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Preços
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Integrações
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    API
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Empresa</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#sobre" className="hover:text-primary transition-colors">
                    Sobre nós
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Carreiras
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Contato
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Suporte</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Central de ajuda
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Documentação
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Status
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Segurança
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Sistema de Estacionamento. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
