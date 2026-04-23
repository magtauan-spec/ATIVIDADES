/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  XSquare, 
  Play, 
  Clock, 
  Gift, 
  BookOpen, 
  Gamepad2, 
  RefreshCw, 
  AlertTriangle,
  ChevronDown,
  ShieldCheck,
  Star,
  Check
} from 'lucide-react';
import { motion } from 'motion/react';
import { fbPixelEvents } from './lib/fbPixel';

const VturbSmartPlayer = 'vturb-smartplayer' as any;

export default function App() {
  const [timeLeft, setTimeLeft] = useState(456); // Seconds for 07:36

  useEffect(() => {
    // VTurb Player Script
    const script = document.createElement("script");
    script.src = "https://scripts.converteai.net/9cfdb981-6f9a-4c0d-99ca-c6e45df13aad/players/69e71546b056e24c5d34a805/v4/player.js";
    script.async = true;
    document.head.appendChild(script);

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    
    // FB PageView
    fbPixelEvents.pageView();
    
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return {
      mins: String(mins).padStart(2, '0'),
      secs: String(secs).padStart(2, '0')
    };
  };

  const time = formatTime(timeLeft);

  return (
    <div className="min-h-screen overflow-x-hidden selection:bg-[#0ea5e9]/20">
      {/* Red Countdown Banner */}
      <div className="bg-[#e11d48] text-white py-2 px-4 fixed top-0 left-0 right-0 z-50 flex items-center justify-center gap-2 font-bold text-[10px] sm:text-xs md:text-base shadow-lg">
        <span className="uppercase flex items-center gap-1 text-center">
          📚 OFERTA DIA MUNDIAL DO LIVRO — EXPIRA EM:
        </span>
        <div className="flex gap-1 items-center">
          <div className="bg-white text-[#e11d48] px-2 py-0.5 rounded shadow-sm">{time.mins}</div>
          <span>:</span>
          <div className="bg-white text-[#e11d48] px-2 py-0.5 rounded shadow-sm">{time.secs}</div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-8 pt-16 md:pt-20">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="heading-bold text-3xl sm:text-4xl md:text-6xl text-slate-800 leading-[1.15] mb-8">
            <span className="text-[#0ea5e9]">+500 Atividades Dinâmicas</span> que Fazem Seus Alunos Escreverem com <br className="hidden md:block" />
            <span className="text-[#0ea5e9]">Clareza</span> e <span className="text-[#0ea5e9]">Pontuação de Verdade</span>
          </h1>

          <div className="mb-12 flex justify-center">
            <button 
              onClick={() => {
                fbPixelEvents.lead('Hero CTA');
                document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-[#0ea5e9] text-white py-3 px-6 rounded-full font-black text-lg md:text-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2 group cursor-pointer active:scale-95"
            >
              👇 Quero Acessar Agora 👇
            </button>
          </div>

          <div className="mb-12 flex justify-center">
            <VturbSmartPlayer 
              id="vid-69e71546b056e24c5d34a805" 
              style={{ display: 'block', margin: '0 auto', width: '100%', maxWidth: '400px' }}
            ></VturbSmartPlayer>
          </div>
        </div>

        {/* Benefits Pills */}
        <div className="flex flex-col gap-3 mb-16 max-w-xl mx-auto">
          {[
            { text: "Ensina o aluno a usar ponto, vírgula e parágrafo na prática", delay: 0 },
            { text: "Faz o aluno parar de travar na hora de escrever", delay: 0.1 },
            { text: "Transforma redações confusas em textos organizados", delay: 0.2 },
            { text: "Para 1º ao 5º Ano — funciona em qualquer turma", delay: 0.3 },
            { text: "Alinhadas à BNCC e Provinha Brasil", delay: 0.4 }
          ].map((benefit, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: benefit.delay }}
              className="bg-[#10b981] text-white py-3 px-6 rounded-full font-black flex items-center justify-center md:justify-start gap-3 shadow-[0_4px_0_rgb(5,150,105)] active:translate-y-0.5 active:shadow-none transition-all"
            >
              <CheckCircle2 size={24} className="shrink-0" />
              <span className="text-sm md:text-base leading-tight uppercase tracking-tight">{benefit.text}</span>
            </motion.div>
          ))}
        </div>

        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
            Transforme suas aulas de <span className="text-[#0ea5e9] font-bold">Produção de Texto</span> em experiências que os alunos <span className="text-[#0ea5e9] font-bold underline decoration-2 underline-offset-4">escrevem, revisam e evoluem</span> — sem passar horas planejando do zero.
          </p>
          <div className="mt-12">
            <motion.button 
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#10b981] text-white py-5 md:py-6 px-8 md:px-12 rounded-2xl font-black text-xl md:text-3xl shadow-[0_8px_0_rgb(5,150,105)] hover:brightness-110 active:translate-y-1 active:shadow-none transition-all uppercase tracking-wider w-full md:w-auto cursor-pointer"
            >
              QUERO MINHAS ATIVIDADES
            </motion.button>
          </div>
        </div>

        {/* Problem Section */}
        <div className="text-center mb-10 pt-12">
          <h2 className="heading-bold text-3xl md:text-5xl text-slate-900 mb-2 leading-tight">
            O Problema <span className="text-[#0ea5e9]">NÃO</span> é Você...
          </h2>
          <p className="text-slate-500 font-medium italic text-lg">Se Você:</p>
        </div>

        <div className="flex flex-col gap-4 mb-24 max-w-2xl mx-auto">
          {[
            "Pede uma redação e recebe textos sem ponto final, sem parágrafo, sem sentido",
            "Corrige a pontuação hoje e na próxima semana o aluno erra tudo de novo",
            "Os alunos travam quando você fala 'escreva um texto com começo, meio e fim'",
            "Tem dificuldade em conectar a gramática com a escrita real dos alunos",
            "Sai da sala sentindo que eles não sabem usar vírgula nem ponto final"
          ].map((problem, i) => (
            <div key={i} className="bg-[#fff1f2] border border-red-100 p-4 px-6 rounded-2xl flex items-center gap-4 text-[#e11d48] font-bold text-sm md:text-base">
              <XSquare className="text-red-400 shrink-0" size={24} />
              {problem}
            </div>
          ))}
        </div>

        {/* Respira Section */}
        <div className="text-center mb-24 md:mb-32 max-w-2xl mx-auto py-10 md:py-12 border-y border-slate-50">
          <h2 className="heading-bold text-4xl md:text-5xl text-slate-900 mb-6 tracking-tighter italic">Respira.</h2>
          <p className="text-slate-900 text-xl md:text-2xl leading-relaxed font-medium">
            Com <span className="text-[#10b981] font-black uppercase">ATIVIDADES PRONTAS</span> você vai fazer <span className="text-[#10b981] font-black uppercase">qualquer aluno</span> escrever, pontuar e se desenvolver na produção textual, com progressão e leveza.
          </p>
          <div className="mt-8 flex justify-center">
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              className="bg-red-600 text-white py-3 px-6 md:py-4 md:px-8 rounded-2xl font-black text-base md:text-2xl uppercase tracking-tighter shadow-xl text-center leading-tight"
            >
              SOMENTE HOJE NO PACOTE COMPLETO
            </motion.div>
          </div>
        </div>

        {/* Bonuses Section */}
        <div className="text-center mb-16">
          <h2 className="heading-bold text-3xl md:text-4xl text-slate-900 flex items-center justify-center gap-3">
             <Gift size={32} /> BÔNUS EXCLUSIVOS
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <BonusCard 
            image="https://i.imgur.com/tJDyrV1.png"
            title="+50 Sequências de Escrita Criativa"
            value="R$ 67"
            description="Propostas temáticas prontas para estimular a imaginação e a escrita com começo, meio e fim."
          />
          <BonusCard 
            image="https://i.imgur.com/hwQPoLI.png"
            title="+30 Fichas de Pontuação Explicada"
            value="R$ 37"
            description="Fichas visuais e progressivas que ensinam ponto, vírgula, exclamação e interrogação de forma simples."
          />
          <BonusCard 
            image="https://i.imgur.com/uLmlZa3.png"
            title="Atividades com Textos e Histórias"
            value="R$ 47"
            description="Produção textual a partir de leituras, quadrinhos e imagens para engajar qualquer perfil de aluno."
          />
          <BonusCard 
            image="https://i.imgur.com/5rzlSZk.png"
            title="+20 Jogos de Revisão Textual"
            value="R$ 47"
            description="Dinâmicas lúdicas para revisar e corrigir textos em grupo — sem parecer lição."
          />
          <BonusCard 
            image="https://i.imgur.com/shWfrBc.png"
            title="Atualizações Mensais"
            value="R$ 97"
            description="Novos materiais todo mês alinhados ao calendário escolar e datas comemorativas."
          />
        </div>

        <div className="text-center bg-blue-50/50 border-2 border-dashed border-[#0ea5e9]/30 p-8 rounded-[2.5rem] mb-32 max-w-3xl mx-auto">
          <p className="text-blue-900 text-lg md:text-xl font-bold leading-tight mb-4">
            Todos esses bônus dariam mais de <span className="text-[#0ea5e9] font-black underline decoration-4 underline-offset-4">R$ 295</span>, mas <span className="bg-[#0ea5e9] text-white px-2 rounded-lg py-0.5">SOMENTE HOJE</span>, você leva de <span className="text-[#0ea5e9] font-black underline decoration-4 underline-offset-4 tracking-tighter italic">GRAÇA!</span>
          </p>
          <button className="bg-[#0ea5e9] text-white py-3 px-6 rounded-full font-black text-sm uppercase tracking-widest shadow-lg active:scale-95 transition-all">
            QUERO MEUS BÔNUS AGORA
          </button>
        </div>

        {/* Pricing Section */}
        <div id="pricing" className="text-center mb-10 md:mb-16 scroll-mt-24">
          <h2 className="heading-bold text-3xl sm:text-4xl md:text-5xl text-slate-700 uppercase tracking-tighter">Escolha Seu <span className="text-[#0ea5e9]">Plano</span></h2>
        </div>

        <div className="bg-[#fff1f2] border border-red-100 p-4 rounded-2xl mb-12 flex items-center justify-center gap-3 text-[#e11d48] font-black text-xs md:text-sm uppercase tracking-widest shadow-sm">
          <AlertTriangle size={20} className="shrink-0" />
          ✨ Últimas unidades por esse valor promocional ✨
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-32 max-w-5xl mx-auto px-1 sm:px-0">
          {/* Plan Basic */}
          <div className="bg-white border-2 border-slate-100 rounded-[2.5rem] md:rounded-[3rem] p-6 sm:p-8 md:p-12 shadow-xl flex flex-col hover:-translate-y-1 transition-transform duration-500">
            <div className="text-center mb-10">
              <h3 className="heading-bold text-2xl sm:text-3xl mb-1 uppercase text-slate-800 tracking-tighter">Plano Básico</h3>
              <p className="text-slate-400 text-xs sm:text-sm italic font-medium">Para quem quer testar o método</p>
            </div>
            
            <div className="text-center mb-10 bg-slate-50 py-6 sm:py-8 rounded-3xl">
              <p className="text-slate-400 line-through text-xs sm:text-sm font-bold mb-1 italic">De R$ 97</p>
              <div className="flex items-baseline justify-center text-slate-800">
                <span className="text-2xl sm:text-3xl font-black mr-1">R$</span>
                <span className="text-5xl sm:text-7xl font-black tracking-tight">9,90</span>
              </div>
              <p className="text-[10px] sm:text-xs font-black text-slate-400 uppercase tracking-widest mt-4">Pagamento Único</p>
            </div>

            <ul className="space-y-4 mb-10 flex-1">
              <FeatureItem text="49 Atividades de Produção de Texto" />
              <FeatureItem text="Para 1º ao 5º Ano" />
              <FeatureItem text="Acesso digital imediato" />
              <FeatureItem text="Entrega Imediata" />
              <FeatureItem text="Materiais 100% Baixáveis" />
              <FeatureItem text="Suporte 24h" />
              <FeatureItem text="Garantia de 14 dias" />
            </ul>

            <motion.button 
              onClick={() => {
                fbPixelEvents.initiateCheckout(9.9);
                window.location.href = 'https://pay.cakto.com.br/r9dpk4x';
              }}
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-full bg-[#10b981] text-white py-5 rounded-2xl font-black text-2xl uppercase tracking-tighter shadow-[0_8px_0_rgb(5,150,105)] hover:brightness-110 active:translate-y-1 active:shadow-none transition-all cursor-pointer"
            >
              COMPRAR AGORA
            </motion.button>
          </div>

          {/* Plan Complete */}
          <div className="bg-[#f0f9ff] border-4 border-[#0ea5e9] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl relative flex flex-col hover:-translate-y-1 transition-transform duration-500">
            <div className="bg-[#0ea5e9] text-white text-center py-3 text-[10px] sm:text-sm font-black uppercase flex items-center justify-center gap-2 tracking-[0.15em] sm:tracking-[0.2em]">
              <Star size={16} className="fill-white" /> MAIS ESCOLHIDO <Star size={16} className="fill-white" />
            </div>
            <div className="p-6 sm:p-8 md:p-12 flex-1 flex flex-col">
              <div className="text-center mb-10">
                <h3 className="heading-bold text-3xl sm:text-4xl mb-1 uppercase text-[#0ea5e9] tracking-tighter">Plano Completo</h3>
                <p className="text-slate-600 text-[11px] sm:text-sm italic font-medium underline underline-offset-4 decoration-sky-200">Para transformar suas aulas o ano todo</p>
              </div>

              <div className="text-center mb-10 bg-white py-6 sm:py-8 rounded-[2rem] sm:rounded-[2.5rem] shadow-inner">
                <p className="text-slate-400 line-through text-xs sm:text-sm font-bold mb-1 italic">De R$ 197</p>
                <p className="text-[#0ea5e9] font-black text-[10px] sm:text-xs uppercase tracking-widest mb-2">Por apenas</p>
                <div className="flex items-baseline justify-center text-[#0ea5e9]">
                  <span className="text-2xl sm:text-3xl font-black mr-1">R$</span>
                  <span className="text-6xl sm:text-8xl font-black tracking-tighter">27</span>
                  <span className="text-2xl sm:text-3xl font-black ml-1">,00</span>
                </div>
                <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-black text-[#10b981] mt-6 bg-[#ecfdf5] px-4 py-2 rounded-full w-fit mx-auto border border-emerald-100 italic">
                  <ShieldCheck size={18} sm:size={20} /> PAGAMENTO ÚNICO ⚡
                </div>
                <p className="text-[#10b981] font-bold text-[9px] sm:text-[10px] mt-2 uppercase tracking-widest">💰 Desconto no PIX</p>
              </div>

              <div className="bg-white/80 backdrop-blur rounded-[2rem] p-4 sm:p-5 mb-10 flex items-center justify-between border-2 border-dashed border-[#10b981] overflow-hidden group hover:bg-white transition-colors cursor-copy active:scale-95">
                <div className="flex items-center gap-3 text-[#10b981] font-black">
                  <div className="bg-[#10b981] text-white p-1.5 sm:p-2 rounded-lg">
                    <Gift size={20} />
                  </div>
                  <span className="text-base sm:text-lg">Cupom: <span className="text-lg sm:text-xl tracking-wider">PROMO</span></span>
                </div>
                <div className="hidden sm:block text-[10px] bg-slate-100 px-2 py-1 rounded-md text-slate-400 font-bold uppercase">Copiar</div>
              </div>

              <button className="w-full bg-orange-400 text-white py-5 rounded-[2rem] font-black text-2xl uppercase tracking-tighter shadow-[0_8px_0_rgb(251,146,60)] hover:brightness-110 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-3 mb-10">
                ⭐ ACESSO VITALÍCIO ⭐
              </button>

              <div className="space-y-10 mb-10">
                <div>
                  <h4 className="text-[#10b981] font-black flex items-center gap-2 mb-5 text-lg uppercase tracking-tight">
                    <CheckCircle2 size={24} className="shrink-0" /> +500 Atividades de Produção de Texto:
                  </h4>
                  <ul className="text-base space-y-2.5 text-slate-700 pl-8 list-none font-medium">
                    {["Tipos de Texto (20 atividades)", "Pontuação na Prática (15)", "Coesão e Coerência (15)", "Reescrita e Revisão (15)", "Narração e Descrição (15)", "Texto Argumentativo (10)", "Produção Livre e Criativa (10)"].map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-[#0ea5e9] font-black">•</span>
                        Módulo {i + 1}: {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-rose-50/50 rounded-[2.5rem] p-6 border-2 border-rose-100 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-rose-100 rounded-full -translate-y-1/2 translate-x-1/2 opacity-20 pointer-events-none group-hover:scale-110 transition-transform"></div>
                  <h4 className="text-[#f43f5e] font-black flex items-center gap-2 mb-5 text-lg uppercase tracking-tighter relative">
                    <Gift size={24} className="shrink-0" /> MAIS DE R$ 295 REAIS DE BÔNUS GRÁTIS:
                  </h4>
                  <ul className="text-sm space-y-3 text-slate-700 font-bold pl-2 relative">
                    <li className="flex items-center gap-3"><span className="text-rose-400 shrink-0">+</span> +50 Sequências de Escrita Criativa</li>
                    <li className="flex items-center gap-3"><span className="text-rose-400 shrink-0">+</span> +30 Fichas de Pontuação Explicada</li>
                    <li className="flex items-center gap-3"><span className="text-rose-400 shrink-0">+</span> Atividades com Textos e Histórias</li>
                    <li className="flex items-center gap-3"><span className="text-rose-400 shrink-0">+</span> +20 Jogos de Revisão Textual</li>
                    <li className="flex items-center gap-3"><span className="text-rose-400 shrink-0">+</span> Atualizações Mensais</li>
                  </ul>
                </div>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-3 text-sm text-[#0ea5e9] font-black uppercase tracking-tight">
                  <li className="flex items-center gap-2"><Check size={20} className="shrink-0" /> Para 1º ao 5º Ano</li>
                  <li className="flex items-center gap-2"><Check size={20} className="shrink-0" /> BNCC e Brasil</li>
                  <li className="flex items-center gap-2"><Check size={20} className="shrink-0" /> Entrega Imediata</li>
                  <li className="flex items-center gap-2"><Check size={20} className="shrink-0" /> 100% Baixáveis</li>
                  <li className="flex items-center gap-2"><Check size={20} className="shrink-0" /> Suporte 24h</li>
                  <li className="flex items-center gap-2"><Check size={20} className="shrink-0" /> Garantia 14 dias</li>
                </ul>
              </div>

              <div className="mt-auto">
                <motion.button 
                  onClick={() => {
                    fbPixelEvents.initiateCheckout(27);
                    window.location.href = 'https://pay.cakto.com.br/34dk2hm_857502';
                  }}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-full bg-[#10b981] text-white py-6 rounded-[2rem] font-black text-2xl md:text-3xl uppercase tracking-tighter shadow-[0_12px_0_rgb(5,150,105)] hover:scale-[1.02] active:translate-y-1 active:shadow-none transition-all cursor-pointer"
                >
                  COMPRAR AGORA
                </motion.button>
                <div className="flex items-center justify-center gap-2 mt-8 text-slate-400 font-bold uppercase text-[10px] tracking-widest bg-slate-50 py-2 rounded-full">
                  <ShieldCheck size={14} className="text-[#10b981]" /> 🔒 Ambiente seguro para pagamentos
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof Horizontal Carousel */}
        <div className="text-center mb-36 overflow-hidden">
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center justify-center gap-3 bg-blue-50 px-6 py-2 rounded-full border border-blue-100 text-blue-700 font-black text-xs md:text-sm mb-12 uppercase tracking-widest"
          >
            👇 Mais de 1.350 professores já utilizam
          </motion.div>
          <h2 className="heading-bold text-4xl md:text-6xl text-slate-700 leading-tight tracking-tighter mb-16">
            O que dizem sobre <br className="hidden md:block" />
            as <span className="text-[#0ea5e9]">Atividades</span>
          </h2>
          
          <div className="relative overflow-hidden w-full py-10">
            <motion.div 
              className="flex gap-8 px-4"
              initial={{ x: 0 }}
              animate={{ x: "-50%" }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear",
                repeatType: "loop"
              }}
              whileHover={{ animationPlayState: "paused" }}
              style={{ width: "fit-content" }}
            >
              {[
                "https://i.imgur.com/6QYz0Au.png",
                "https://i.imgur.com/qdumLZu.png",
                "https://i.imgur.com/t5oq7lG.png",
                "https://i.imgur.com/R88ZTm7.png",
                "https://i.imgur.com/6QYz0Au.png",
                "https://i.imgur.com/qdumLZu.png",
                "https://i.imgur.com/t5oq7lG.png",
                "https://i.imgur.com/R88ZTm7.png"
              ].map((src, index) => (
                <div key={index} className="flex-shrink-0 w-[280px] md:w-[350px] shadow-2xl rounded-3xl overflow-hidden border-8 border-white">
                  <img 
                    src={src} 
                    alt={`Depoimento ${index + 1}`} 
                    className="w-full h-auto"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </motion.div>
          </div>

          <p className="text-slate-400 font-bold mt-12 flex items-center justify-center gap-2">
             👆 <span className="uppercase text-xs tracking-widest bg-[#fff1f2] text-red-500 px-3 py-1 rounded-full">Segure para parar e ler</span>
          </p>
        </div>

        {/* About the Teacher */}
        <div className="text-center mb-36 mt-12 bg-slate-50/50 py-20 rounded-[4rem] px-4 border border-white shadow-sm">
          <h2 className="heading-bold text-4xl md:text-6xl text-slate-800 mb-16 tracking-tighter">Conheça a <span className="text-[#0ea5e9]">Prof. Ana Paula Ferreira</span></h2>
          
          <div className="relative w-56 h-56 mx-auto mb-12">
            <div className="absolute inset-0 rounded-full border-4 border-[#0ea5e9] rotate-12 scale-105 opacity-20"></div>
            <div className="absolute inset-0 rounded-full border-4 border-[#0ea5e9] -rotate-6 scale-105 opacity-10"></div>
            <div className="w-full h-full rounded-full border-4 border-[#0ea5e9] overflow-hidden relative z-10 shadow-2xl flex items-center justify-center bg-white">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&h=400&auto=format&fit=crop" 
                alt="Prof. Ana Paula Ferreira" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <h3 className="heading-bold text-2xl text-slate-700 mb-6">Prof. Ana Paula Ferreira</h3>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-16 font-medium italic">
            "Pedagoga e especialista em Língua Portuguesa para os anos iniciais. Com mais de 15 anos em sala de aula, desenvolveu o método das <span className="text-[#0ea5e9] font-bold">Atividades de Produção Textual Ativa</span> para ajudar professores a formarem escritores confiantes, superando o bloqueio do 'não sei o que escrever'."
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white border-2 border-blue-50 rounded-[2rem] p-6 flex flex-col items-center justify-center gap-1 text-[#0ea5e9] font-black text-lg shadow-sm group hover:border-[#0ea5e9]/30 transition-all">
              <div className="text-4xl mb-2">🎓 15+</div>
              <span className="tracking-tighter uppercase text-sm">anos de experiência</span>
            </div>
            <div className="bg-white border-2 border-blue-50 rounded-[2rem] p-6 flex flex-col items-center justify-center gap-1 text-[#0ea5e9] font-black text-lg shadow-sm group hover:border-[#0ea5e9]/30 transition-all">
              <div className="text-4xl mb-2">🎖️ 5.000+</div>
              <span className="tracking-tighter uppercase text-sm">professores impactados</span>
            </div>
          </div>
        </div>

        {/* Guarantee */}
        <div className="max-w-4xl mx-auto bg-white border border-slate-100 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-20 text-center shadow-2xl mb-36 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-[#0ea5e9]/10"></div>
          <div className="w-16 h-16 md:w-24 md:h-24 bg-blue-50 rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center mx-auto mb-10 text-[#0ea5e9] shadow-inner rotate-3">
             <div className="text-3xl md:text-5xl text-[#0ea5e9]">🛡️</div>
          </div>
          <h2 className="heading-bold text-3xl md:text-5xl text-slate-800 mb-6 italic tracking-tighter uppercase">Risco zero por 14 dias</h2>
          <p className="text-slate-500 text-base md:text-xl mb-10 max-w-xl mx-auto leading-relaxed">
            Teste o material por <span className="font-black text-[#0ea5e9]">14 dias</span>. Se não gostar ou sentir que não é para você, devolvemos <span className="font-black underline decoration-[#10b981]">100% do seu dinheiro</span>.
          </p>
          <p className="font-black text-slate-400 uppercase text-[10px] sm:text-xs tracking-[0.2em] italic">Sem perguntas. Sem burocracia.</p>
        </div>

        {/* FAQ Section */}
        <div className="mb-32 px-2 sm:px-0">
          <div className="text-center mb-16 relative">
            <h2 className="heading-bold text-6xl md:text-8xl text-slate-100 absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 -z-10 uppercase italic opacity-50 select-none hidden sm:block">FAQ</h2>
            <h2 className="heading-bold text-3xl sm:text-4xl md:text-6xl text-slate-800 uppercase tracking-tighter">Perguntas <span className="text-[#0ea5e9]">Frequentes</span></h2>
          </div>
          <div className="space-y-4 max-w-3xl mx-auto">
            <FAQItem 
              question="Para quais séries serve?" 
              answer="O material é indicado para professores do 1º ao 5º ano do Ensino Fundamental, com atividades progressivas adaptadas para cada faixa."
            />
            <FAQItem 
              question="Funciona em escola pública e privada?" 
              answer="Sim! Todos os materiais são alinhados à BNCC e funcionam em qualquer contexto escolar, público ou privado."
            />
            <FAQItem 
              question="É digital ou físico?" 
              answer="100% digital. Você baixa e imprime quantas vezes quiser, com acesso vitalício."
            />
            <FAQItem 
              question="Posso usar em mais de uma turma?" 
              answer="Sim! O acesso é seu e você pode imprimir e aplicar em quantas turmas precisar."
            />
            <FAQItem 
              question="As dinâmicas estão alinhadas ao Novo Ensino Médio?" 
              answer="As atividades são focadas no Fundamental I (1º ao 5º ano) e estão alinhadas às diretrizes da BNCC vigente."
            />
            <FAQItem 
              question="Preciso de materiais especiais para aplicar?" 
              answer="Não. Basta imprimir e levar para sala. Nenhum material extra necessário."
            />
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center mb-12 max-w-3xl mx-auto px-2 sm:px-0">
           <motion.button 
             onClick={() => {
               fbPixelEvents.initiateCheckout(97);
               document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
             }}
             animate={{ scale: [1, 1.05, 1] }}
             transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
             className="w-full bg-[#10b981] text-white py-6 md:py-8 px-6 md:px-8 rounded-2xl md:rounded-3xl font-black text-xl md:text-4xl shadow-[0_8px_0_rgb(5,150,105)] md:shadow-[0_12px_0_rgb(5,150,105)] hover:brightness-110 active:translate-y-2 active:shadow-none transition-all uppercase tracking-tight mb-8 cursor-pointer"
           >
              QUERO MINHAS 500 ATIVIDADES
            </motion.button>
            <p className="text-slate-400 text-xs font-bold leading-relaxed max-w-xl mx-auto px-4 uppercase tracking-widest opacity-60">
              Clique acima e tenha acesso imediato às atividades que estão transformando as aulas de Produção de Texto em todo o Brasil.
            </p>
        </div>

        <footer className="text-center py-12 mt-24 border-t-2 border-slate-50">
          <div className="flex items-center justify-center gap-4 mb-6 opacity-30 grayscale saturate-0 pointer-events-none">
             <div className="w-12 h-12 bg-slate-200 rounded-full"></div>
             <div className="w-12 h-12 bg-slate-200 rounded-full"></div>
             <div className="w-12 h-12 bg-slate-200 rounded-full"></div>
          </div>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-loose">
            © 2026 - Todos os direitos reservados. <br /> 
            Este projeto é protegido por leis de direitos autorais. <br />
            Brasil - São Paulo/SP
          </p>
        </footer>

      </main>
    </div>
  );
}

function BonusCard({ image, title, value, description }: { image: string, title: string, value: string, description?: string }) {
  return (
    <div className="bg-white border-2 border-slate-50 rounded-[3rem] overflow-hidden shadow-sm flex flex-col group hover:-translate-y-1 transition-all duration-500 hover:shadow-xl">
      <div className="aspect-[4/3] overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
      </div>
      <div className="p-8 text-center flex-1 flex flex-col justify-between">
        <div>
          <h3 className="heading-bold text-xl text-slate-800 leading-tight mb-4">{title}</h3>
          {description && <p className="text-slate-500 text-xs font-medium mb-6 leading-relaxed italic">{description}</p>}
        </div>
        <div>
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1 italic">Venda separado: <span className="text-red-500 line-through">{value}</span></p>
          <div className="bg-[#10b981] text-white py-4 rounded-[1.5rem] font-black text-xl uppercase tracking-widest w-full shadow-[0_4px_0_rgb(5,150,105)] active:translate-y-0.5 active:shadow-none transition-all">Grátis</div>
        </div>
      </div>
    </div>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-3 text-slate-600 font-black text-sm uppercase tracking-tighter">
      <div className="bg-[#ecfdf5] p-1.5 rounded-full border border-emerald-100">
        <CheckCircle2 size={16} className="text-[#10b981] shrink-0" />
      </div>
      {text}
    </li>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`border-2 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden transition-all duration-300 ${isOpen ? 'border-[#0ea5e9] bg-blue-50/20 shadow-lg' : 'border-slate-50 bg-white hover:border-slate-200'}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-5 sm:px-8 sm:py-6 flex items-center justify-between text-left transition-colors group"
      >
        <span className={`font-black text-base sm:text-lg md:text-xl tracking-tighter uppercase transition-colors ${isOpen ? 'text-[#0ea5e9]' : 'text-slate-700 group-hover:text-slate-900'}`}>{question}</span>
        <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all shrink-0 ${isOpen ? 'bg-[#0ea5e9] text-white rotate-180' : 'bg-slate-100 text-slate-400'}`}>
          <ChevronDown size={18} />
        </div>
      </button>
      <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
        <div className="px-5 pb-6 sm:px-8 sm:pb-8 text-slate-500 text-sm sm:text-base md:text-lg font-medium leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  );
}

