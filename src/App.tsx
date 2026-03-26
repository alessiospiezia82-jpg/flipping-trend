import { useState } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { Loader2, Gamepad2, ShoppingBag, Layers, Box, TrendingUp, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Idea {
  item: string;
  buyPrice: string;
  sellPrice: string;
  timeframe: string;
  risk: string;
  catalyst: string;
}

export default function App() {
  const [budget, setBudget] = useState('€500');
  const [sectors, setSectors] = useState('Elettronica vintage, Sneakers, Collezionabili');
  const [timeframe, setTimeframe] = useState('Flipping rapido (30 giorni)');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<Idea[] | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const prompt = `Ruolo: Agisci come un Esperto di Previsione dei Trend Commerciali, Analista di Mercato e Specialista di compravendita ("Flipping"). Hai una profonda conoscenza delle dinamiche di domanda e offerta, dell'impatto della scarsità, della stagionalità e dell'influenza dei social media sui mercati secondari.

Obiettivo: Il tuo compito è identificare e suggerire oggetti specifici o nicchie di mercato da acquistare ora a un prezzo base o sottovalutato, con l'obiettivo di rivenderli con profitto quando il loro valore di mercato raggiungerà un picco.

Contesto della Ricerca:
- Budget disponibile: ${budget}
- Settori di preferenza: ${sectors}
- Orizzonte temporale: ${timeframe}

Analizza il mercato e restituisci almeno 3 idee concrete.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              ideas: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    item: { type: Type.STRING, description: "Il nome specifico del prodotto o nicchia (es. 'Console Retro', 'Sneakers Limited Edition')." },
                    buyPrice: { type: Type.STRING, description: "Il prezzo ideale a cui comprare oggi (es. '€ 80')." },
                    sellPrice: { type: Type.STRING, description: "Il prezzo a cui si prevede di poter rivendere (es. '€ 180')." },
                    timeframe: { type: Type.STRING, description: "Quando comprare e quando vendere (es. 'Compra ora, vendi tra 1 mese')." },
                    risk: { type: Type.STRING, description: "Livello di Rischio: 'Basso', 'Medio' o 'Alto'." },
                    catalyst: { type: Type.STRING, description: "Spiegazione dettagliata del perché il prezzo salirà." }
                  },
                  required: ["item", "buyPrice", "sellPrice", "timeframe", "risk", "catalyst"]
                }
              }
            },
            required: ["ideas"]
          }
        }
      });

      if (response.text) {
        const data = JSON.parse(response.text);
        setResults(data.ideas);
      } else {
        throw new Error("Nessuna risposta ricevuta dall'AI.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Si è verificato un errore durante l'analisi del mercato.");
    } finally {
      setLoading(false);
    }
  };

  const getRiskStyle = (risk: string) => {
    const r = risk.toLowerCase();
    if (r.includes('basso')) return 'text-emerald-400 bg-gradient-to-r from-transparent via-emerald-900/40 to-transparent';
    if (r.includes('medio')) return 'text-yellow-400 bg-gradient-to-r from-transparent via-yellow-900/40 to-transparent';
    if (r.includes('alto')) return 'text-red-400 bg-gradient-to-r from-transparent via-red-900/40 to-transparent';
    return 'text-slate-400 bg-gradient-to-r from-transparent via-slate-800/40 to-transparent';
  };

  const getItemIcon = (itemName: string) => {
    const name = itemName.toLowerCase();
    if (name.includes('console') || name.includes('gioc') || name.includes('game') || name.includes('nintendo') || name.includes('playstation')) return <Gamepad2 className="w-4 h-4 text-slate-400" />;
    if (name.includes('sneaker') || name.includes('scarpe') || name.includes('jordan') || name.includes('nike')) return <ShoppingBag className="w-4 h-4 text-slate-400" />;
    if (name.includes('carte') || name.includes('pokemon') || name.includes('magic') || name.includes('collezion')) return <Layers className="w-4 h-4 text-slate-400" />;
    return <Box className="w-4 h-4 text-slate-400" />;
  };

  return (
    <div className="min-h-screen bg-[#0a101f] text-slate-200 font-sans relative overflow-x-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{
             backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
             backgroundSize: '30px 30px'
           }}>
      </div>
      <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-[#1e3a8a]/20 to-transparent z-0 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Esperto di Trend & Flipping
          </h1>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px bg-slate-600 w-16 md:w-32"></div>
            <p className="text-slate-300 text-sm md:text-base tracking-wide">
              Trova le migliori opportunità di investimento
            </p>
            <div className="h-px bg-slate-600 w-16 md:w-32"></div>
          </div>
        </div>

        {/* Search Section */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px bg-slate-700 flex-1"></div>
            <h2 className="text-lg font-semibold text-white tracking-wide">Analisi di Mercato</h2>
            <div className="h-px bg-slate-700 flex-1"></div>
          </div>

          <form onSubmit={handleAnalyze} className="space-y-6 max-w-3xl mx-auto">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Budget Disponibile:
                </label>
                <input
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full bg-[#131c31] border border-slate-600 rounded text-white px-4 py-2.5 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 outline-none transition-all shadow-inner"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Settori di Preferenza:
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={sectors}
                    onChange={(e) => setSectors(e.target.value)}
                    className="w-full bg-[#131c31] border border-slate-600 rounded text-white px-4 py-2.5 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 outline-none transition-all shadow-inner pr-10"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Orizzonte Temporale:
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={timeframe}
                    onChange={(e) => setTimeframe(e.target.value)}
                    className="w-full bg-[#131c31] border border-slate-600 rounded text-white px-4 py-2.5 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 outline-none transition-all shadow-inner pr-10"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center pt-6 relative">
              <div className="absolute top-1/2 left-0 right-0 h-px bg-slate-700 -z-10"></div>
              <button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-b from-[#fde047] to-[#eab308] hover:from-[#fef08a] hover:to-[#ca8a04] text-slate-900 font-bold py-3 px-12 rounded shadow-[0_0_20px_rgba(234,179,8,0.2)] hover:shadow-[0_0_30px_rgba(234,179,8,0.4)] transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analisi in corso...
                  </>
                ) : (
                  'Genera Idee'
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-red-900/20 border border-red-500/50 rounded p-4 text-center text-red-400 mb-8"
            >
              {error}
            </motion.div>
          )}

          {results && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              {/* Table Section */}
              <div>
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="h-px bg-slate-700 flex-1"></div>
                  <h2 className="text-lg font-semibold text-white tracking-wide">Opportunità di Flipping</h2>
                  <div className="h-px bg-slate-700 flex-1"></div>
                </div>

                <div className="overflow-x-auto border border-slate-700 rounded bg-[#131c31]/80 backdrop-blur-sm">
                  <table className="w-full text-center text-sm">
                    <thead className="border-b border-slate-700 bg-[#1a2642]">
                      <tr>
                        <th className="px-4 py-4 font-semibold text-white border-r border-slate-700 w-1/4">Oggetto/Nicchia</th>
                        <th className="px-4 py-4 font-semibold text-white border-r border-slate-700">Prezzo di Acquisto Target</th>
                        <th className="px-4 py-4 font-semibold text-white border-r border-slate-700">Prezzo di Vendita Stimato</th>
                        <th className="px-4 py-4 font-semibold text-white border-r border-slate-700">Finestra Temporale</th>
                        <th className="px-4 py-4 font-semibold text-white">Livello di Rischio</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                      {results.map((idea, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                          <td className="px-4 py-4 border-r border-slate-700 text-left">
                            <div className="flex items-center gap-3">
                              {getItemIcon(idea.item)}
                              <span className="font-medium text-slate-200">{idea.item}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4 border-r border-slate-700 text-slate-300">{idea.buyPrice}</td>
                          <td className="px-4 py-4 border-r border-slate-700 text-slate-300">{idea.sellPrice}</td>
                          <td className="px-4 py-4 border-r border-slate-700 text-slate-300 text-xs leading-relaxed">{idea.timeframe}</td>
                          <td className="px-0 py-0 h-full">
                            <div className={`w-full h-full min-h-[3rem] flex items-center justify-center font-bold tracking-wide ${getRiskStyle(idea.risk)}`}>
                              {idea.risk}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Catalyst Section */}
              <div>
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="h-px bg-slate-700 flex-1"></div>
                  <h2 className="text-lg font-semibold text-white tracking-wide">Perché Investire?</h2>
                  <div className="h-px bg-slate-700 flex-1"></div>
                </div>

                <div className="space-y-4">
                  {results.map((idea, idx) => (
                    <div key={idx} className="bg-[#131c31]/80 backdrop-blur-sm border border-slate-700 p-5 rounded relative overflow-hidden group hover:border-slate-500 transition-colors">
                      {/* Decorative gradient blob */}
                      <div className="absolute -right-20 -top-20 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-colors pointer-events-none"></div>
                      
                      <h3 className="text-white font-bold text-lg mb-3">{idea.item}</h3>
                      <div className="border-b border-dotted border-slate-600 mb-4"></div>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {idea.catalyst}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
