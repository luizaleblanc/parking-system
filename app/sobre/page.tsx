import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Target, Users, Award, Shield, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center space-y-6 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto bg-primary/10 text-primary border-primary/20">
            Sobre Nós
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold text-balance">
            Transformando a gestão de <span className="text-primary">estacionamentos</span> universitários
          </h1>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
            Somos especialistas em tecnologia para estacionamentos, desenvolvendo soluções inteligentes que revolucionam
            a experiência de alunos, professores e funcionários em universidades.
          </p>
        </div>

        {/* Missão, Visão e Valores */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="border-0 shadow-lg text-center">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Nossa Missão</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Simplificar e automatizar a gestão de estacionamentos universitários através de tecnologia avançada,
                proporcionando eficiência, segurança e uma experiência superior para toda a comunidade acadêmica.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg text-center">
            <CardHeader>
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Award className="h-6 w-6 text-accent" />
              </div>
              <CardTitle>Nossa Visão</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Ser a plataforma líder em gestão inteligente de estacionamentos para instituições de ensino, reconhecida
                pela inovação, confiabilidade e impacto positivo na experiência universitária.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg text-center">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Nossos Valores</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Inovação constante, transparência total, segurança de dados, sustentabilidade ambiental e compromisso
                com a excelência no atendimento às necessidades específicas do ambiente acadêmico.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Por que escolher nosso sistema */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-balance">
                Por que escolher nosso <span className="text-primary">sistema</span>?
              </h2>
              <p className="text-xl text-muted-foreground text-pretty">
                Desenvolvemos uma solução completa pensada especificamente para o ambiente universitário, com
                funcionalidades que atendem às necessidades únicas de cada tipo de usuário.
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
                    Automatização completa dos processos manuais, reduzindo o tempo de gestão em até 80% e eliminando
                    filas e burocracias desnecessárias.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Users className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Experiência Personalizada</h3>
                  <p className="text-muted-foreground">
                    Sistema adaptado para diferentes tipos de usuários (alunos, professores, funcionários, visitantes)
                    com funcionalidades específicas para cada perfil.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Shield className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Segurança e Confiabilidade</h3>
                  <p className="text-muted-foreground">
                    Tecnologia robusta com 99.9% de uptime, criptografia de dados e backup automático para garantir a
                    segurança das informações.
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
                  <div className="text-sm text-muted-foreground">Precisão de leitura de placas</div>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-lg border border-accent/10">
                  <div className="text-3xl font-bold text-accent mb-2">80%</div>
                  <div className="text-sm text-muted-foreground">Redução de custos operacionais</div>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-lg border border-primary/10">
                  <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                  <div className="text-sm text-muted-foreground">Monitoramento contínuo</div>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-lg border border-accent/10">
                  <div className="text-3xl font-bold text-accent mb-2">+50%</div>
                  <div className="text-sm text-muted-foreground">Aumento de eficiência</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tecnologia */}
        <div className="text-center space-y-8 mb-16">
          <div className="space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold">Tecnologia de Ponta</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Utilizamos as mais avançadas tecnologias de reconhecimento de imagem, inteligência artificial e
              processamento de dados para oferecer a melhor experiência possível.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Reconhecimento Automático</CardTitle>
                <CardDescription>
                  Tecnologia de leitura de placas com precisão superior a 98%, funcionando em qualquer condição
                  climática ou de iluminação.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Inteligência Artificial</CardTitle>
                <CardDescription>
                  Algoritmos de IA para análise de padrões, previsão de ocupação e otimização automática do sistema de
                  cobrança.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Cloud Computing</CardTitle>
                <CardDescription>
                  Infraestrutura em nuvem escalável e segura, garantindo alta disponibilidade e performance em qualquer
                  volume de uso.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold">Pronto para transformar seu estacionamento?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Entre em contato conosco e descubra como podemos ajudar sua universidade a ter o melhor sistema de gestão
              de estacionamento.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/cadastro">
              <Button size="lg" className="text-lg px-8 py-6">
                Começar agora
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contato">
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
                Falar com especialista
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
