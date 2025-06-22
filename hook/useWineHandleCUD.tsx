import { useRef, useState, Dispatch, SetStateAction } from "react";
import { CreateWineRequest } from "@/types/wine";
import { addWineRepository, updateWineRepository } from "@/repository/sql";
import { useToast } from "@/components/ui/use-toast";
import { useApp } from "@/context/AppContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export const useWineHandleCUD = (
  wine: CreateWineRequest,
  setWine: Dispatch<SetStateAction<CreateWineRequest>>,
  typeSubmit: "create" | "update" = "create"
) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { refreshWines } = useApp();
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  // Estados para la cámara
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  const openCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      });

      setStream(mediaStream);
      setIsCameraOpen(true);

      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
          videoRef.current.play();
        }
      }, 100);
    } catch (error) {
      console.error("Error accessing camera:", error);
      alert(
        "No se pudo acceder a la cámara. Por favor, verifica los permisos."
      );
    }
  };

  const closeCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setIsCameraOpen(false);
  };

  const removeImage = () => {
    if (wine.image.preview?.startsWith("blob:")) {
      URL.revokeObjectURL(wine.image.preview);
    }
    setWine((prev: CreateWineRequest) => ({
      ...prev,
      image: {
        url: "",
        file: undefined,
        preview: undefined,
      },
    }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");

      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);

        // Generar un nombre único para el archivo
        const fileName = `${Math.random()
          .toString(36)
          .substring(2)}_${Date.now()}.jpg`;

        canvas.toBlob(
          (blob) => {
            if (blob) {
              // Crear un archivo a partir del blob
              const file = new File([blob], fileName, { type: "image/jpeg" });
              const imageUrl = URL.createObjectURL(blob);
              setWine((prev: CreateWineRequest) => ({
                ...prev,
                image: {
                  url: "",
                  file: file,
                  preview: imageUrl,
                },
              }));
              closeCamera();
            }
          },
          "image/jpeg",
          0.8
        );
      }
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const maxSize = 2 * 1024 * 1024;
      if (file.size > maxSize) {
        toast({
          title: "Archivo demasiado grande",
          description: "La imagen debe tener un tamaño máximo de 2MB.",
          variant: "destructive",
        });
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        setWine((prev: CreateWineRequest) => ({
          ...prev,
          image: {
            url: "",
            file: file,
            preview: imageUrl,
          },
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!user) {
        throw new Error("Usuario no encontrado");
      }

      // Validar campos requeridos
      if (!wine.name || !wine.type || !wine.rating) {
        throw new Error("Por favor completa todos los campos requeridos");
      }

      if (typeSubmit === "create") {
        await addWineRepository(wine);
      }
      if (typeSubmit === "update") {
        await updateWineRepository(wine);
      }

      await refreshWines();

      const message = {
        create: {
          title: "¡Vino agregado!",
          description: "El vino ha sido agregado exitosamente a tu colección.",
        },
        update: {
          title: "¡Vino actualizado!",
          description: "El vino ha sido actualizado exitosamente.",
        },
      };
      toast({
        title: message[typeSubmit].title,
        description: message[typeSubmit].description,
        variant: "success",
      });
      setTimeout(() => {
        router.push("/dashboard");
      }, 1000);
    } catch (error) {
      const message = {
        create: {
          title: "Error",
          description:
            "Hubo un error al agregar el vino. Por favor intenta nuevamente.",
        },
        update: {
          title: "Error",
          description:
            "Hubo un error al actualizar el vino. Por favor intenta nuevamente.",
        },
      };
      console.error("Error al guardar el vino:", error);
      toast({
        title: message[typeSubmit].title,
        description: message[typeSubmit].description,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isCameraOpen,
    openCamera,
    closeCamera,
    removeImage,
    capturePhoto,
    handleImageUpload,
    fileInputRef,
    videoRef,
    canvasRef,
    isLoading,
    setIsLoading,
    handleSubmit,
  };
};
