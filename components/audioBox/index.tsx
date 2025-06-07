"use client";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Play, Square, Trash2, Mic } from "lucide-react";

const MAX_DURATION_SEC = 240; // ⏱️ 4 minutos

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};

export const AudioBox = ({
  setAudio,
}: {
  setAudio: (audio: File | null) => void;
}) => {
  const [recording, setRecording] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(MAX_DURATION_SEC);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Cuenta regresiva visual
  useEffect(() => {
    if (recording && secondsLeft > 0) {
      timerRef.current = setTimeout(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0) {
      stopRecording();
    }
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [recording, secondsLeft]);

  // Limpiar URL al desmontar
  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  const startRecording = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mediaRecorder = new MediaRecorder(stream, { mimeType: "audio/webm" });

    audioChunksRef.current = [];
    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) audioChunksRef.current.push(event.data);
    };

    mediaRecorder.onstop = async () => {
      const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
      const file = new File([blob], `voz-${Date.now()}.webm`, {
        type: "audio/webm",
      });

      // Crear URL para preview
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
      setAudio(file);
      stream.getTracks().forEach((track) => track.stop()); // 🔇 detiene el micrófono
    };

    mediaRecorderRef.current = mediaRecorder;
    mediaRecorder.start();
    setRecording(true);
    setSecondsLeft(MAX_DURATION_SEC);
  };

  const stopRecording = (e?: React.MouseEvent<HTMLButtonElement>) => {
    if (e) {
      e.preventDefault();
    }
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.stop();
    }
    setRecording(false);
    setSecondsLeft(MAX_DURATION_SEC);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  };

  const handlePlayPause = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleAudioEnded = (e: React.SyntheticEvent<HTMLAudioElement>) => {
    e.preventDefault();
    setIsPlaying(false);
  };

  const handleDelete = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
    setAudioUrl(null);
    setAudio(null);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  };

  return (
    <div className="border rounded space-y-4 w-full">
      {!audioUrl ? (
        <div className="flex justify-center">
          <Button
            onClick={recording ? stopRecording : startRecording}
            className={`flex items-center space-x-2 ${
              recording
                ? "border border-[#ff0000] bg-[#620000]/80 text-white hover:bg-[#620000]/80 dark:bg-[#620000]/80 dark:hover:bg-[#620000]/90 p-5"
                : "bg-[#8e55c2]/30 hover:bg-[#8e55c2]/40 dark:bg-[#8f4acd]/20 dark:hover:bg-[#8f4acd]/30 text-black dark:text-white border border-[#ab86ff]/50 p-5"
            }`}
          >
            {recording ? (
              <>
                <Square className="h-4 w-4" />
                <span>Detener Grabación</span>
              </>
            ) : (
              <>
                <Mic className="h-6 w-6" />
                <span>Grabar Nota de Voz</span>
              </>
            )}
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-800 p-3 rounded-lg border border-[#404959]">
            <audio
              ref={audioRef}
              src={audioUrl}
              onEnded={handleAudioEnded}
              className="hidden"
            />

            <div className="flex items-center space-x-3">
              <Button
                onClick={handlePlayPause}
                variant="ghost"
                size="sm"
                className="text-blue-600 hover:text-blue-700 dark:text-blue-400"
              >
                {isPlaying ? (
                  <Square className="h-6 w-6" />
                ) : (
                  <Play className="h-6 w-6" />
                )}
              </Button>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Nota de Voz
              </span>
            </div>

            <Button
              onClick={handleDelete}
              variant="ghost"
              size="sm"
              className="text-red-600 hover:text-red-700 dark:text-red-400"
            >
              <Trash2 className="h-6 w-6" />
            </Button>
          </div>
        </div>
      )}

      {recording && (
        <div className="text-center text-xl font-mono">
          ⏱️ {formatTime(secondsLeft)}
        </div>
      )}
    </div>
  );
};
