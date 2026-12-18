import { config } from "../config.js";

const catalog = [
  ["Arc Desk Lamp","Home","Warm light, sculptural form.",2499,"#e8d8c5","lamp"],
  ["Everyday Ceramic Mug","Home","A quiet start to your morning.",699,"#d7dfd1","mug"],
  ["Canvas Market Tote","Accessories","Room for all the little things.",899,"#d9c8aa","tote"],
  ["Studio Wireless Headphones","Tech","Focus in, noise out.",3999,"#c9d5df","headphones"],
  ["Linen Cushion Cover","Home","Soft texture for slower evenings.",1199,"#d9c5c0","cushion"],
  ["Field Notes Journal","Stationery","A place for your next big idea.",449,"#d7c9ad","journal"],
  ["Compact Bluetooth Speaker","Tech","Small size, generous sound.",2199,"#c5d1c8","speaker"],
  ["Minimal Steel Bottle","Accessories","Hydration, without the fuss.",799,"#cbd5d8","bottle"],
  ["Soft Knit Throw","Home","An extra layer of comfort.",1899,"#d8cbbf","throw"],
  ["Everyday Sunglasses","Accessories","A classic shape for bright days.",1499,"#c9c1b2","sunglasses"],
  ["Wireless Charging Pad","Tech","Power up, simply.",999,"#d3d2c8","charger"],
  ["Pocket Sketchbook","Stationery","For ideas on the move.",349,"#dfd0c1","sketchbook"]
];

export function createProducts(count = 5000) {
  return Array.from({ length: count }, (_, index) => {
    const item = catalog[index % catalog.length];
    const id = index + 1;
    return {
      id,
      name: index < catalog.length ? item[0] : `${item[0]} ${Math.floor(index / catalog.length) + 1}`,
      category: item[1],
      description: item[2],
      price: item[3] + ((index * 37) % 401),
      color: item[4],
      visual: item[5],
      featured: index < catalog.length
    };
  });
}

export const products = createProducts(config.demoProductCount);
