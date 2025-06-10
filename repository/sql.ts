import {
  CreateWineRequest,
  toDomain,
  toEntity,
  Wine,
  WineEntity,
} from "@/types/wine";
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

export const addWineRepository = async (wine: CreateWineRequest) => {
  const supabase = createClient();

  if (wine.image?.file) {
    try {
      const imageUrl = await uploadImageRepository(wine.image.file);
      wine.image.url = imageUrl;
    } catch (error) {
      console.error("Error al subir la imagen:", error);
      throw new Error("Error al subir la imagen");
    }
  }

  if (wine.audio?.file) {
    try {
      const audioUrl = await uploadAudioRepository(wine.audio.file);
      wine.audio.url = audioUrl;
    } catch (error) {
      console.error("Error al subir el audio:", error);
      throw new Error("Error al subir el audio");
    }
  }

  const wineData = toEntity(wine);

  const { error } = await supabase.from("wines").insert(wineData);
  if (error) {
    console.error("Error al agregar el vino:", error);
    throw error;
  }

  return wineData;
};

export const getUserWines = async (userId: string): Promise<Wine[] | null> => {
  const supabase = createClient();
  const { data: wineEntities, error } = (await supabase
    .from("wines")
    .select("*")
    .eq("user_id", userId)
    .order("date_added", { ascending: false })) as {
    data: WineEntity[] | null;
    error: Error | null;
  };

  if (error || !wineEntities) {
    console.error("Error al obtener los vinos:", error);
    throw error;
  }
  const wines = wineEntities.map((wineEntity) => toDomain(wineEntity));

  const winesWithPrivateUrls = await Promise.all(
    wines.map(async (wine) => {
      if (wine?.image?.url) {
        const { data: imageSignedUrlData, error: urlError } =
          await supabase.storage
            .from("mis.vinos.bucket")
            .createSignedUrl(wine.image.url, 60 * 60);
        if (urlError) {
          console.error("Error al obtener la URL firmada:", urlError);
        }
        wine = {
          ...wine,
          image: {
            ...wine.image,
            signedUrl: imageSignedUrlData?.signedUrl || "",
          },
        };
      }
      if (wine?.audio?.url) {
        const { data: audioSignedUrlData, error: urlError } =
          await supabase.storage
            .from("mis.vinos.bucket")
            .createSignedUrl(wine.audio.url, 60 * 60);
        if (urlError) {
          console.error("Error al obtener la URL firmada:", urlError);
        }

        wine = {
          ...wine,
          audio: {
            ...wine.audio,
            signedUrl: audioSignedUrlData?.signedUrl || "",
          },
        };
      }
      return wine;
    })
  );

  return winesWithPrivateUrls;
};

export const updateWineRepository = async (wine: CreateWineRequest) => {
  const supabase = createClient();

  if (wine.image?.file) {
    try {
      const imageUrl = await uploadImageRepository(wine.image.file);
      wine.image.url = imageUrl;
    } catch (error) {
      console.error("Error al subir la imagen:", error);
      throw new Error("Error al subir la imagen");
    }
  }

  if (wine.audio?.file) {
    try {
      const audioUrl = await uploadAudioRepository(wine.audio.file);
      wine.audio.url = audioUrl;
    } catch (error) {
      console.error("Error al subir el audio:", error);
      throw new Error("Error al subir el audio");
    }
  }

  const { data, error } = await supabase
    .from("wines")
    .update({
      name: wine.name,
      grapes: wine.grapes,
      type: wine.type,
      rating: wine.rating,
      description: wine.description,
      image: wine.image.url,
      region: wine.region,
      vintage: wine.vintage,
      price: wine.price,
      winery: wine.winery,
      audio: wine.audio.url,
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
  const filePath = `${session.user.id}/${Math.random()
    .toString(36)
    .substring(2)}_${Date.now()}.${fileExt}`;

  const { error } = await supabase.storage
    .from("mis.vinos.bucket")
    .upload(filePath, file, {
      upsert: true,
      cacheControl: "3600",
    });

  if (error) {
    console.error("Error al subir la imagen:", error);
    throw error;
  }

  return filePath;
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
  const filePath = `${session.user.id}/audios/${Math.random()
    .toString(36)
    .substring(2)}_${Date.now()}.${fileExt}`;

  const { error } = await supabase.storage
    .from("mis.vinos.bucket")
    .upload(`${filePath}`, file, {
      upsert: true,
      cacheControl: "3600",
    });

  if (error) {
    console.error("Error al subir el audio:", error);
    throw error;
  }

  return filePath;
};
