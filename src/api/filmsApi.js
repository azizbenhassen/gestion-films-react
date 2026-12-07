import axios from "axios";


const API_URL = "http://localhost:3000/movies";



export async function getFilms() {
  const response = await axios.get(API_URL);
  return response.data;
}

export async function getFilmById(id) {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
}

export async function addFilm(film) {
  const response = await axios.post(API_URL, film);
  return response.data;
}

export async function updateFilm(id, film) {
  const response = await axios.put(`${API_URL}/${id}`, film);
  return response.data;
}

export async function deleteFilm(id) {
  await axios.delete(`${API_URL}/${id}`);
}
