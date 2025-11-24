import { z } from "zod";

import { json } from "../lib/products.shared";



export async function handler(event) {
  console.log('all products handler')
  try {
    if (event.httpMethod === "GET") {
      const products = [{id: 1,name:'nutrogina'},{id:2, name:'cereal'}]

      return json(200, products );
    }
  } catch (e) {
    return json(500, { message: "server error", error: String(e) });
  }
}