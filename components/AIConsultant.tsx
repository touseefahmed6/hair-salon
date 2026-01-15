
import React, { useState, useRef, useEffect } from 'react';
import { getHairAdvice, analyzeFaceShape } from '../services/geminiService';

interface AIConsultantProps {
  onClose: () => void;
}

const AIConsultant: React.FC<AIConsultantProps> = ({ onClose }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsLoading(true);
    try {
      const result = await getHairAdvice(query);
      setResponse(result || "I'm sorry, I couldn't generate advice right now.");
    } catch (error) {
      console.error(error);
      setResponse("Our stylist AI is currently busy. Please try again in a moment.");
    } finally {
      setIsLoading(false);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (err) {
      alert("Camera access denied. Please provide a text query instead.");
    }
  };

  const captureAndAnalyze = async () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        const base64 = dataUrl.split(',')[1];
        
        setIsLoading(true);
        setIsCameraActive(false);
        // Stop stream
        const stream = videoRef.current.srcObject as MediaStream;
        stream?.getTracks().forEach(track => track.stop());

        try {
          const result = await analyzeFaceShape(base64);
          setResponse(result || "Analysis complete but no text generated.");
        } catch (error) {
          setResponse("Failed to analyze image. Let's try text consultation.");
        } finally {
          setIsLoading(false);
        }
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl" onClick={onClose} />
      
      <div className="relative glass w-full max-w-4xl max-h-[90vh] rounded-[3rem] overflow-hidden shadow-2xl animate-in slide-in-from-bottom duration-500 flex flex-col">
        <div className="p-8 border-b border-white/5 flex justify-between items-center bg-slate-900/50">
          <div className="flex items-center gap-4">
             <div className="w-3 h-3 bg-sky-400 rounded-full animate-pulse" />
             <h3 className="text-2xl font-black uppercase tracking-tight">AI Stylist Consultant</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {isCameraActive ? (
            <div className="space-y-6 flex flex-col items-center">
              <video ref={videoRef} autoPlay playsInline className="w-full max-w-md rounded-3xl border-4 border-sky-400/30" />
              <button onClick={captureAndAnalyze} className="px-10 py-4 bg-sky-500 text-white font-bold rounded-full">CAPTURE & ANALYZE</button>
              <canvas ref={canvasRef} className="hidden" />
            </div>
          ) : (
            <>
              {response ? (
                <div className="space-y-6">
                  <div className="bg-slate-900/80 p-8 rounded-[2rem] border border-white/5 leading-relaxed text-slate-200 whitespace-pre-wrap">
                    {response}
                  </div>
                  <button 
                    onClick={() => { setResponse(''); setQuery(''); }}
                    className="text-sky-400 font-bold uppercase tracking-widest text-sm hover:underline"
                  >
                    Start New Consultation
                  </button>
                </div>
              ) : (
                <div className="space-y-12">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="p-8 bg-slate-900 rounded-3xl border border-white/5 space-y-4 hover:border-sky-400/50 transition-colors cursor-pointer group" onClick={startCamera}>
                         <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-sky-400 transition-colors">
                            <svg className="w-6 h-6 text-sky-400 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                         </div>
                         <h4 className="text-xl font-bold uppercase">Visual Analysis</h4>
                         <p className="text-sm text-slate-400">Let our AI detect your face shape and suggest flattering styles.</p>
                      </div>

                      <div className="p-8 bg-slate-900 rounded-3xl border border-white/5 space-y-4">
                         <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
                            <svg className="w-6 h-6 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
                         </div>
                         <h4 className="text-xl font-bold uppercase">Chat Advisor</h4>
                         <p className="text-sm text-slate-400">Ask anything about trends, maintenance, or products.</p>
                         <form onSubmit={handleAsk} className="pt-4 flex gap-2">
                           <input 
                              value={query}
                              onChange={(e) => setQuery(e.target.value)}
                              placeholder="Describe your hair goals..."
                              className="flex-1 bg-slate-800 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-sky-400"
                           />
                           <button className="p-2 bg-white text-black rounded-xl hover:bg-sky-400 hover:text-white transition-colors">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                           </button>
                         </form>
                      </div>
                   </div>
                </div>
              )}
            </>
          )}

          {isLoading && (
             <div className="flex flex-col items-center justify-center space-y-4 py-12">
                <div className="w-12 h-12 border-4 border-sky-400 border-t-transparent rounded-full animate-spin" />
                <p className="text-sky-400 font-bold tracking-widest animate-pulse">Consulting the oracle...</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIConsultant;
