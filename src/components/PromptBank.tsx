import React, { useState } from 'react';
import { Bot, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const PROMPT_CATEGORIES = [
  {
    id: 'code',
    title: 'Kod Yazdırma',
    icon: <Bot className="w-5 h-5 text-blue-400" />,
    prompts: [
      {
        title: 'React Performans İyileştirme',
        content: 'Aşağıdaki React bileşenini incele ve gereksiz re-render\'ları önlemek için useMemo, useCallback veya React.memo kullanarak optimize et. Ayrıca kodun okunabilirliğini artıracak önerilerde bulun:\n\n[KODUNU BURAYA YAPIŞTIR]'
      },
      {
        title: 'TypeScript Tip Tanımları',
        content: 'Aşağıdaki JavaScript objesi/fonksiyonu için en katı ve güvenli TypeScript interface/type tanımlarını oluştur. JSDoc yorumları ekleyerek her alanın ne işe yaradığını açıkla:\n\n[KODUNU BURAYA YAPIŞTIR]'
      }
    ]
  },
  {
    id: 'sales',
    title: 'Satış Metni',
    icon: <Bot className="w-5 h-5 text-emerald-400" />,
    prompts: [
      {
        title: 'Soğuk Satış (Cold Email)',
        content: 'Ben bir [HİZMET/ÜRÜN] satıcısıyım. Hedef kitlem [HEDEF KİTLE]. Onların en büyük acı noktası [ACI NOKTASI]. Bana, okuyucuyu sıkmayacak, kısa, merak uyandıran ve sonunda bir toplantı talep eden (Call to Action) 3 farklı soğuk e-posta taslağı yazar mısın? Ton profesyonel ama samimi olsun.'
      },
      {
        title: 'Takip (Follow-up) Maili',
        content: 'Geçen hafta [FİRMA ADI] ile bir görüşme yaptık ancak henüz dönüş yapmadılar. Onlara değer katacak kısa bir bilgi/istatistik içeren ve süreci tekrar canlandıracak nazik bir takip e-postası yazar mısın?'
      }
    ]
  },
  {
    id: 'analysis',
    title: 'İş Analizi',
    icon: <Bot className="w-5 h-5 text-purple-400" />,
    prompts: [
      {
        title: 'Rakip Analizi',
        content: 'Benim ürünüm [ÜRÜN ADI]. En büyük 3 rakibim [RAKİP 1, RAKİP 2, RAKİP 3]. Bu rakiplerin zayıf yönlerini ve benim ürünümün onlara karşı nasıl bir konumlandırma yapması gerektiğini analiz eden bir strateji raporu oluştur.'
      },
      {
        title: 'Fiyatlandırma Stratejisi',
        content: 'Yeni bir SaaS ürünü çıkarıyorum. Hedef kitlem [KİTLE]. Bana 3 farklı fiyatlandırma paketi (Gümüş, Altın, Platin) önerisi sun. Her paketin içine hangi özellikleri koymalıyım ve fiyata nasıl karar vermeliyim?'
      }
    ]
  }
];

export const PromptBank: React.FC = () => {
  const [openCategory, setOpenCategory] = useState<string | null>(PROMPT_CATEGORIES[0].id);
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="glass-card p-6 rounded-3xl relative overflow-hidden group">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-xl bg-zinc-900 border border-white/5 text-zinc-400">
          <Bot className="w-5 h-5" />
        </div>
        <h2 className="text-lg font-bold text-zinc-100">AI Prompt Bankası</h2>
      </div>

      <div className="space-y-4">
        {PROMPT_CATEGORIES.map((category) => (
          <div key={category.id} className="bg-zinc-900/50 rounded-2xl border border-white/5 overflow-hidden">
            <button
              onClick={() => setOpenCategory(openCategory === category.id ? null : category.id)}
              className="w-full flex items-center justify-between p-4 hover:bg-zinc-800/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                {category.icon}
                <span className="font-bold text-zinc-200">{category.title}</span>
              </div>
              {openCategory === category.id ? (
                <ChevronUp className="w-5 h-5 text-zinc-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-zinc-500" />
              )}
            </button>

            <AnimatePresence>
              {openCategory === category.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 pt-0 space-y-4 border-t border-white/5 mt-2">
                    {category.prompts.map((prompt, idx) => {
                      const promptId = `${category.id}-${idx}`;
                      const isCopied = copiedIndex === promptId;
                      
                      return (
                        <div key={idx} className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 relative group/prompt">
                          <h4 className="text-sm font-bold text-zinc-300 mb-2">{prompt.title}</h4>
                          <p className="text-xs text-zinc-500 font-mono whitespace-pre-wrap leading-relaxed">
                            {prompt.content}
                          </p>
                          <button
                            onClick={() => handleCopy(prompt.content, promptId)}
                            className={cn(
                              "absolute top-4 right-4 p-2 rounded-lg transition-all duration-300",
                              isCopied ? "bg-emerald-500/20 text-emerald-400" : "bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 opacity-0 group-hover/prompt:opacity-100"
                            )}
                            title="Kopyala"
                          >
                            {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};
