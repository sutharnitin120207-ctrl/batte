
import React, { useEffect, useRef, useState } from 'react';
import { 
  PhoneOff, 
  Mic, 
  MicOff, 
  Video as VideoIcon, 
  VideoOff, 
  Maximize2, 
  Minimize2, 
  Hand, 
  Monitor, 
  MessageSquare, 
  Grid, 
  Zap, 
  Shield, 
  Sparkles,
  Volume2,
  VolumeX,
  PenTool,
  Circle as CircleIcon,
  Square,
  Eraser,
  Pencil,
  Trash2,
  Download,
  RectangleHorizontal,
  Circle as DrawingCircle
} from 'lucide-react';
import { User } from '../types';
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';

interface CallInterfaceProps {
  peer: User;
  type: 'audio' | 'video';
  isAi?: boolean;
  onClose: () => void;
}

// Helper functions for Gemini Live API
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function createBlob(data: Float32Array): { data: string; mimeType: string } {
  const l = data.length;
  const int16 = new Int16Array(l);
  for (let i = 0; i < l; i++) {
    int16[i] = data[i] * 32768;
  }
  return {
    data: encode(new Uint8Array(int16.buffer)),
    mimeType: 'audio/pcm;rate=16000',
  };
}

type DrawingTool = 'pen' | 'eraser' | 'rect' | 'circle';

export default function CallInterface({ peer, type, isAi, onClose }: CallInterfaceProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(type === 'audio');
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isWhiteboardActive, setIsWhiteboardActive] = useState(false);
  const [drawingTool, setDrawingTool] = useState<DrawingTool>('pen');
  const [drawingColor, setDrawingColor] = useState('#6366f1');
  const [callDuration, setCallDuration] = useState(0);
  const [isAiConnecting, setIsAiConnecting] = useState(isAi);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  
  // Whiteboard Canvas Refs
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null); // For drawing previews (like shapes)
  const isDrawingRef = useRef(false);
  const startPosRef = useRef({ x: 0, y: 0 });

  // Gemini Live refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const outAudioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  useEffect(() => {
    const timer = setInterval(() => setCallDuration(d => d + 1), 1000);
    
    const initMedia = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: true, // Always request video for the whiteboard capability 
          audio: true 
        });
        streamRef.current = stream;
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }

        if (isAi) {
          await startAiCall(stream);
        }
      } catch (err) {
        console.error('Error accessing media devices:', err);
      }
    };

    initMedia();

    return () => {
      clearInterval(timer);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
      }
      audioContextRef.current?.close();
      outAudioContextRef.current?.close();
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
    };
  }, [isAi]);

  // Canvas Resize Logic
  useEffect(() => {
    if (!isWhiteboardActive) return;
    const setupCanvas = (canvas: HTMLCanvasElement | null) => {
      if (!canvas) return;
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (rect) {
        canvas.width = rect.width;
        canvas.height = rect.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
        }
      }
    };
    setupCanvas(canvasRef.current);
    setupCanvas(overlayCanvasRef.current);
  }, [isWhiteboardActive]);

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const startRecording = () => {
    if (!streamRef.current) return;
    recordedChunksRef.current = [];
    const options = { mimeType: 'video/webm; codecs=vp9' };
    
    try {
      const recorder = new MediaRecorder(streamRef.current, options);
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };
      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `baate-call-recording-${new Date().getTime()}.webm`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
      };
      recorder.start();
      mediaRecorderRef.current = recorder;
      setIsRecording(true);
    } catch (err) {
      console.error('Recording error:', err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const startAiCall = async (stream: MediaStream) => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 16000});
    outAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
    
    const sessionPromise = ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-09-2025',
      callbacks: {
        onopen: () => {
          setIsAiConnecting(false);
          const source = audioContextRef.current!.createMediaStreamSource(stream);
          const scriptProcessor = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
          scriptProcessor.onaudioprocess = (e) => {
            if (isMuted) return;
            const inputData = e.inputBuffer.getChannelData(0);
            const pcmBlob = createBlob(inputData);
            sessionPromise.then((session) => {
              session.sendRealtimeInput({ media: pcmBlob });
            });
          };
          source.connect(scriptProcessor);
          scriptProcessor.connect(audioContextRef.current!.destination);
        },
        onmessage: async (message: LiveServerMessage) => {
          const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData.data;
          if (base64Audio) {
            const ctx = outAudioContextRef.current!;
            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
            const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
            const source = ctx.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(ctx.destination);
            source.start(nextStartTimeRef.current);
            nextStartTimeRef.current += audioBuffer.duration;
            sourcesRef.current.add(source);
          }
          if (message.serverContent?.interrupted) {
            sourcesRef.current.forEach(s => s.stop());
            sourcesRef.current.clear();
            nextStartTimeRef.current = 0;
          }
        },
        onerror: (e: any) => console.error('AI Call Error:', e),
        onclose: () => onClose()
      },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
        },
        systemInstruction: `You are BAATE AI, a brilliant and detailed academic tutor. You are speaking with a ${peer.major} student. Provide insightful, thorough, and highly educational verbal explanations. If the student is confused, explain the concepts in multiple ways with great detail. You are knowledgeable, supportive, and sophisticated.`
      }
    });
  };

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    if ('touches' in e) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    isDrawingRef.current = true;
    const pos = getPos(e);
    startPosRef.current = pos;
    
    if (drawingTool === 'pen' || drawingTool === 'eraser') {
      const ctx = canvasRef.current?.getContext('2d');
      if (ctx) {
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
      }
    }
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawingRef.current) return;
    const currentPos = getPos(e);
    const mainCtx = canvasRef.current?.getContext('2d');
    const overlayCtx = overlayCanvasRef.current?.getContext('2d');

    if (!mainCtx || !overlayCtx) return;

    if (drawingTool === 'pen' || drawingTool === 'eraser') {
      mainCtx.strokeStyle = drawingTool === 'eraser' ? '#00000000' : drawingColor;
      mainCtx.globalCompositeOperation = drawingTool === 'eraser' ? 'destination-out' : 'source-over';
      mainCtx.lineWidth = drawingTool === 'eraser' ? 30 : 4;
      mainCtx.lineTo(currentPos.x, currentPos.y);
      mainCtx.stroke();
    } else {
      // Shape Preview on Overlay Canvas
      overlayCtx.clearRect(0, 0, overlayCanvasRef.current!.width, overlayCanvasRef.current!.height);
      overlayCtx.strokeStyle = drawingColor;
      overlayCtx.lineWidth = 4;
      overlayCtx.beginPath();
      
      const width = currentPos.x - startPosRef.current.x;
      const height = currentPos.y - startPosRef.current.y;

      if (drawingTool === 'rect') {
        overlayCtx.strokeRect(startPosRef.current.x, startPosRef.current.y, width, height);
      } else if (drawingTool === 'circle') {
        const radius = Math.sqrt(width * width + height * height);
        overlayCtx.arc(startPosRef.current.x, startPosRef.current.y, radius, 0, Math.PI * 2);
        overlayCtx.stroke();
      }
    }
  };

  const stopDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    
    const mainCtx = canvasRef.current?.getContext('2d');
    const overlayCtx = overlayCanvasRef.current?.getContext('2d');
    if (!mainCtx || !overlayCtx) return;

    // Commit shape to main canvas
    if (drawingTool === 'rect' || drawingTool === 'circle') {
      const currentPos = getPos(e);
      const width = currentPos.x - startPosRef.current.x;
      const height = currentPos.y - startPosRef.current.y;
      
      mainCtx.globalCompositeOperation = 'source-over';
      mainCtx.strokeStyle = drawingColor;
      mainCtx.lineWidth = 4;
      mainCtx.beginPath();

      if (drawingTool === 'rect') {
        mainCtx.strokeRect(startPosRef.current.x, startPosRef.current.y, width, height);
      } else if (drawingTool === 'circle') {
        const radius = Math.sqrt(width * width + height * height);
        mainCtx.arc(startPosRef.current.x, startPosRef.current.y, radius, 0, Math.PI * 2);
        mainCtx.stroke();
      }
      overlayCtx.clearRect(0, 0, overlayCanvasRef.current!.width, overlayCanvasRef.current!.height);
    }
  };

  const clearCanvas = () => {
    const ctx = canvasRef.current?.getContext('2d');
    ctx?.clearRect(0, 0, canvasRef.current!.width, canvasRef.current!.height);
  };

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-[300] bg-black flex flex-col items-center justify-center p-4 md:p-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] left-[30%] w-[600px] h-[600px] bg-indigo-600 rounded-full blur-[200px] animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[30%] w-[500px] h-[500px] bg-violet-600 rounded-full blur-[180px] delay-1000"></div>
      </div>

      <div className="relative w-full max-w-6xl aspect-video md:aspect-[21/9] bg-[#050505] rounded-[48px] border border-white/5 shadow-3xl overflow-hidden flex flex-col md:flex-row">
        
        <div className="flex-1 relative bg-gradient-to-tr from-black to-slate-900 flex flex-col items-center justify-center">
          
          {/* Main Feed Content */}
          {!isWhiteboardActive ? (
            isAi ? (
              <div className="flex flex-col items-center gap-8 text-center animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="relative">
                  <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-indigo-600 flex items-center justify-center shadow-2xl shadow-indigo-600/40 border-8 border-white/5 animate-bounce-slow">
                     <Sparkles className="w-16 h-16 md:w-24 md:h-24 text-white" />
                  </div>
                  <div className="absolute inset-0 rounded-full border-4 border-indigo-500/30 animate-ping"></div>
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase italic">BAATE AI</h2>
                  <p className="text-indigo-400 font-black uppercase tracking-[0.3em] text-xs">
                    {isAiConnecting ? 'Establishing Connection...' : 'AI Academic Partner Live'}
                  </p>
                </div>
              </div>
            ) : (
              <>
                {type === 'video' ? (
                  <video 
                    ref={remoteVideoRef} 
                    autoPlay playsInline muted 
                    className="w-full h-full object-cover grayscale opacity-40 blur-sm"
                  />
                ) : null}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                   <img src={peer.avatar} className="w-32 h-32 rounded-3xl shadow-2xl border-4 border-white/5 mb-6" alt="" />
                   <h2 className="text-3xl font-black tracking-tight">{peer.name}</h2>
                   <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest mt-2">{peer.major} • Year {peer.year}</p>
                </div>
              </>
            )
          ) : (
            /* Whiteboard Canvas Layer */
            <div className="absolute inset-0 z-20 bg-black/40 backdrop-blur-sm cursor-crosshair">
              <canvas 
                ref={canvasRef}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                className="absolute inset-0 w-full h-full"
              />
              <canvas 
                ref={overlayCanvasRef}
                className="absolute inset-0 w-full h-full pointer-events-none"
              />

              {/* Whiteboard Specific Controls */}
              <div className="absolute top-8 right-8 flex flex-col gap-3 bg-black/60 backdrop-blur-xl p-3 rounded-[32px] border border-white/10 shadow-2xl z-30">
                 {[
                   { id: 'pen', icon: Pencil },
                   { id: 'eraser', icon: Eraser },
                   { id: 'rect', icon: RectangleHorizontal },
                   { id: 'circle', icon: DrawingCircle }
                 ].map(t => (
                   <button 
                     key={t.id}
                     onClick={() => setDrawingTool(t.id as DrawingTool)}
                     className={`p-3 rounded-2xl transition-all ${drawingTool === t.id ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                   >
                     <t.icon className="w-5 h-5" />
                   </button>
                 ))}
                 <div className="w-8 h-px bg-white/10 mx-auto my-1"></div>
                 {['#6366f1', '#f43f5e', '#10b981', '#ffffff'].map(c => (
                   <button 
                     key={c}
                     onClick={() => setDrawingColor(c)}
                     className={`w-6 h-6 rounded-full border-2 mx-auto transition-transform hover:scale-125 ${drawingColor === c ? 'border-white ring-2 ring-indigo-500/50' : 'border-transparent'}`}
                     style={{ backgroundColor: c }}
                   />
                 ))}
                 <div className="w-8 h-px bg-white/10 mx-auto my-1"></div>
                 <button onClick={clearCanvas} className="p-3 rounded-2xl text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-all">
                    <Trash2 className="w-5 h-5" />
                 </button>
              </div>
            </div>
          )}

          {/* Call Metadata */}
          <div className="absolute top-8 left-8 flex items-center gap-4 z-40">
             <div className="bg-black/60 backdrop-blur-xl px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-black tracking-widest text-white">{formatTime(callDuration)}</span>
             </div>
             {isRecording && (
                <div className="bg-red-600/20 backdrop-blur-xl px-4 py-2 rounded-full border border-red-600/30 flex items-center gap-2 animate-pulse">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  <span className="text-[9px] font-black uppercase tracking-widest text-red-500">REC</span>
                </div>
             )}
             {isWhiteboardActive && (
                <div className="bg-indigo-600/20 backdrop-blur-xl px-4 py-2 rounded-full border border-indigo-600/30 flex items-center gap-2">
                  <PenTool className="w-3 h-3 text-indigo-400" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-indigo-400">STUDIO ACTIVE</span>
                </div>
             )}
          </div>
        </div>

        {/* Local Feed Overlay */}
        <div className="absolute bottom-24 right-8 w-48 h-32 md:w-80 md:h-48 rounded-[32px] overflow-hidden border-2 border-white/10 shadow-2xl shadow-black bg-black z-50">
           <video 
             ref={localVideoRef} 
             autoPlay playsInline muted 
             className={`w-full h-full object-cover ${isCameraOff ? 'hidden' : ''}`}
           />
           {isCameraOff && (
              <div className="w-full h-full flex items-center justify-center bg-white/5">
                 <VideoOff className="w-8 h-8 text-slate-700" />
              </div>
           )}
           <div className="absolute top-4 right-4 bg-indigo-600 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest">YOU</div>
        </div>
      </div>

      {/* Control Bar */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:gap-6 bg-black/60 backdrop-blur-3xl px-8 py-6 rounded-[40px] border border-white/10 shadow-3xl z-40">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className={`p-5 rounded-3xl transition-all ${isMuted ? 'bg-red-600 text-white' : 'bg-white/5 text-slate-400 hover:text-white'}`}
        >
          {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
        </button>

        <button 
          onClick={() => setIsCameraOff(!isCameraOff)}
          className={`p-5 rounded-3xl transition-all ${isCameraOff ? 'bg-red-600 text-white' : 'bg-white/5 text-slate-400 hover:text-white'}`}
        >
          {isCameraOff ? <VideoOff className="w-6 h-6" /> : <VideoIcon className="w-6 h-6" />}
        </button>

        <div className="w-px h-10 bg-white/10 mx-2"></div>

        <button 
          onClick={toggleRecording}
          className={`p-5 rounded-3xl transition-all ${isRecording ? 'bg-red-600 text-white' : 'bg-white/5 text-slate-400 hover:text-white'}`}
          title={isRecording ? "Stop Recording" : "Start Recording"}
        >
          {isRecording ? <Square className="w-6 h-6" /> : <CircleIcon className="w-6 h-6" />}
        </button>

        <button 
          onClick={() => setIsWhiteboardActive(!isWhiteboardActive)}
          className={`p-5 rounded-3xl transition-all ${isWhiteboardActive ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-white/5 text-slate-400 hover:text-white'}`}
          title="Toggle Whiteboard"
        >
          <PenTool className="w-6 h-6" />
        </button>

        <button 
          onClick={() => setIsHandRaised(!isHandRaised)}
          className={`p-5 rounded-3xl transition-all ${isHandRaised ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30' : 'bg-white/5 text-slate-400 hover:text-white'}`}
          title="Raise Hand"
        >
          <Hand className="w-6 h-6" />
        </button>

        <button className="p-5 rounded-3xl bg-white/5 text-slate-400 hover:text-white transition-all" title="Share Screen">
          <Monitor className="w-6 h-6" />
        </button>

        <button 
          onClick={onClose}
          className="p-5 rounded-3xl bg-red-600 text-white hover:bg-red-700 transition-all shadow-xl shadow-red-600/20 hover:scale-110 active:scale-95"
          title="End Call"
        >
          <PhoneOff className="w-6 h-6" />
        </button>
      </div>

      {isHandRaised && (
        <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-amber-500 text-white px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest shadow-2xl animate-in slide-in-from-top-4">
          👋 You raised your hand
        </div>
      )}
    </div>
  );
}
