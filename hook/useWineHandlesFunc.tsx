import { CreateWineRequest } from "@/types/wine";
import { Dispatch, SetStateAction, useState } from "react";

export const useWineHandlesFunc = (
  wine: CreateWineRequest,
  setWine: Dispatch<SetStateAction<CreateWineRequest>>
) => {
  const [showCustomGrapeInput, setShowCustomGrapeInput] = useState(false);
  const [customGrape, setCustomGrape] = useState("");

  const handleRatingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "") {
      setWine((prev) => ({ ...prev, rating: "" }));
      return;
    }

    // Validar el formato del número (permitir números enteros y decimales hasta 1 decimal)
    const regex = /^\d*\.?\d{0,1}$/;
    if (regex.test(value)) {
      const numValue = parseFloat(value);
      if (!isNaN(numValue) && numValue >= 0 && numValue <= 10) {
        setWine((prev) => ({ ...prev, rating: value }));
      }
    }
  };

  const handleAddGrape = (grape: string) => {
    if (grape === "custom") {
      setShowCustomGrapeInput(true);
      return;
    }

    if (!wine.grapes?.includes(grape)) {
      setWine((prev) => ({
        ...prev,
        grapes: [...(prev.grapes || []), grape],
      }));
    }
  };

  const handleAddCustomGrape = () => {
    if (customGrape.trim() && !wine.grapes?.includes(customGrape.trim())) {
      setWine((prev) => ({
        ...prev,
        grapes: [...(prev.grapes || []), customGrape.trim()],
      }));
      setCustomGrape("");
      setShowCustomGrapeInput(false);
    }
  };

  const handleCustomGrapeKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddCustomGrape();
    }
  };

  const handleRemoveGrape = (grape: string) => {
    setWine((prev) => ({
      ...prev,
      grapes: prev.grapes?.filter((g) => g !== grape) || [],
    }));
  };

  return {
    handleRatingChange,
    handleAddGrape,
    showCustomGrapeInput,
    setShowCustomGrapeInput,
    handleAddCustomGrape,
    customGrape,
    setCustomGrape,
    handleCustomGrapeKeyDown,
    handleRemoveGrape,
  };
};
