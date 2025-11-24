import { json } from "../lib/products.shared.js";

export async function handler(event) {
  console.log('one product handler')
  try {

    // console.log(event)
    // const id = getId(event);

    const id = event.path.split('/').at(-1)
    if (!id) return json(400, { message: "missing product id" });
    const products = [{id: 1,name:'nutrogina'},{id:2, name:'cereal'}]

    if (event.httpMethod === "GET") {
      const foundProduct = products.find( product => product.id == id)

      if (!foundProduct) return json(404, { message: "product not found" });
      return json(200, foundProduct);
    }
  } catch (e) {
    return json(500, { message: "server error", error: String(e) });
  }
}
