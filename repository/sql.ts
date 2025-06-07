import { AddWineFormData, Wine } from "@/types/wine";
import { createBrowserClient } from "@supabase/ssr";
import { Provider } from "@supabase/supabase-js";

export const createClient = () =>
  createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

export const loginMagicLinkRepository = async (email: string) => {
  const supabase = createClient();
  const { data, error } = await supabase.auth.signInWithOtp({
    email,
  });
  if (error) {
    throw error;
  }
  return data;
};

export const loginMediaSocialRepository = async (provider: Provider) => {
  const supabase = createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
  });
  if (error) {
    throw error;
  }
  return data;
};

export const addWineRepository = async (wine: AddWineFormData) => {
  const supabase = createClient();

  // Si wine.image es un File, subirlo primero
  if (wine.image instanceof File) {
    try {
      const imageUrl = await uploadImageRepository(wine.image);
      wine.image = imageUrl;
    } catch (error) {
      console.error("Error al subir la imagen:", error);
      throw new Error("Error al subir la imagen");
    }
  }

  // Si hay un archivo de audio, subirlo
  if (wine.audioFile instanceof File) {
    try {
      const audioUrl = await uploadAudioRepository(wine.audioFile);
      wine.audio = audioUrl;
    } catch (error) {
      console.error("Error al subir el audio:", error);
      throw new Error("Error al subir el audio");
    }
  }

  // Eliminar el audioFile antes de insertar en la base de datos
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { audioFile, imageFile, ...wineData } = wine;

  const { data, error } = await supabase.from("wines").insert(wineData);
  if (error) {
    console.error("Error al agregar el vino:", error);
    throw error;
  }
  return data;
};

export const getUserWines = async (userId: string): Promise<Wine[]> => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("wines")
    .select("*")
    .eq("user_id", userId)
    .order("date_added", { ascending: false });

  if (error) {
    console.error("Error al obtener los vinos:", error);
    throw error;
  }

  return data || [];
};

export const updateWineRepository = async (wine: Wine) => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("wines")
    .update({
      name: wine.name,
      grapes: wine.grapes,
      type: wine.type,
      rating: wine.rating,
      description: wine.description,
      image: wine.image,
      region: wine.region,
      vintage: wine.vintage,
      price: wine.price,
      winery: wine.winery,
    })
    .eq("id", wine.id)
    .eq("user_id", wine.user_id);

  if (error) {
    console.error("Error al actualizar el vino:", error);
    throw error;
  }
  return data;
};

export const deleteWineRepository = async (wineId: number, userId: string) => {
  const supabase = createClient();
  const { error } = await supabase
    .from("wines")
    .delete()
    .eq("id", wineId)
    .eq("user_id", userId);

  if (error) {
    console.error("Error al eliminar el vino:", error);
    throw error;
  }
};

export const uploadImageRepository = async (file: File) => {
  const supabase = createClient();

  // Obtener la sesión actual
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("No hay sesión activa");
  }

  const fileExt = file.name.split(".").pop();
  const fileName = `${session.user.id}/${Math.random()
    .toString(36)
    .substring(2)}_${Date.now()}.${fileExt}`;

  const { error } = await supabase.storage
    .from("mis.vinos.bucket")
    .upload(fileName, file, {
      upsert: true,
      cacheControl: "3600",
    });

  if (error) {
    console.error("Error al subir la imagen:", error);
    throw error;
  }

  // Obtener la URL pública del archivo
  const {
    data: { publicUrl },
  } = supabase.storage.from("mis.vinos.bucket").getPublicUrl(fileName);

  return publicUrl;
};

export const uploadAudioRepository = async (file: File) => {
  const supabase = createClient();

  // Obtener la sesión actual
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("No hay sesión activa");
  }

  const fileExt = file.name.split(".").pop();
  const fileName = `${session.user.id}/audios/${Math.random()
    .toString(36)
    .substring(2)}_${Date.now()}.${fileExt}`;

  const { error } = await supabase.storage
    .from("mis.vinos.bucket")
    .upload(`${fileName}`, file, {
      upsert: true,
      cacheControl: "3600",
    });

  if (error) {
    console.error("Error al subir el audio:", error);
    throw error;
  }

  // Obtener la URL pública del archivo
  const {
    data: { publicUrl },
  } = supabase.storage.from("mis.vinos.bucket").getPublicUrl(fileName);

  return publicUrl;
};
