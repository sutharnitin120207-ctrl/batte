
import React, { useRef, useEffect, useState } from 'react';
import { Eraser, Pencil, Trash2, Download, MousePointer2, Maximize2 } from 'lucide-react';

export default function Whiteboard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#6366f1');
  const [lineWidth, setLineWidth] = useState(4);
  const [tool, setTool] = useState<'pen' | 'eraser' | 'pointer'>('pen');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      
      // Keep canvas background dark
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, rect.width, rect.height);
      
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (tool === 'pointer') return;
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const ctx = canvasRef.current?.getContext('2d');
    ctx?.beginPath();
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let x, y;
    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }

    ctx.strokeStyle = tool === 'eraser' ? '#0a0a0a' : color;
    ctx.lineWidth = tool === 'eraser' ? 30 : lineWidth;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] relative group">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-3xl px-6 py-3 rounded-full border border-white/10 flex items-center gap-6 z-10 shadow-2xl">
        <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-2xl">
          <button 
            onClick={() => setTool('pen')}
            className={`p-3 rounded-xl transition-all ${tool === 'pen' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' : 'text-slate-500 hover:text-white'}`}
          >
            <Pencil className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setTool('eraser')}
            className={`p-3 rounded-xl transition-all ${tool === 'eraser' ? 'bg-white text-black shadow-xl shadow-white/20' : 'text-slate-500 hover:text-white'}`}
          >
            <Eraser className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setTool('pointer')}
            className={`p-3 rounded-xl transition-all ${tool === 'pointer' ? 'bg-white/10 text-white shadow-xl' : 'text-slate-500 hover:text-white'}`}
          >
            <MousePointer2 className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex items-center gap-3">
          {['#6366f1', '#f43f5e', '#10b981', '#fbbf24', '#ffffff'].map(c => (
            <button 
              key={c}
              onClick={() => { setColor(c); setTool('pen'); }}
              className={`w-5 h-5 rounded-full border-2 transition-all ${color === c && tool === 'pen' ? 'border-white scale-125 ring-4 ring-white/10' : 'border-transparent hover:scale-110'}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>

        <div className="h-6 w-px bg-white/10"></div>

        <div className="flex items-center gap-2">
          <button onClick={clearCanvas} className="p-3 text-slate-500 hover:text-rose-500 transition-colors" title="Clear Canvas">
            <Trash2 className="w-5 h-5" />
          </button>
          <button className="p-3 text-slate-500 hover:text-white transition-colors" title="Download Export">
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      <canvas 
        ref={canvasRef}
        onMouseDown={startDrawing}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onMouseMove={draw}
        onTouchStart={startDrawing}
        onTouchEnd={stopDrawing}
        onTouchMove={draw}
        className="w-full h-full cursor-crosshair touch-none"
      />
      
      <div className="absolute bottom-8 right-8 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-3">
        <div className="flex -space-x-3">
          {[1,2,3].map(i => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0a0a0a] bg-indigo-600 flex items-center justify-center text-[10px] font-black">
              {String.fromCharCode(64 + i)}
            </div>
          ))}
        </div>
        <div className="bg-black/60 backdrop-blur border border-white/10 px-4 py-2 rounded-full text-[9px] font-black text-slate-500 uppercase tracking-widest">
          SYNCED STUDIO • 3 LIVE
        </div>
      </div>
    </div>
  );
}
