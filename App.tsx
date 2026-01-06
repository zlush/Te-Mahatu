import React from 'react';
import { DonationWidget } from './components/DonationWidget';
import { ImpactCard } from './components/ImpactCard';
import { FAQ } from './components/FAQ';
import { StickyCTA } from './components/StickyCTA';
import { 
  Waves, 
  Users, 
  LifeBuoy, 
  Bus, 
  ShieldCheck, 
  Calendar, 
  Zap, 
  Instagram, 
  Facebook, 
  Youtube,
  Mail,
  Heart
} from 'lucide-react';
import { ImpactCardData, FAQItem } from './types';

function App() {
  const impactData: ImpactCardData[] = [
    {
      title: "Becas de participación",
      description: "Cubrimos cupos para participantes que no podrían acceder por su cuenta, asegurando equidad.",
      icon: Users
    },
    {
      title: "Acompañamiento",
      description: "Sesiones guiadas con enfoque socioemocional y educativo por profesionales.",
      icon: HeartIcon // Defined locally below
    },
    {
      title: "Implementos y seguridad",
      description: "Trajes, tablas, materiales y condiciones seguras para aprender en el mar.",
      icon: LifeBuoy
    },
    {
      title: "Transporte y logística",
      description: "Apoyos clave para sostener la asistencia y la continuidad de los programas.",
      icon: Bus
    }
  ];

  const faqData: FAQItem[] = [
    {
      question: "¿Es seguro el pago?",
      answer: "Sí, el pago se procesa a través de un proveedor seguro con encriptación bancaria."
    },
    {
      question: "¿Puedo cancelar mi donación mensual?",
      answer: "Sí. Puedes solicitar la cancelación escribiendo a nuestro correo de contacto o directamente con tu banco si aplica."
    },
    {
      question: "¿Cómo sé en qué se usa mi aporte?",
      answer: "Compartimos avances, reportes de impacto y actividades constantemente en nuestras redes sociales y boletines."
    },
    {
      question: "¿Puedo donar como empresa?",
      answer: "Sí. Escríbenos directamente para explorar opciones de colaboración corporativa y certificados de donación."
    }
  ];

  return (
    <div className="min-h-screen bg-ocean-night text-text-main pb-20 md:pb-0">
      {/* Navigation / Header */}
      <nav className="absolute top-0 left-0 w-full z-20 p-6 flex justify-between items-center max-w-7xl mx-auto right-0">
        <div className="flex items-center gap-2 font-bold text-2xl tracking-tight">
           <img 
             src="https://temahatu.cl/wp-content/uploads/2023/06/Logo-Te-Mahatu_BLANCO_Mesa-de-trabajo-1.png" 
             alt="Te Mahatu Logo" 
             className="h-16 w-auto object-contain"
           />
        </div>
        <a href="#contact" className="text-sm font-semibold text-text-soft hover:text-brand-teal transition-colors">
          Contacto
        </a>
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] md:min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1512413346549-317ce52a784d?auto=format&fit=crop&q=80&w=2076" 
            alt="Grupo de surf en la playa" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ocean-night via-ocean-night/80 to-ocean-night"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 max-w-7xl">
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
            {/* Hero Copy */}
            <div className="flex-1 text-center md:text-left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-brand-teal/10 text-brand-teal text-xs font-bold tracking-wider mb-6 border border-brand-teal/20 uppercase">
                Donar es Sembrar Bienestar
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Tu donación abre <br/> <span className="text-brand-teal">oportunidades en el mar.</span>
              </h1>
              <p className="text-lg text-text-soft mb-8 leading-relaxed max-w-xl mx-auto md:mx-0">
                En Te Mahatu promovemos bienestar emocional e inclusión social a través del surf y la naturaleza. Tu aporte financia becas para niños y niñas en situación de vulnerabilidad.
              </p>
              
              <ul className="space-y-3 mb-8 text-text-soft text-sm md:text-base max-w-md mx-auto md:mx-0 text-left">
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-coral"></div>
                  Programas de surf con enfoque socioemocional
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-coral"></div>
                  Inclusión social y participación equitativa
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-coral"></div>
                  Educación ambiental y respeto por el entorno
                </li>
              </ul>
            </div>

            {/* Donation Widget */}
            <div className="w-full md:w-[420px]">
              <DonationWidget />
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT SECTION */}
      <section className="py-20 bg-ocean-deep relative">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Qué hace posible tu donación?</h2>
            <p className="text-text-soft">
              Tu aporte se convierte en experiencias significativas: un espacio seguro donde niños, niñas y jóvenes desarrollan confianza y resiliencia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactData.map((item, index) => (
              <ImpactCard key={index} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* STORY SECTION */}
      <section className="py-20 bg-ocean-night">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center gap-12 bg-ocean-deep/50 rounded-3xl overflow-hidden border border-text-border">
            <div className="w-full lg:w-1/2 h-64 lg:h-auto min-h-[400px] relative">
              <img 
                src="https://images.unsplash.com/photo-1629814429676-4d0411e3b684?auto=format&fit=crop&q=80&w=1000" 
                alt="Niño aprendiendo surf" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-brand-teal/20 mix-blend-multiply"></div>
            </div>
            <div className="w-full lg:w-1/2 p-8 lg:p-16">
              <h2 className="text-3xl font-bold mb-6">
                Una experiencia puede cambiar una semana. <span className="text-brand-coral">Y a veces, mucho más.</span>
              </h2>
              <p className="text-text-soft mb-6 leading-relaxed">
                En el mar, cada logro cuenta: atreverse a intentar, regular la frustración, seguir instrucciones, confiar en el equipo y cuidar el entorno. Con el tiempo, esos aprendizajes se trasladan a la casa, la escuela y la vida diaria.
              </p>
              <blockquote className="border-l-4 border-brand-sand pl-4 mb-8 italic text-text-main">
                "Ahora está más interesado en el mar, el cuidado del medio ambiente y el respeto por todos."
              </blockquote>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-brand-teal font-bold hover:text-brand-seafoam transition-colors underline decoration-2 underline-offset-4"
              >
                Quiero aportar a esta causa
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TRANSPARENCY & TRUST */}
      <section className="py-16 border-t border-text-border bg-ocean-night">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-sand/10 text-brand-sand mb-6">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold mb-8">Transparencia</h2>
          <div className="grid md:grid-cols-3 gap-8 text-sm text-text-soft mb-12">
            <div className="p-4 rounded-xl bg-ocean-deep border border-text-border/50">
              <strong className="block text-white text-lg mb-2">Destino</strong>
              Tu donación va directo a becas, implementación y logística.
            </div>
            <div className="p-4 rounded-xl bg-ocean-deep border border-text-border/50">
              <strong className="block text-white text-lg mb-2">Reportes</strong>
              Publicamos avances y actividades en nuestras redes constantemente.
            </div>
            <div className="p-4 rounded-xl bg-ocean-deep border border-text-border/50">
              <strong className="block text-white text-lg mb-2">Comprobantes</strong>
              Si necesitas recibo o certificado, puedes solicitarlo fácilmente.
            </div>
          </div>
        </div>
      </section>

      {/* DONATION TIERS COMPARISON */}
      <section className="py-20 bg-ocean-deep">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Elige tu forma de ayudar</h2>
            <p className="text-text-soft">Aporta una vez o acompaña cada mes</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Monthly */}
            <div className="relative p-8 rounded-3xl bg-ocean-night border-2 border-brand-teal shadow-2xl shadow-brand-teal/10 flex flex-col items-center text-center group hover:-translate-y-1 transition-transform duration-300">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-teal text-ocean-night px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                 Recomendado
               </div>
               <Calendar className="w-12 h-12 text-brand-teal mb-6" />
               <h3 className="text-2xl font-bold mb-3">Donación Mensual</h3>
               <p className="text-text-soft mb-8">Sostiene la continuidad del programa, asegura los cupos a largo plazo y permite una mejor planificación.</p>
               <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="mt-auto w-full py-3 rounded-xl bg-brand-teal text-ocean-night font-bold hover:bg-brand-seafoam transition-colors"
                >
                 Donar mensualmente
               </button>
            </div>

            {/* One Time */}
            <div className="p-8 rounded-3xl bg-ocean-night border border-text-border flex flex-col items-center text-center hover:border-text-soft transition-colors duration-300">
               <Zap className="w-12 h-12 text-brand-sand mb-6" />
               <h3 className="text-2xl font-bold mb-3">Donación Única</h3>
               <p className="text-text-soft mb-8">Ayuda de forma inmediata cubriendo necesidades puntuales como becas específicas, transporte o implementos.</p>
               <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="mt-auto w-full py-3 rounded-xl border border-text-soft text-text-soft font-bold hover:text-white hover:border-white transition-colors"
                >
                 Donar una vez
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 bg-ocean-night">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-2xl font-bold mb-8 text-center">Preguntas Frecuentes</h2>
          <FAQ items={faqData} />
        </div>
      </section>

      {/* FINAL CTA & FOOTER */}
      <footer className="bg-ocean-deep border-t border-text-border pt-16 pb-8" id="contact">
        <div className="container mx-auto px-6 max-w-4xl text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Haz posible una experiencia que deje huella.</h2>
          <p className="text-text-soft mb-8 max-w-2xl mx-auto">
            Con tu aporte, más niños, niñas y jóvenes pueden aprender, crecer y sentirse acompañados en un entorno seguro y estimulante.
          </p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="bg-brand-coral hover:bg-brand-coralDark text-white font-bold py-4 px-12 rounded-full shadow-xl shadow-brand-coral/20 text-lg transition-transform hover:scale-105"
          >
            Donar ahora
          </button>
          <p className="mt-4 text-xs text-text-soft">Toma menos de 1 minuto.</p>
        </div>

        <div className="container mx-auto px-6 pt-8 border-t border-text-border flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-left">
            <div className="flex items-center gap-2 font-bold mb-2">
              <img 
                src="https://temahatu.cl/wp-content/uploads/2023/06/Logo-Te-Mahatu_BLANCO_Mesa-de-trabajo-1.png" 
                alt="Te Mahatu Logo" 
                className="h-10 w-auto object-contain opacity-80"
              />
            </div>
            <p className="text-sm text-text-soft">Corporación Te Mahatu</p>
            <p className="text-sm text-text-soft">contacto@temahatu.cl</p>
          </div>

          <div className="flex gap-6">
            <a href="#" className="text-text-soft hover:text-brand-teal transition-colors"><Instagram className="w-6 h-6"/></a>
            <a href="#" className="text-text-soft hover:text-brand-teal transition-colors"><Facebook className="w-6 h-6"/></a>
            <a href="#" className="text-text-soft hover:text-brand-teal transition-colors"><Youtube className="w-6 h-6"/></a>
            <a href="mailto:contacto@temahatu.cl" className="text-text-soft hover:text-brand-teal transition-colors"><Mail className="w-6 h-6"/></a>
          </div>
        </div>
        <div className="text-center mt-12 text-xs text-text-border">
          &copy; {new Date().getFullYear()} Corporación Te Mahatu. Todos los derechos reservados.
        </div>
      </footer>

      {/* Sticky CTA for Mobile */}
      <StickyCTA />
    </div>
  );
}

// Local icon component wrapper to handle lucide-react heart properly
const HeartIcon: React.FC<React.ComponentProps<typeof Heart>> = (props) => (
  <Heart {...props} />
);

export default App;