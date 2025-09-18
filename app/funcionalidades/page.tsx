import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Timer, Wallet, ScanLine, Users, BarChart3, Smartphone, CheckCircle } from "lucide-react"

export default function FuncionalidadesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto bg-primary/10 text-primary border-primary/20">
            Funcionalidades Completas
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold text-balance">
            Tudo que você precisa para <span className="text-primary">gerenciar</span> seu estacionamento
          </h1>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
            Sistema completo com tecnologia avançada para universidades, oferecendo controle total sobre entrada, saída,
            pagamentos e relatórios.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Timer className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Registro de Entrada e Saída</CardTitle>
              <CardDescription>
                Controle automático de horários com precisão e gestão inteligente de vagas em tempo real.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                  <span>Registro automático de entrada e saída</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                  <span>Cálculo preciso de tempo de permanência</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                  <span>Monitoramento de ocupação em tempo real</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                  <span>Alertas de vagas disponíveis</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader>
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Wallet className="h-6 w-6 text-accent" />
              </div>
              <CardTitle>Controle Financeiro</CardTitle>
              <CardDescription>
                Sistema completo de pagamentos, saldos e relatórios financeiros para administração eficiente.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                  <span>Gestão de saldos individuais por usuário</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                  <span>Múltiplas formas de pagamento (PIX, cartão)</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                  <span>Sistema de recarga automática</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                  <span>Relatórios financeiros detalhados</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <ScanLine className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Leitura Automática de Placas</CardTitle>
              <CardDescription>
                Tecnologia avançada de reconhecimento com precisão superior a 98% em qualquer condição climática.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                  <span>Reconhecimento em tempo real</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                  <span>Funciona em qualquer condição de luz</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                  <span>Histórico completo de registros</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                  <span>Integração com câmeras existentes</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader>
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <CardTitle>Gestão de Usuários</CardTitle>
              <CardDescription>
                Sistema completo para alunos, professores, funcionários e visitantes com diferentes níveis de acesso.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                  <span>4 tipos de usuário: Aluno, Professor, Funcionário, Visitante</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                  <span>Controle de acesso granular por tipo</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                  <span>Integração com sistemas acadêmicos</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                  <span>Perfis personalizados por categoria</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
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
              <ul className="space-y-3 text-sm">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                  <span>Dashboards em tempo real</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                  <span>Análise de padrões acadêmicos</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                  <span>Exportação de dados em múltiplos formatos</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                  <span>Previsões de ocupação</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader>
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Smartphone className="h-6 w-6 text-accent" />
              </div>
              <CardTitle>App Mobile</CardTitle>
              <CardDescription>
                Aplicativo móvel completo para gestores e usuários com todas as funcionalidades disponíveis offline.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                  <span>Interface intuitiva e responsiva</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                  <span>Notificações push em tempo real</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                  <span>Funciona offline com sincronização</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                  <span>Disponível para iOS e Android</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Funcionalidades por tipo de usuário */}
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold">Funcionalidades por Tipo de Usuário</h2>
            <p className="text-xl text-muted-foreground">
              Cada tipo de usuário tem acesso a funcionalidades específicas para suas necessidades
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-center">Aluno</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Cadastro de usuário</li>
                  <li>• Emissão de notas</li>
                  <li>• Solicitação de pagamento</li>
                  <li>• Cancelamento</li>
                  <li>• Apagar saldo</li>
                  <li>• Registro de entrada/saída</li>
                  <li>• Contabilização</li>
                  <li>• Pagamento</li>
                  <li>• Atualização de dados</li>
                  <li>• Contratação</li>
                  <li>• Aprovação de saldo</li>
                  <li>• Venda para aluno</li>
                  <li>• Leitura de placa</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-center">Professor</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Cadastro de usuário</li>
                  <li>• Emissão de notas</li>
                  <li>• Solicitação de pagamento</li>
                  <li>• Cancelamento</li>
                  <li>• Apagar saldo</li>
                  <li>• Registro de entrada/saída</li>
                  <li>• Contabilização</li>
                  <li>• Pagamento</li>
                  <li>• Atualização de dados</li>
                  <li>• Contratação</li>
                  <li>• Aprovação de saldo</li>
                  <li>• Venda para aluno</li>
                  <li>• Leitura de placa</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-center">Funcionário</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Cadastro de usuário</li>
                  <li>• Emissão de notas</li>
                  <li>• Solicitação de pagamento</li>
                  <li>• Cancelamento</li>
                  <li>• Registro de entrada/saída</li>
                  <li>• Contabilização</li>
                  <li>• Pagamento</li>
                  <li>• Atualização de dados</li>
                  <li>• Saque docente</li>
                  <li>• Sacar comissão</li>
                  <li>• Contratação</li>
                  <li>• Aprovação de saldo</li>
                  <li>• Venda para aluno</li>
                  <li>• Venda de TCC/AT</li>
                  <li>• Leitura de placa</li>
                  <li>• Venda de contas</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-center">Visitante</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Registro de entrada</li>
                  <li>• Registro de saída</li>
                  <li>• Contabilização</li>
                  <li>• Pagamento</li>
                  <li>• Leitura de placa</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
