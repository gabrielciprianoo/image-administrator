import { safeParse } from "valibot";
import api from "./axiosInstance";
import { ResponseImages } from "@/schemas";

const PER_PAGE = 20;

function validateImages(data: unknown) {
  const result = safeParse(ResponseImages, data);
  if (!result.success) {
    console.error("❌ Data inválida", result.issues);
    throw new Error("Respuesta inválida de la API de Unsplash");
  }
  return result.output;
}

export async function fetchImages(term?: string) {
  if (term) {
    const res = await api.get("/search/photos", {
      params: { query: term, per_page: PER_PAGE, page: 1 },
    });
    return validateImages(res.data.results);
  }

  const res = await api.get("/photos/random", { params: { count: PER_PAGE } });
  return validateImages(res.data);
}


export async function fetchMoreImages(term: string, page: number) {
  if (term) {
    const res = await api.get("/search/photos", {
      params: { query: term, per_page: PER_PAGE, page },
    });
    return validateImages(res.data.results);
  }

  const res = await api.get("/photos", { params: { per_page: PER_PAGE, page } });
  return validateImages(res.data);
}
