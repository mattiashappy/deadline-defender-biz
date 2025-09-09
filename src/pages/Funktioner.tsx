import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bell, Calendar, TrendingUp, Shield, Clock, Building2, CheckCircle, Smartphone, Globe, Users, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Funktioner = () => {
  const mainFeatures = [
    {
      icon: Bell,
      title: "Smarta påminnelser",
      description: "Få automatiska notifikationer för alla viktiga deadlines baserat på ditt företags specifika behov.",
      details: [
        "Anpassningsbara påminnelsetider",
        "Push-notifikationer till din telefon", 
        "E-postpåminnelser som backup",
        "Olika påminnelser för olika typer av deadlines"
      ]
    },
    {
      icon: Calendar,
      title: "Komplett deadline-kalender",
      description: "En översiktlig kalender som visar alla viktiga datum för ditt företag på ett och samma ställe.",
      details: [
        "Månads-, vecko- och dagsvyer",
        "Färgkodade kategorier för olika typer av deadlines",
        "Integration med din befintliga kalender",
        "Exportera till Google Calendar eller Outlook"
      ]
    },
    {
      icon: TrendingUp,
      title: "Skattekonto-övervakning",
      description: "Håll koll på ditt skattekontosaldo och kommande betalningar direkt i appen.",
      details: [
        "Realtidsuppdateringar av kontosaldo",
        "Påminnelser om låga saldon",
        "Historik över betalningar",
        "Prognoser för kommande betalningar"
      ]
    },
    {
      icon: Building2,
      title: "Flera företag samtidigt",
      description: "Hantera deadlines för flera bolag från samma app - perfekt för företagare med flera verksamheter.",
      details: [
        "Obegränsat antal företag",
        "Separata kalendrar per företag",
        "Växla enkelt mellan olika bolag",
        "Sammanställd vy över alla företag"
      ]
    },
    {
      icon: Shield,
      title: "Säker datahantering",
      description: "All din företagsinformation hanteras säkert enligt svenska dataskyddslagar.",
      details: [
        "GDPR-kompatibel datahantering",
        "Krypterad dataöverföring",
        "Ingen delning med tredje part",
        "Lokalt lagrad data när möjligt"
      ]
    },
    {
      icon: Clock,
      title: "Automatisk uppdatering",
      description: "Vi håller appen uppdaterad med de senaste regeländringarna från Skatteverket och andra myndigheter.",
      details: [
        "Automatiska uppdateringar av deadlines",
        "Notifikationer om regeländringar",
        "Anpassning till nya lagar och förordningar",
        "Inga manuella uppdateringar behövs"
      ]
    }
  ];

  const benefitStats = [
    { number: "3.2M", label: "Kronor sparade", description: "i undvikna förseningsavgifter" },
    { number: "99.8%", label: "Tillförlitlighet", description: "av våra påminnelser" },
    { number: "2000+", label: "Företag", description: "använder appen dagligen" },
    { number: "4.9", label: "Betyg", description: "genomsnitt i App Store" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-white to-accent/5">
      {/* Header */}
      <header className="bg-white shadow-lg shadow-primary/5 sticky top-0 z-50 border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center space-x-3">
                <img 
                  src="/lovable-uploads/1d605f69-7af3-4c01-8d56-72ab57cbe5e4.png" 
                  alt="Bättrekoll.se" 
                  className="h-8 brightness-0 saturate-100 hue-rotate-[280deg]"
                />
              </Link>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-600 hover:text-primary transition-colors font-medium">
                Hem
              </Link>
              <a href="/#reviews" className="text-gray-600 hover:text-primary transition-colors font-medium">
                Recensioner
              </a>
              <a href="/#contact" className="text-gray-600 hover:text-primary transition-colors font-medium">
                Kontakt
              </a>
            </nav>
            
            <div className="flex items-center gap-4">
              <a 
                href="https://apps.apple.com/se/app/deadline-defender-biz" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-primary to-primary/90 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl hover:from-primary/90 hover:to-primary transition-all duration-200"
              >
                Ladda ner
              </a>
            </div>
          </div>
        </div>
        <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary"></div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary via-primary/90 to-accent text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-6">
                <Link to="/" className="text-white/70 hover:text-white transition-colors">
                  <ArrowLeft className="h-5 w-5" />
                </Link>
                <h1 className="text-4xl sm:text-5xl font-bold">
                  Funktioner & Fördelar
                </h1>
              </div>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">
                Upptäck hur Bättrekoll.se hjälper svenska företag att aldrig missa en viktig deadline igen
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8">
              {benefitStats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-lg font-semibold text-gray-900 mb-1">{stat.label}</div>
                  <div className="text-sm text-gray-600">{stat.description}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Main Features Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Kraftfulla funktioner för ditt företag
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Varje funktion är designad för att göra din företagsadministration enklare och säkrare
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {mainFeatures.map((feature, index) => (
                <Card key={index} className="bg-white border-gray-200/50 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <feature.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-gray-900">{feature.title}</CardTitle>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4">{feature.description}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {feature.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-center gap-3">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How it Works Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Så här fungerar det
              </h2>
              <p className="text-lg text-gray-600">
                Kom igång på bara några minuter
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  1
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Ladda ner appen</h3>
                <p className="text-gray-600">
                  Hämta Bättrekoll.se gratis från App Store och skapa ditt konto på några sekunder
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  2
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Lägg till ditt företag</h3>
                <p className="text-gray-600">
                  Ange ditt organisationsnummer så hämtar vi automatiskt alla relevanta deadlines
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  3
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Få påminnelser</h3>
                <p className="text-gray-600">
                  Slappna av - vi påminner dig i tid om alla viktiga deadlines för ditt företag
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Redo att komma igång?
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Ladda ner Bättrekoll.se idag och börja spara tid och pengar direkt
            </p>
            
            <div className="flex justify-center">
              <a 
                href="https://apps.apple.com/se/app/deadline-defender-biz" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-primary px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 inline-flex items-center gap-3"
              >
                <Smartphone className="h-5 w-5" />
                Ladda ner gratis från App Store
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <img 
              src="/lovable-uploads/1d605f69-7af3-4c01-8d56-72ab57cbe5e4.png" 
              alt="Bättrekoll.se" 
              className="h-8 mx-auto mb-4 invert"
            />
            <p className="text-gray-400 mb-4">
              Hjälper svenska företag hålla koll på viktiga deadlines sedan 2025
            </p>
            <div className="flex justify-center gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white">Integritet</a>
              <a href="#" className="hover:text-white">Villkor</a>
              <a href="#" className="hover:text-white">Support</a>
              <a href="mailto:support@battrekoll.se" className="hover:text-white">Kontakt</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Funktioner;