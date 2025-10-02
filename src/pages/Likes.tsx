import axios from "axios";
import { useEffect, useState, type ReactElement } from "react";
import ProductItem from "../components/ProductItem";
import { IProduct } from "../models/IAllProducts";
import { getOneProduct } from "../services/productService";
import { allLikes } from "../utils/likesStore";

export default function Likes(): ReactElement {
  const [products, setProducts] = useState<IProduct[]>([]);
  useEffect(() => {
    let productArr: IProduct[] = [];
    axios.all(allLikes().map((id) => getOneProduct(id))).then((responses) => {
      responses.map((response) => {
        productArr.push(response.data.data);
      });
      setProducts(productArr);
    });
  }, []);
  return (
    <>
      <h2>Likes</h2>
      <div className="row">
        {products.map((item, index) => (
          <div key={index} className="col-sm-4">
            <ProductItem item={item} />
          </div>
        ))}
      </div>
    </>
  );
}
