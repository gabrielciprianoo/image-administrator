import api from "./axiosInstance";


export async function fetchImages(term?: string) {
  if (term) {
    const res = await api.get("/search/photos", {
      params: { query: term, per_page: 20, page: 1 },
    });
    return res.data.results;
  } else {
    const res = await api.get("/photos/random", { params: { count: 20 } });
    return res.data;
  }
}

export async function fetchMoreImages(term: string, page: number) {
  if (term) {
    const res = await api.get("/search/photos", {
      params: { query: term, per_page: 20, page },
    });
    return res.data.results;
  } else {
    const res = await api.get("/photos", { params: { per_page: 20, page } });
    return res.data;
  }
}
