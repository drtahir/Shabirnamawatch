import type { APIRoute } from "astro";
import ratesData from "@/data/rates.json";

export const GET: APIRoute = () => {
  return new Response(JSON.stringify(ratesData), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=1800",
    },
  });
};
