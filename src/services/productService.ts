import { IAllProducts, IOneProduct } from "../models/IAllProducts";
import { apiConfig } from "./apiConfig";

export const getAllProducts = (page: number) => {
  const params = { page: page, per_page: 10 };
  return apiConfig.get<IAllProducts>("products", { params: params });
};

export const getOneProduct = (id: number) => {
  return apiConfig.get<IOneProduct>("products/" + id);
};
