'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, Mail, Shield, Zap, Target, ArrowRight, Users, Play, Award, CheckCircle2, FileText, Timer, BarChart, Calendar, MessageCircle, Trophy } from 'lucide-react'

export default function KMCoachLanding() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    alert('¡Suscripción simulada! Aquí conectaremos tu sistema de email.')
    setEmail('')
  }

  const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 hover:text-white cursor-pointer transition-colors">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  )

  return (
    <div className="bg-[#0B1121] text-white min-h-screen font-sans selection:bg-blue-500/30">
      
      {/* NAVBAR */}
      <nav className="fixed w-full z-50 bg-[#0B1121]/90 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-black tracking-tighter">
          KM <span className="text-blue-500">COACH</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-300">
          <a href="#" className="hover:text-white transition-colors">INICIO</a>
          <a href="#filosofia" className="hover:text-white transition-colors">FILOSOFÍA</a>
          <a href="#proceso" className="hover:text-white transition-colors">MI PROCESO</a>
          <a href="#sobre-mi" className="hover:text-white transition-colors">SOBRE MÍ</a>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex gap-3 text-slate-400">
            <a href="https://instagram.com/kevinmoran_coach" target="_blank" rel="noopener noreferrer">
              <InstagramIcon />
            </a>
          </div>
          <a href="https://wa.me/34658106671" target="_blank" rel="noopener noreferrer" className="bg-white text-[#0B1121] px-5 py-2.5 rounded-sm font-bold text-sm hover:bg-slate-200 transition-colors">
            EMPIEZA AHORA
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 px-6 min-h-[90vh] flex items-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-8 bg-blue-500"></div>
              <span className="text-blue-500 font-bold tracking-widest text-xs uppercase">Preparador Físico · KM Coach</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.05] mb-6 tracking-tight">
              ¿LLEGAS <br />
              <span className="text-blue-500">LENTO</span> <br />
              AL BALÓN?
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-4 max-w-lg leading-relaxed">
              El 90% de los futbolistas entrenan como maratonistas y se preguntan por qué se rompen cada 3 partidos.
            </p>
            <p className="text-lg md:text-xl font-bold text-white mb-10">
              Velocidad real. Fuerza real. Sin llegar fundido al domingo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#proceso" className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-sm font-bold flex items-center justify-center gap-2 transition-all hover:scale-105">
                QUIERO RENDIR MÁS <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#regalo" className="bg-transparent border border-slate-600 hover:border-white text-white px-8 py-4 rounded-sm font-bold flex items-center justify-center gap-2 transition-all hover:bg-white/5">
                <Mail className="w-5 h-5" /> SUSCRÍBETE GRATIS
              </a>
            </div>
            
            <div className="mt-12 flex items-center gap-4 border-t border-slate-800 pt-6">
              <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <div className="font-bold text-lg">+340 <span className="font-normal text-slate-400 text-sm">futbolistas</span></div>
                <div className="text-sm text-slate-500">entrenando con método KM Coach</div>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md aspect-square rounded-full bg-blue-600/10 border border-blue-500/20 flex items-center justify-center overflow-hidden shadow-2xl shadow-blue-500/10">
                <img src="/hero.png" alt="Kevin Morán Coach" className="absolute inset-0 w-full h-full object-cover z-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1121] via-transparent to-transparent z-10"></div>
                <div className="z-20 relative text-center mt-auto pb-8">
                    <span className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold text-sm tracking-wider shadow-lg">CRITERIO CAFYD</span>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* EL PROBLEMA - STATS */}
      <section id="filosofia" className="py-24 px-6 border-t border-slate-800 bg-[#0B1121]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-8 bg-blue-500"></div>
              <span className="text-slate-500 font-bold tracking-widest text-xs uppercase">El Problema</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-8">
              LA VELOCIDAD <br />
              LINEAL <span className="text-blue-500">FABRICA</span> <br />
              LOS GOLES
            </h2>
            <p className="text-slate-300 text-lg mb-6 leading-relaxed">
              Faude (2012): el <span className="font-bold text-white">96% de los goles</span> en fútbol de élite se producen tras acciones de sprint lineal de menos de 30 metros.
            </p>
            <p className="text-slate-400 text-lg leading-relaxed">
              Mientras tú haces circuitos de conos y "cardio saltando", el que llega antes al balón mete el gol. Así de sencillo.
            </p>
          </div>

          <div className="bg-[#121A30] border border-slate-800 rounded-xl p-8 md:p-12 shadow-2xl">
            <div className="flex items-center gap-3 mb-10 text-slate-400 font-bold tracking-widest text-xs uppercase">
              <BarChart className="w-4 h-4 text-blue-500" /> DATOS QUE NO MIENTEN
            </div>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6 border-b border-slate-800 pb-8">
                <div className="text-5xl font-black text-blue-400 w-24">96%</div>
                <div className="text-slate-400 text-sm md:text-base mt-2">de los goles nacen en sprints lineales &lt; 30m (Faude, 2012)</div>
              </div>
              <div className="flex items-start gap-6 border-b border-slate-800 pb-8">
                <div className="text-5xl font-black text-blue-400 w-24">1RM</div>
                <div className="text-slate-400 text-sm md:text-base mt-2">en sentadilla predice directamente tu velocidad de sprint (Wisløff, 2004)</div>
              </div>
              <div className="flex items-start gap-6">
                <div className="text-5xl font-black text-blue-400 w-24">3x</div>
                <div className="text-slate-400 text-sm md:text-base mt-2">menos lesiones musculares con protocolo excéntrico específico</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LO QUE REALMENTE IMPORTA - 3 CARDS */}
      <section className="py-20 px-6 bg-[#0B1121]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="text-slate-500 font-bold tracking-widest text-xs uppercase block mb-4">Top de capacidades</span>
            <h2 className="text-3xl md:text-4xl font-black mb-4">LO QUE REALMENTE <span className="text-blue-500">IMPORTA</span></h2>
            <p className="text-slate-400">El 90% de los futbolistas nunca trabajan estas 3 cualidades de forma correcta.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { num: '01', title: 'FUERZA MÁXIMA INFERIOR', desc: 'El motor del sprint. Wisløff (2004) demostró correlación directa entre el 1RM en sentadilla y la velocidad de sprint.', icon: <Zap className="w-5 h-5" /> },
              { num: '02', title: 'PLIOMETRÍA REACTIVA', desc: 'Stiffness y tiempo de contacto. No saltamos alto; tocamos el suelo menos tiempo. Un futbolista reactivo gana la carrera.', icon: <Target className="w-5 h-5" /> },
              { num: '03', title: 'FUERZA EXCÉNTRICA', desc: 'El gran olvidado. Frena lesiones de isquiosurales y rodilla, mejora la deceleración y el cambio de dirección.', icon: <Shield className="w-5 h-5" /> }
            ].map((card, i) => (
              <div key={i} className="bg-[#121A30] border border-slate-800 hover:border-blue-500 transition-colors p-8 rounded-xl flex flex-col justify-between shadow-xl">
                <div>
                  <div className="text-6xl font-black text-[#1E293B] mb-6">{card.num}</div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-blue-500">{card.icon}</div>
                    <h3 className="font-bold text-lg text-white">{card.title}</h3>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 bg-[#121A30] border border-slate-800 rounded-xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <span className="text-slate-500 font-bold tracking-widest text-xs uppercase block mb-4">La Verdad Incómoda</span>
              <h2 className="text-3xl font-black mb-4">EL CARDIO NO TE HACE <span className="text-blue-500">MÁS RÁPIDO</span></h2>
              <p className="text-slate-400 leading-relaxed">El fútbol es un deporte de alta intensidad intermitente. Entrenar tu sistema aeróbico como corredor de fondo es el mayor error. Microdosis, intensidad, recuperación. Ese es el juego.</p>
            </div>
            <div className="w-full md:w-1/3 aspect-video bg-blue-900/10 border border-slate-800 rounded-lg flex items-center justify-center">
              <Play className="w-12 h-12 text-slate-700" />
            </div>
          </div>
        </div>
      </section>

      {/* LEAD MAGNET - REGALO */}
      <section id="regalo" className="py-24 px-6 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-[#0B1121] border-y border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div className="aspect-[4/5] bg-blue-900/20 rounded-2xl border border-blue-500/20 relative overflow-hidden flex items-center justify-center shadow-2xl">
            <img src="/regalo.jpeg" alt="Regalo Entrenamiento KM" className="absolute inset-0 w-full h-full object-cover z-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1121] via-[#0B1121]/30 to-transparent z-10"></div>
            <div className="absolute bottom-6 right-6 bg-blue-600 p-4 rounded-lg max-w-[200px] shadow-2xl z-20">
              <div className="flex items-center gap-2 mb-2 font-black text-yellow-300 text-sm">
                <Award className="w-4 h-4" /> REGALO KM
              </div>
              <p className="text-xs text-white">Al adquirir el programa KM, es tuyo.</p>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6 text-slate-400 font-bold tracking-widest text-xs uppercase bg-[#121A30] w-max px-4 py-2 rounded-full border border-slate-800">
              <Mail className="w-4 h-4" /> SUSCRIPCIÓN GRATUITA
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
              ENTRENA SIN <br />
              <span className="text-blue-500">ROMPERTE</span>
            </h2>
            <p className="text-slate-300 mb-8 leading-relaxed">
              Suscríbete y recibe contenido exclusivo basado en ciencia del rendimiento para futbolistas.
            </p>

            <div className="bg-[#121A30] border border-blue-500/30 rounded-xl p-6 mb-8 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-slate-800 rounded-lg flex flex-shrink-0 items-center justify-center">
                  <Award className="w-6 h-6 text-yellow-500" />
                </div>
                <div>
                  <div className="text-yellow-500 font-bold text-xs mb-1 uppercase tracking-wider">Regalo al adquirir el programa KM</div>
                  <h3 className="font-bold text-white mb-2">Rutina de Prevención de Lesiones</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">Un protocolo completo de prevención diseñado específicamente para futbolistas. Isquiosurales, rodilla, tobillo y cadena posterior.</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 relative z-20">
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Tu email de futbolista serio" 
                className="flex-1 bg-[#121A30] border border-slate-700 rounded-md px-5 py-4 focus:outline-none focus:border-blue-500 text-white transition-colors"
              />
              <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-8 py-4 rounded-md flex items-center justify-center gap-2 transition-colors">
                <Mail className="w-5 h-5" /> SUSCRIBIRME
              </button>
            </form>
            <p className="text-xs text-slate-600 mt-4">Sin spam. Solo ciencia del entrenamiento.</p>
          </div>
        </div>
      </section>

      {/* MI PROCESO */}
      <section id="proceso" className="py-24 px-6 bg-white text-slate-900 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-[1px] w-8 bg-blue-500"></div>
              <span className="text-slate-500 font-bold tracking-widest text-xs uppercase">Cómo Trabajo Contigo</span>
              <div className="h-[1px] w-8 bg-blue-500"></div>
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 text-slate-950">TU PROCESO, <br /><span className="text-blue-500">PASO A PASO</span></h2>
            <p className="text-slate-700 text-lg max-w-2xl mx-auto">
              Nada al azar. Cada fase tiene un propósito científico. Así transformo un futbolista amateur en un jugador que rinde de verdad.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              { num: '01', title: 'EVALUACIÓN INICIAL', sub: 'FORMULARIO DE DIAGNÓSTICO', desc: 'Antes de entrenar, te conocemos. Historial de lesiones, nivel actual, objetivos, calendario.', icon: <FileText className="w-5 h-5" /> },
              { num: '02', title: '5 TESTS FIFA', sub: 'MEDICIÓN OBJETIVA', desc: 'Aplicamos el protocolo FIFA: sprint 10m, sprint 30m, salto CMJ, agilidad y resistencia.', icon: <Timer className="w-5 h-5" /> },
              { num: '03', title: 'INFORME KM', sub: 'TU DIAGNÓSTICO', desc: 'Recibes un informe completo con tus resultados, tus puntos fuertes y limitaciones.', icon: <BarChart className="w-5 h-5" /> },
              { num: '04', title: 'PLANIFICACIÓN 100% INDIVIDUAL', sub: 'TU PLAN EXCLUSIVO', desc: 'Diseño tu microciclo adaptado a tu calendario. Fuerza, pliometría y excéntrico exactos.', icon: <Calendar className="w-5 h-5" /> },
              { num: '05', title: 'SEGUIMIENTO CONSTANTE', sub: 'CONTACTO SEMANAL', desc: 'Ajusto cargas, resuelvo dudas y regulo el entrenamiento según cómo te sientes.', icon: <MessageCircle className="w-5 h-5" /> },
              { num: '06', title: 'REVISIÓN DE TESTS', sub: 'RESULTADOS MEDIBLES', desc: 'Volvemos a pasar los Tests FIFA. Los números demuestran el progreso real.', icon: <Trophy className="w-5 h-5" /> }
            ].map((step, i) => (
              <div key={i} className="bg-white border border-slate-100 rounded-2xl p-8 shadow-lg hover:shadow-blue-500/10 transition-all flex flex-col h-full relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-slate-100 group-hover:bg-blue-500 transition-colors"></div>
                <div className="flex justify-between items-start mb-6">
                  <div className="text-6xl font-black text-slate-100 group-hover:text-blue-50 transition-colors">{step.num}</div>
                  <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center shadow-lg">
                    {step.icon}
                  </div>
                </div>
                <h3 className="font-black text-slate-950 text-xl mb-1">{step.title}</h3>
                <p className="text-blue-600 font-bold text-xs tracking-wider mb-4">{step.sub}</p>
                <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#0B1121] rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl">
            <div className="flex-1">
              <span className="text-blue-400 font-bold tracking-widest text-xs uppercase block mb-2">¿Quieres saber más?</span>
              <h3 className="text-3xl font-black text-white mb-4">6 PASOS. <span className="text-blue-500">RESULTADOS REALES.</span></h3>
              <p className="text-slate-400 max-w-xl">Cada futbolista que pasa por este proceso llega más rápido al balón y rinde cuando importa.</p>
            </div>
            <div className="flex flex-col gap-4 w-full md:w-auto min-w-[280px]">
              <a href="https://wa.me/34658106671" target="_blank" rel="noopener noreferrer" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-md text-center flex items-center justify-center gap-2 transition-colors hover:scale-105">
                <MessageCircle className="w-5 h-5" /> CONTACTAR POR WHATSAPP
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE MÍ */}
      <section id="sobre-mi" className="py-24 px-6 bg-[#060A14] border-t border-slate-800">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
          
          <div className="mb-16 relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-8 bg-blue-500"></div>
              <span className="text-slate-500 font-bold tracking-widest text-xs uppercase">Quién hay detrás</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">NO TE ENTRENA <br /><span className="text-blue-500">ALGUIEN QUE</span> <br />LEYÓ UN LIBRO.</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <div className="mb-8">
                <h3 className="text-3xl font-black uppercase mb-1 text-white">Kevin Morán</h3>
                <p className="text-blue-500 font-bold text-xs tracking-widest uppercase">KM Coach · CCAFYD · Jugador en activo</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {/* Entrenador JPG */}
                <div className="aspect-[3/4] bg-slate-800 rounded-xl relative overflow-hidden group border border-slate-700 shadow-xl">
                  <img src="/entrenador.JPG" alt="Kevin Morán Entrenador" className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-blue-900/30 group-hover:bg-transparent transition-colors z-10"></div>
                  <div className="absolute bottom-4 left-4 bg-[#0B1121] text-blue-400 text-xs font-bold px-3 py-1 rounded-sm border border-slate-700 z-20">ENTRENADOR</div>
                </div>
                {/* Jugador JPG */}
                <div className="aspect-[3/4] bg-slate-800 rounded-xl relative overflow-hidden group border border-slate-700 shadow-xl mt-8">
                  <img src="/jugador.jpeg" alt="Kevin Morán Jugador" className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-blue-900/30 group-hover:bg-transparent transition-colors z-10"></div>
                  <div className="absolute bottom-4 left-4 bg-[#0B1121] text-blue-400 text-xs font-bold px-3 py-1 rounded-sm border border-slate-700 z-20">JUGADOR</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: 'SELECCIÓN VALENCIANA', sub: 'Infantiles a juveniles', icon: <Target className="w-4 h-4" /> },
                  { title: 'DIVISIÓN HONOR JUVENIL', sub: 'Máxima categoría', icon: <Award className="w-4 h-4" /> },
                  { title: 'DEBUT CON 17 AÑOS', sub: '3ª División Nacional', icon: <Zap className="w-4 h-4" /> },
                  { title: 'ACTUALMENTE PREFERENTE', sub: 'Zona Valencia (Sigue en activo)', icon: <CheckCircle2 className="w-4 h-4" /> },
                  { title: 'ENTRENADOR FÚTBOL', sub: 'Fútbol sala + fútbol 11', icon: <Users className="w-4 h-4" /> },
                  { title: 'LICENCIADO CCAFYD', sub: 'Univ. Católica Valencia', icon: <FileText className="w-4 h-4" /> }
                ].map((item, i) => (
                  <div key={i} className="bg-[#0B1121] border border-slate-800 p-4 rounded-lg hover:border-blue-800 transition-colors">
                    <div className="text-blue-500 mb-3">{item.icon}</div>
                    <h4 className="font-bold text-sm mb-1 text-white">{item.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-10 border-l border-slate-800 pl-8 lg:pl-12 text-slate-300">
              <div>
                <span className="text-blue-500 font-bold tracking-widest text-xs uppercase block mb-3">El Camino</span>
                <p className="leading-relaxed">
                  Si eres futbolista, me identifico contigo. Fui subiendo escalón a escalón hasta llegar a la <span className="font-bold text-white">Selección Valenciana</span>.
                </p>
              </div>

              <div>
                <span className="text-blue-500 font-bold tracking-widest text-xs uppercase block mb-3">El Salto</span>
                <p className="leading-relaxed">
                  Competí en <span className="font-bold text-white">Juvenil División de Honor</span> y debuté en <span className="font-bold text-white">3ª División</span> con 17 años porque entendí que el físico marca la diferencia.
                * Hoy sigo en activo en <span className="font-bold text-white">Preferente de Valencia</span>, aplico lo que enseño cada semana.
                </p>
              </div>

              <div>
                <span className="text-blue-500 font-bold tracking-widest text-xs uppercase block mb-3">La Ciencia Detrás</span>
                <p className="leading-relaxed">
                  Soy <span className="font-bold text-white">Licenciado en CCAFYD</span>. No me guío por modas, sino por la evidencia científica del rendimiento.
                </p>
              </div>

              <div className="bg-[#0B1121] border border-slate-800 p-8 rounded-xl mt-12 relative shadow-2xl">
                <div className="text-6xl text-blue-500 font-serif absolute -top-6 left-6 leading-none">"</div>
                <p className="text-xl md:text-2xl font-bold italic mt-4 mb-4 leading-relaxed text-white">
                  No te vendo sudar por sudar. Te vendo rendir más cuando más lo necesitas: en los 90 minutos del domingo.
                </p>
                <p className="text-blue-500 font-bold text-sm">— Kevin Morán, KM Coach</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-6 relative z-20">
                <a href="https://wa.me/34658106671" target="_blank" rel="noopener noreferrer" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-md flex items-center justify-center gap-2 transition-colors hover:scale-105 shadow-lg shadow-blue-500/20">
                  <MessageCircle className="w-5 h-5" /> HABLAR POR WHATSAPP
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#04070D] pt-20 pb-10 px-6 border-t border-slate-800/50 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 border-b border-slate-800/50 pb-16 relative z-10">
          <div>
            <div className="text-3xl font-black tracking-tighter mb-4 text-white">
              KM <span className="text-blue-500">COACH</span>
            </div>
            <p className="text-slate-500 text-xs font-bold tracking-widest uppercase mb-4">ENTRENA CON MÉTODO. MEJORA CON CIENCIA.</p>
            <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-sm">
              Preparación física basada en evidencia científica para futbolistas que quieren rendir más y lesionarse menos. Hecho por un CAFYD en activo.
            </p>
            <div className="flex gap-3">
              <a href="https://instagram.com/kevinmoran_coach" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-md bg-slate-800 flex items-center justify-center hover:bg-blue-500 transition-colors text-slate-400 hover:text-white border border-slate-700">
                <InstagramIcon />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-slate-500 text-xs font-bold tracking-widest uppercase mb-6">Navegación</h4>
            <ul className="space-y-4 text-slate-300 text-sm">
              <li><a href="#" className="hover:text-blue-500 transition-colors">Inicio</a></li>
              <li><a href="#filosofia" className="hover:text-blue-500 transition-colors">Filosofía CAFYD</a></li>
              <li><a href="#regalo" className="hover:text-blue-500 transition-colors">Rutina Gratuita</a></li>
              <li><a href="#proceso" className="hover:text-blue-500 transition-colors">Mi Proceso</a></li>
              <li><a href="#sobre-mi" className="hover:text-blue-500 transition-colors">Sobre Mí</a></li>
            </ul>
          </div>

          <div>
            <div className="bg-[#0B1121] border border-slate-800 rounded-xl p-6 shadow-xl">
              <span className="text-blue-500 font-bold tracking-widest text-xs uppercase block mb-2">¿Hablamos?</span>
              <h4 className="font-bold text-white mb-4">CONTACTO DIRECTO</h4>
              <p className="text-slate-400 text-sm mb-6 max-w-xs">Si tienes dudas sobre el programa o quieres un diagnóstico previo, escríbeme.</p>
              
              <div className="space-y-3">
                <a href="https://wa.me/34658106671" target="_blank" rel="noopener noreferrer" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded text-sm text-center flex items-center justify-center gap-2 transition-colors w-full">
                  <MessageCircle className="w-4 h-4" /> 658 106 671
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600 relative z-10">
          <p>© 2026 · Kevin Morán (KM Coach) · Todos los derechos reservados</p>
          <p>Ciencia aplicada al fútbol. Hecho en Valencia.</p>
        </div>
      </footer>
    </div>
  )
}