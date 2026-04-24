/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, Clock, Star, Instagram, Facebook, ChevronRight, Menu as MenuIcon, X, Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { useState, type ReactNode, type MouseEvent } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

const MENU_DATA = {
  pizzas: [
    {
      name: "Basilica",
      description: "Pesto de manjericão, Mozzarella, Mascarpone, Tomate, Manjericão fresco e Grana Padano.",
      price: "12€",
      image: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "4Cheese",
      description: "Gorgonzola, Mascarpone, Mozzarella, Grana Padano, Mel e Manjericão.",
      price: "14€",
      image: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Marinara",
      description: "Tomate, alho, manjericão e azeite (VG). Adicione anchovas por +3€.",
      price: "10€",
      image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Margherita",
      description: "Mozzarella, tomate, manjericão fresco e Grana Padano.",
      price: "12€",
      image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Pepperoni",
      description: "Pepperoni, cheddar, mozzarella, tomate, manjericão e Grana Padano.",
      price: "14€",
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Serrano",
      description: "Presunto serrano, mozzarella, rúcula, tomate, creme balsâmico e Grana Padano.",
      price: "14€",
      image: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Nduja",
      description: "Nduja picante, mozzarella, rúcula, mascarpone, tomate, manjericão e Grana Padano.",
      price: "14€",
      image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=800"
    }
  ],
  salada: [
    {
      name: "Da Casa",
      description: "Salada de ingredientes sazonais com molho da casa. (VE) (GF)",
      price: "5€",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800"
    }
  ],
  doceCafe: [
    {
      name: "Brownie + Gelado",
      description: "Brownie de chocolate com gelado de baunilha artesanal (Nannarella), raspas de limão e menta.",
      price: "5.5€",
      image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Specialty Espresso",
      description: "Café de especialidade torrado localmente, opção expresso ou filtrado.",
      price: "1.5€",
      image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800"
    }
  ],
  refresco: [
    { name: "Coca-Cola / Zero (33cl)", price: "3€" },
    { name: "Ginger Beer (20cl)", price: "3€" },
    { name: "Ginger Ale (20cl)", price: "3€" },
    { name: "Ice Tea (33cl)", price: "3€" },
    { name: "Água com Gás (25cl)", price: "2.5€" },
    { name: "Água Filtrada (75cl)", price: "0€" }
  ],
  cerveja: [
    { name: "Dois Corvos Trêma (25cl/50cl)", price: "3€ / 5€", description: "Helles Lager 5% ABV" },
    { name: "Dois Corvos Matiné (25cl/50cl)", price: "4€ / 6€", description: "Session IPA 4.5% ABV" },
    { name: "Estrella Galicia (20cl/40cl)", price: "2€ / 4€", description: "Draft 5.5% ABV" },
    { name: "Maeloc Organic Cider (25cl/50cl)", price: "2.5€ / 4.5€", description: "Draft 4% ABV" }
  ]
};

const REVIEWS = [
  {
    author: "Beth Williams",
    text: "As pizzas aqui são verdadeiramente as melhores que já provei! Sabores incríveis, ingredientes de origem ética, massa leve e crocante.",
    rating: 5
  },
  {
    author: "Jeff Koller",
    text: "A pizza é fantástica, tal como discutido por outros críticos. Definitivamente vão querer pedir a vossa própria tarte.",
    rating: 5
  },
  {
    author: "Renato Lourinho",
    text: "Melhores pizzas de Lisboa!! Serviço super rápido e as pizzas são servidas em poucos minutos!",
    rating: 5
  }
];

const PHONE_NUMBER = "969 767 751";

function CopyButton({ children, className }: { children?: ReactNode, className?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: MouseEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(PHONE_NUMBER.replace(/\s/g, ''));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy!', err);
    }
  };

  return (
    <button onClick={handleCopy} className={className}>
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.span 
            key="check"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="flex items-center gap-2"
          >
            <Check size={16} /> Copiado!
          </motion.span>
        ) : (
          <motion.span 
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <Copy size={16} className={children ? '' : 'hidden'} />
            {children || <><Phone size={16} /> {PHONE_NUMBER}</>}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  return (
    <div className="min-h-screen">
      <Analytics />
      <SpeedInsights />
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-olive/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-serif font-bold tracking-tighter text-brand-olive">BASE</span>
            <div className="hidden sm:block h-6 w-px bg-brand-olive/20 mx-2" />
            <span className="hidden sm:block text-xs uppercase tracking-widest font-semibold opacity-60">Pizzaria Artesanal</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#menu" className="text-sm font-medium hover:text-brand-olive transition-colors">Menu</a>
            <a href="#reviews" className="text-sm font-medium hover:text-brand-olive transition-colors">Críticas</a>
            <a href="#contact" className="text-sm font-medium hover:text-brand-olive transition-colors">Localização</a>
            <div className="flex items-center gap-3 border-l border-brand-olive/10 pl-6">
              <a href="https://www.instagram.com/base.pizzaria" target="_blank" className="hover:text-brand-olive transition-colors opacity-70 hover:opacity-100">
                <Instagram size={18} />
              </a>
              <a href="https://www.facebook.com/base.pizzaria/" target="_blank" className="hover:text-brand-olive transition-colors opacity-70 hover:opacity-100">
                <Facebook size={18} />
              </a>
            </div>
            <CopyButton className="bg-brand-olive text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-olive/90 transition-all shadow-lg hover:shadow-brand-olive/20 min-w-[140px] flex justify-center" />
          </div>

          <button className="md:hidden text-brand-olive" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-brand-cream border-b border-brand-olive/10 px-6 py-8 flex flex-col gap-6"
          >
            <a href="#menu" onClick={() => setIsMenuOpen(false)} className="text-lg font-serif">Menu</a>
            <a href="#reviews" onClick={() => setIsMenuOpen(false)} className="text-lg font-serif">Críticas</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-serif">Localização</a>
            <div className="flex gap-6 py-2 border-y border-brand-olive/5">
              <a href="https://www.instagram.com/base.pizzaria" target="_blank" className="flex items-center gap-2 text-sm font-medium">
                <Instagram size={20} /> Instagram
              </a>
              <a href="https://www.facebook.com/base.pizzaria/" target="_blank" className="flex items-center gap-2 text-sm font-medium">
                <Facebook size={20} /> Facebook
              </a>
            </div>
            <CopyButton className="bg-brand-olive text-white px-6 py-4 rounded-xl font-bold flex justify-center">
              Copiar Número: {PHONE_NUMBER}
            </CopyButton>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <span className="text-sm font-bold tracking-wider uppercase opacity-60">5.0 (154 Críticas)</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-serif leading-[0.9] mb-8 tracking-tighter">
              A Massa Que <br />
              <span className="italic text-brand-olive">Cura a Alma.</span>
            </h1>
            <p className="text-lg md:text-xl text-brand-ink/70 mb-10 max-w-lg leading-relaxed">
              Pizzas artesanais de fermentação lenta (sourdough) com ingredientes selecionados de origem ética no coração de São Domingos de Rana.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 text-nowrap">
              <a 
                href="#menu" 
                className="inline-flex items-center justify-center gap-2 bg-brand-olive text-white px-8 py-5 rounded-2xl font-bold text-lg hover:scale-[1.02] transition-transform shadow-xl shadow-brand-olive/20"
              >
                Ver Menu & Encomendar
                <ChevronRight size={20} />
              </a>
              <div className="flex gap-2">
                <CopyButton className="inline-flex items-center justify-center gap-2 border-2 border-brand-olive text-brand-olive px-8 py-5 rounded-2xl font-bold text-lg hover:bg-brand-olive/5 transition-colors min-w-[200px]" />
                <a 
                  href="https://www.instagram.com/base.pizzaria" 
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="inline-flex items-center justify-center w-[64px] border-2 border-brand-olive/20 rounded-2xl hover:bg-brand-olive/5 transition-colors"
                >
                  <Instagram size={24} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[4rem] overflow-hidden aspect-[4/5] shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1000" 
                alt="Pizza artesanal BASE"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-gold rounded-full blur-3xl opacity-20 -z-10" />
            <div className="absolute -top-10 -right-10 w-60 h-60 bg-brand-olive rounded-full blur-3xl opacity-10 -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-brand-olive text-white py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-16">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
                <Star className="text-brand-gold" />
              </div>
              <h3 className="text-2xl font-serif">Original Sourdough</h3>
              <p className="opacity-70 leading-relaxed">
                Utilizamos massa-mãe cultivada por nós, garantindo uma crosta leve, arejada e com sabor inconfundível.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
                <MapPin className="text-brand-gold" />
              </div>
              <h3 className="text-2xl font-serif">Origem Ética</h3>
              <p className="opacity-70 leading-relaxed">
                Dos queijos de pequenos produtores aos vegetais frescos do mercado local. Qualidade sem atalhos.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
                <Clock className="text-brand-gold" />
              </div>
              <h3 className="text-2xl font-serif">Serviço Rápido</h3>
              <p className="opacity-70 leading-relaxed">
                Forno artesanal a altas temperaturas permite servir a sua pizza no ponto ideal em poucos minutos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-sm font-bold uppercase tracking-widest text-brand-olive/60">Carta Artesanal</span>
            <h2 className="text-5xl md:text-7xl mt-4 font-serif">O Nosso Menu</h2>
          </div>

          {/* Sourdough Pizzas */}
          <div className="mb-24">
            <h3 className="text-3xl md:text-4xl font-serif border-b border-brand-olive/10 pb-4 mb-12 flex items-center gap-4">
              <span className="bg-brand-olive text-white text-sm py-1 px-3 rounded-md font-sans font-bold uppercase">Pizza</span>
              Sourdough Pizza
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {MENU_DATA.pizzas.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="aspect-[4/3] rounded-[2rem] overflow-hidden mb-6 relative shadow-sm group-hover:shadow-xl transition-all border border-brand-olive/5">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full font-bold text-brand-olive shadow-sm">
                      {item.price}
                    </div>
                  </div>
                  <h4 className="text-2xl font-serif font-bold mb-2">{item.name}</h4>
                  <p className="text-brand-ink/60 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mb-24">
            <h3 className="text-3xl md:text-4xl font-serif border-b border-brand-olive/10 pb-4 mb-12 flex items-center gap-4">
              <span className="bg-brand-olive text-white text-sm py-1 px-3 rounded-md font-sans font-bold uppercase">Salada</span>
              Salada
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {MENU_DATA.salada.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="aspect-[4/3] rounded-[2rem] overflow-hidden mb-6 relative shadow-sm group-hover:shadow-xl transition-all border border-brand-olive/5">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full font-bold text-brand-olive shadow-sm">
                      {item.price}
                    </div>
                  </div>
                  <h4 className="text-2xl font-serif font-bold mb-2">{item.name}</h4>
                  <p className="text-brand-ink/60 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Doce & Café */}
          <div className="mb-24">
            <h3 className="text-3xl md:text-4xl font-serif border-b border-brand-olive/10 pb-4 mb-12 flex items-center gap-4">
              <span className="bg-brand-olive text-white text-sm py-1 px-3 rounded-md font-sans font-bold uppercase">Doce</span>
              Doce & Café
            </h3>
            <div className="grid md:grid-cols-2 gap-10">
              {MENU_DATA.doceCafe.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="flex flex-col sm:flex-row gap-8 bg-brand-cream/30 p-6 rounded-[2rem] border border-brand-olive/5"
                >
                  <div className="w-full sm:w-40 aspect-square rounded-2xl overflow-hidden shadow-md shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-2xl font-serif font-bold">{item.name}</h4>
                      <span className="font-bold text-brand-olive">{item.price}</span>
                    </div>
                    <p className="text-brand-ink/60 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Refrescos */}
          <div>
            <h3 className="text-3xl md:text-4xl font-serif border-b border-brand-olive/10 pb-4 mb-12 flex items-center gap-4">
              <span className="bg-brand-olive text-white text-sm py-1 px-3 rounded-md font-sans font-bold uppercase">Bebida</span>
              Refresco
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-24">
              {MENU_DATA.refresco.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-4 border-b border-brand-olive/5">
                  <span className="font-medium">{item.name}</span>
                  <span className="font-bold text-brand-olive">{item.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Cerveja & Sidra */}
          <div>
            <h3 className="text-3xl md:text-4xl font-serif border-b border-brand-olive/10 pb-4 mb-12 flex items-center gap-4">
              <span className="bg-brand-olive text-white text-sm py-1 px-3 rounded-md font-sans font-bold uppercase">Álcool</span>
              Cerveja & Sidra
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {MENU_DATA.cerveja.map((item, index) => (
                <div key={index} className="p-6 bg-brand-cream/30 rounded-2xl border border-brand-olive/5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-lg">{item.name}</span>
                    <span className="font-bold text-brand-olive">{item.price}</span>
                  </div>
                  <p className="text-xs opacity-60 font-medium">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="bg-brand-cream border-y border-brand-olive/10 py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/3">
              <h2 className="text-5xl font-serif leading-tight mb-8">O que dizem os <br /><span className="italic text-brand-olive">nossos clientes.</span></h2>
              <div className="bg-white/50 p-6 rounded-3xl inline-block shadow-sm">
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-3xl font-bold">5.0</span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="fill-brand-gold text-brand-gold" />
                    ))}
                  </div>
                </div>
                <p className="text-sm opacity-60 font-medium tracking-wide">Classificação Google Maps</p>
                <div className="flex flex-col gap-2 mt-6">
                  <a 
                    href="https://www.tripadvisor.pt/Restaurant_Review-g7744165-d33036025-Reviews-Base_Pizzaria-Sao_Domingos_de_Rana_Lisbon_District_Central_Portugal.html"
                    target="_blank"
                    className="flex items-center gap-2 text-xs font-bold bg-white px-4 py-2 rounded-xl hover:shadow-md transition-all border border-brand-olive/5"
                  >
                    <ExternalLink size={12} /> Ver no TripAdvisor
                  </a>
                  <a 
                    href="https://pt.restaurantguru.com/The-Pizza-Place-Sao-Domingos-de-Rana"
                    target="_blank"
                    className="flex items-center gap-2 text-xs font-bold bg-white px-4 py-2 rounded-xl hover:shadow-md transition-all border border-brand-olive/5"
                  >
                    <ExternalLink size={12} /> Ver no Restaurant Guru
                  </a>
                </div>
              </div>
            </div>
            
            <div className="lg:w-2/3 grid sm:grid-cols-2 gap-6">
              {REVIEWS.slice(0, 2).map((review, i) => (
                <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border border-brand-olive/5 relative">
                  <div className="absolute top-4 right-8 text-6xl font-serif text-brand-olive/10">“</div>
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-brand-gold text-brand-gold" />
                    ))}
                  </div>
                  <p className="text-brand-ink/80 italic mb-6 leading-relaxed">“{review.text}”</p>
                  <p className="font-bold text-brand-olive">— {review.author}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Location */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-7xl mx-auto bg-brand-ink text-white rounded-[4rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl">
          <div className="lg:w-1/2 p-12 lg:p-20 flex flex-col justify-between">
            <div>
              <h2 className="text-5xl font-serif mb-8">Onde Estamos</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="mt-1"><MapPin className="text-brand-gold" size={24}/></div>
                  <div>
                    <p className="text-xl font-medium">R. Melvin Jones 166A</p>
                    <p className="opacity-60">2785-717 São Domingos de Rana</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1"><Clock className="text-brand-gold" size={24}/></div>
                  <div>
                    <p className="text-xl font-medium">Horário de Funcionamento</p>
                    <p className="opacity-60">Terça a Domingo: 18:00 – 23:00</p>
                    <p className="opacity-60">Encerrado Segunda-Feira</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1"><Phone className="text-brand-gold" size={24}/></div>
                  <div>
                    <p className="text-xl font-medium">Reservas e Pedidos</p>
                    <CopyButton className="text-2xl font-bold hover:text-brand-gold transition-colors block text-left" />
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1"><Mail className="text-brand-gold" size={24}/></div>
                  <div>
                    <p className="text-xl font-medium">Contacte-nos</p>
                    <a href="mailto:Base166a.pizzaria@gmail.com" className="opacity-60 hover:text-brand-gold transition-colors">Base166a.pizzaria@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 flex gap-4">
              <a href="https://maps.google.com" target="_blank" className="bg-white/10 hover:bg-white/20 px-8 py-4 rounded-xl transition-colors font-bold text-sm">
                Abrir no Google Maps
              </a>
            </div>
          </div>
          
          <div className="lg:w-1/2 bg-brand-olive/20 relative min-h-[400px]">
             <img 
               src="https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&q=80&w=1200" 
               alt="Mapa Localização" 
               className="w-full h-full object-cover opacity-50 grayscale mix-blend-overlay"
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
               <div className="bg-brand-ink/90 backdrop-blur p-10 rounded-3xl border border-white/10 shadow-2xl">
                 <MapPin size={48} className="text-brand-gold mx-auto mb-4" />
                 <p className="font-bold text-xl uppercase tracking-widest text-white">Base de Operações</p>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-brand-olive/10 px-6 text-center">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <span className="text-3xl font-serif font-bold tracking-tighter text-brand-olive mb-6 tracking-widest">B A S E</span>
          <div className="flex gap-4 mb-8">
            <a href="https://www.instagram.com/base.pizzaria" target="_blank" className="w-10 h-10 border border-brand-olive/10 rounded-full flex items-center justify-center hover:bg-brand-olive hover:text-white transition-all">
              <Instagram size={18} />
            </a>
            <a href="https://www.facebook.com/base.pizzaria/" target="_blank" className="w-10 h-10 border border-brand-olive/10 rounded-full flex items-center justify-center hover:bg-brand-olive hover:text-white transition-all">
              <Facebook size={18} />
            </a>
            <a href="mailto:Base166a.pizzaria@gmail.com" className="w-10 h-10 border border-brand-olive/10 rounded-full flex items-center justify-center hover:bg-brand-olive hover:text-white transition-all">
              <Mail size={18} />
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-8 mb-8 text-sm font-medium opacity-60 uppercase tracking-widest">
            <button onClick={() => setShowPrivacy(true)} className="hover:opacity-100 transition-opacity cursor-pointer">Privacidade</button>
            <button onClick={() => setShowTerms(true)} className="hover:opacity-100 transition-opacity cursor-pointer">Termos</button>
            <a href="#" className="hover:opacity-100 transition-opacity">Recolha Móvel</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Acessibilidade</a>
          </div>
          <p className="text-xs opacity-40 font-medium">© 2026 BASE Pizzaria. Todos os direitos reservados. Ingredientes de origem ética.</p>
        </div>
      </footer>

      {/* Modals */}
      <AnimatePresence>
        {(showPrivacy || showTerms) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-brand-ink/80 backdrop-blur-sm"
            onClick={() => { setShowPrivacy(false); setShowTerms(false); }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-[2rem] p-10 max-w-2xl w-full max-h-[80vh] overflow-y-auto relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => { setShowPrivacy(false); setShowTerms(false); }}
                className="absolute top-6 right-6 text-brand-ink/40 hover:text-brand-olive transition-colors"
              >
                <X size={24} />
              </button>
              
              {showPrivacy ? (
                <div className="prose prose-sm">
                  <h2 className="text-3xl font-serif mb-6">Política de Privacidade</h2>
                  <div className="space-y-4 opacity-70">
                    <p>A sua privacidade é importante para nós. Na BASE Pizzaria, respeitamos a sua privacidade em relação a qualquer informação que possamos recolher.</p>
                    <p>Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento.</p>
                    <p>Não partilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei.</p>
                    <p>O nosso site pode ter links para sites externos que não são operados por nós. Esteja ciente de que não temos controlo sobre o conteúdo e práticas desses sites e não podemos aceitar responsabilidade pelas suas respetivas políticas de privacidade.</p>
                  </div>
                </div>
              ) : (
                <div className="prose prose-sm">
                  <h2 className="text-3xl font-serif mb-6">Termos de Serviço</h2>
                  <div className="space-y-4 opacity-70">
                    <p>Ao aceder ao site BASE Pizzaria, concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis ​​e concorda que é responsável pelo cumprimento de todas as leis locais aplicáveis.</p>
                    <p>Os materiais contidos neste site são protegidos pelas leis de direitos autorais e marcas comerciais aplicáveis.</p>
                    <p>É concedida permissão para descarregar temporariamente uma cópia dos materiais no site da BASE Pizzaria apenas para visualização transitória pessoal e não comercial.</p>
                    <p>Em nenhum caso a BASE Pizzaria ou os seus fornecedores serão responsáveis ​​por quaisquer danos decorrentes do uso ou da incapacidade de usar os materiais em BASE Pizzaria.</p>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
