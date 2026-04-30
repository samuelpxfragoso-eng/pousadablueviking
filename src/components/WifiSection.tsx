import { motion } from 'motion/react';
import { Wifi, Lock } from 'lucide-react';

export default function WifiSection() {
  const networks = [
    { name: "blue viking", pass: "03928652" },
    { name: "conecte com", pass: "86520392" }
  ];

  return (
    <section id="wifi" className="py-24 bg-gray-50 border-t border-gray-100 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block p-4 bg-viking-gold rounded-full text-white mb-6 shadow-xl"
          >
            <Wifi size={40} />
          </motion.div>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-viking-blue uppercase mb-4">
            WI-FI <span className="text-viking-gold">GRÁTIS</span>
          </h2>
          <p className="font-sans text-gray-500 max-w-2xl mx-auto text-lg">
            Fique conectado em nossas áreas comuns. O acesso é liberado para todos os nossos hóspedes curtirem e compartilharem seus momentos!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {networks.map((net, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white border-2 border-dashed border-viking-gold/30 p-8 rounded-sm shadow-sm hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-viking-blue text-white rounded-full flex items-center justify-center">
                  <Wifi size={24} />
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">Rede</span>
                  <span className="text-xl font-heading text-viking-blue uppercase tracking-tight">{net.name}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gray-50 border border-gray-100 rounded-sm">
                <Lock size={18} className="text-viking-gold" />
                <div className="flex-1">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">Senha</span>
                  <code className="text-lg font-mono font-bold text-viking-blue tracking-widest">{net.pass}</code>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center text-gray-400 text-sm italic">
          * Disponível nas áreas compartilhadas (jardim e piscina)
        </div>
      </div>
    </section>
  );
}
