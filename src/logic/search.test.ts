import { describe, expect, test } from "vitest";

const imageBaseUrl = `${import.meta.env.BASE_URL}products`;

import { filterProducts } from "./search";
import type { Product } from "../types";

const productsArr: Product[] = [
  {
    id: 1,
    name: "Гель для стирки",
    price: 340,
    description: "Жидкое средство для стирки повседневной одежды.",
    image: `${imageBaseUrl}/household_gel.png`,
    volume: "1 л",
    category: "household",
  },
  {
    id: 2,
    name: "Шампунь для волос",
    price: 280,
    description: "Шампунь для ежедневного ухода за волосами.",
    image: `${imageBaseUrl}/hygiene_shampoo.png`,
    volume: "400 мл",
    category: "hygiene",
  },
];

describe("filterProducts", () => {
  test("функция возвращает все товары при вводе пустой строки", () => {
    const searchStr = "";

    expect(filterProducts(productsArr, searchStr)).toEqual(productsArr);
  });

  test("функция возвращает товар со словом 'гель' в названии", () => {
    const searchStr = "гель";

    expect(filterProducts(productsArr, searchStr)).toEqual([
      {
        id: 1,
        name: "Гель для стирки",
        price: 340,
        description: "Жидкое средство для стирки повседневной одежды.",
        image: `${imageBaseUrl}/household_gel.png`,
        volume: "1 л",
        category: "household",
      },
    ]);
  });

  test("функция возвращает товар со словом 'шампунь' в названии", () => {
    const searchStr = "шампунь";

    expect(filterProducts(productsArr, searchStr)).toEqual([
      {
        id: 2,
        name: "Шампунь для волос",
        price: 280,
        description: "Шампунь для ежедневного ухода за волосами.",
        image: `${imageBaseUrl}/hygiene_shampoo.png`,
        volume: "400 мл",
        category: "hygiene",
      },
    ]);
  });

  test("функция возвращает пустой массив при вводе слова которого нет в среди имени товаров", () => {
    const searchStr = "дезодорант";

    expect(filterProducts(productsArr, searchStr)).toEqual([]);
  });
});
