
import React from 'react';
import { Link } from 'react-router-dom';
import { Apple, CheckCircle, Bell, Calendar, TrendingUp, ArrowRight, Building2, Clock, Shield, Star, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const Landing = () => {
  const features = [
    {
      icon: Bell,
      title: "Smart påminnelser",
      description: "Få automatiska påminnelser för alla viktiga deadlines och undvik kostsamma förseningsavgifter"
    },
    {
      icon: Calendar,
      title: "Deadline-kalendern",
      description: "Håll koll på alla viktiga datum för skatter, deklarationer och andra företagsuppgifter"
    },
    {
      icon: TrendingUp,
      title: "Skattekonto-översikt",
      description: "Se ditt skattekontosaldo och kommande betalningar på ett och samma ställe"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-white to-accent/5">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img 
                src="/lovable-uploads/1d605f69-7af3-4c01-8d56-72ab57cbe5e4.png" 
                alt="Bättrekoll.se" 
                className="h-8"
              />
            </div>
            <div className="flex items-center gap-4">
              <a 
                href="https://apps.apple.com/se/app/deadline-defender-biz" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
              >
                <Apple className="h-5 w-5" />
                <div className="flex flex-col items-start text-xs leading-tight">
                  <span className="text-xs opacity-90">Ladda ner på</span>
                  <span className="font-semibold">App Store</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section className="relative py-20 sm:py-24 lg:py-32 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2070&q=80" 
              alt="Modern office background" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/60 to-accent/70"></div>
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Aldrig mer missade
                <span className="text-white/90 block">skattedeadlines</span>
              </h1>
              
              <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
                Bättrekoll.se hjälper svenska företag att hålla koll på alla viktiga datum för skatter, 
                momsdeklarationer och andra myndighetskrav. Slipp böter och förseningsavgifter.
              </p>

              <div className="flex justify-center mb-12">
                <a 
                  href="https://apps.apple.com/se/app/deadline-defender-biz" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors text-lg shadow-lg"
                >
                  <Apple className="h-8 w-8" />
                  <div className="flex flex-col items-start leading-tight">
                    <span className="text-sm opacity-70">Ladda ner på</span>
                    <span className="font-semibold text-xl">App Store</span>
                  </div>
                </a>
              </div>

              <div className="text-sm text-white/70">
                Gratis att ladda ner • Tillgänglig för iPhone och iPad
              </div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-16 bg-white/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Allt du behöver för att hålla koll
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Vår app samlar alla viktiga företagsdatum på ett ställe och påminner dig i tid
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center p-6 bg-white/80 backdrop-blur-sm border-gray-200/50 hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                  Slipp böter och förseningsavgifter
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Skatteverket och andra myndigheter tar ut höga avgifter för försenade inlämningar. 
                  Med Bättrekoll.se får du alla påminnelser du behöver för att alltid vara i tid.
                </p>
                
                <ul className="space-y-4">
                  {[
                    'Automatiska påminnelser för momsdeklarationer',
                    'Övervakning av ditt skattekontosaldo',
                    'Påminnelser om årsredovisningar och andra rapporter',
                    'Stöd för flera bolag samtidigt'
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 text-center">
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Tillsammans har vi sparat miljoner
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Våra användare har tillsammans sparat över 3,2 miljoner kronor i förseningsavgifter 
                    tack vare Bättrekoll.se:s smarta påminnelser.
                  </p>
                  <div className="text-3xl font-bold text-primary mb-2">3,2 miljoner kr</div>
                  <div className="text-sm text-gray-500">Sparade förseningsavgifter totalt</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Vad säger våra användare?
              </h2>
              <div className="flex justify-center items-center gap-1 mb-2">
                {[1,2,3,4,5].map((star) => (
                  <Star key={star} className="h-6 w-6 text-yellow-400 fill-yellow-400" />
                ))}
                <span className="ml-2 text-lg font-semibold text-gray-900">4.9/5</span>
              </div>
              <p className="text-gray-600">Baserat på 247 recensioner i App Store</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-white border-gray-200/50 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[1,2,3,4,5].map((star) => (
                      <Star key={star} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-primary mb-3" />
                  <p className="text-gray-700 mb-4">
                    "Fantastisk app! Har sparat mig från att betala förseningsavgifter flera gånger. Rekommenderar starkt till alla företagare."
                  </p>
                  <div className="flex items-center gap-3">
                    <img 
                      src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=40&h=40&fit=crop&crop=face&auto=format" 
                      alt="Recensent" 
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-medium text-gray-900">Lisa Andersson</div>
                      <div className="text-sm text-gray-500">Företagare, Stockholm</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200/50 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[1,2,3,4,5].map((star) => (
                      <Star key={star} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-primary mb-3" />
                  <p className="text-gray-700 mb-4">
                    "Äntligen en app som förstår svenska företag! Perfekt för att hålla koll på alla Skatteverkets deadlines. Enkelt och effektivt."
                  </p>
                  <div className="flex items-center gap-3">
                    <img 
                      src="https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=40&h=40&fit=crop&crop=face&auto=format" 
                      alt="Recensent" 
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-medium text-gray-900">Johan Petersson</div>
                      <div className="text-sm text-gray-500">Redovisningskonsult, Göteborg</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200/50 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[1,2,3,4,5].map((star) => (
                      <Star key={star} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-primary mb-3" />
                  <p className="text-gray-700 mb-4">
                    "Bästa investeringen jag gjort för mitt företag. Sover mycket bättre nu när jag vet att jag aldrig kommer missa en deadline igen."
                  </p>
                  <div className="flex items-center gap-3">
                    <img 
                      src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=40&h=40&fit=crop&crop=face&auto=format" 
                      alt="Recensent" 
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-medium text-gray-900">Maria Svensson</div>
                      <div className="text-sm text-gray-500">Restaurangägare, Malmö</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <p className="text-gray-600">Regelefterlevnad</p>
              </div>
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">0</div>
                <p className="text-gray-600">Missade deadlines</p>
              </div>
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <p className="text-gray-600">Sinnesro</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Börja använda Bättrekoll.se idag
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Ladda ner appen gratis och få full kontroll över dina företagsdeadlines
            </p>
            
            <div className="flex justify-center">
              <a 
                href="https://apps.apple.com/se/app/deadline-defender-biz" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 rounded-xl hover:bg-gray-800 transition-colors text-lg"
              >
                <Apple className="h-8 w-8" />
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-sm opacity-90">Ladda ner på</span>
                  <span className="font-semibold text-xl">App Store</span>
                </div>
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

export default Landing;
