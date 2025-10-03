import axios from "axios";
import { useEffect, useState, type ReactElement } from "react";
import { useSelector } from "react-redux";
import ProductItem from "../components/ProductItem";
import Seo from "../components/Seo";
import { IProduct } from "../models/IAllProducts";
import { getOneProduct } from "../services/productService";
import { StateType } from "../useRedux/store";
import { allLikes } from "../utils/likesStore";

export default function Likes(): ReactElement {
  const likesArr = useSelector((state: StateType) => state.likesReducer);
  const [products, setProducts] = useState<IProduct[]>([]);
  useEffect(() => {
    let productArr: IProduct[] = [];
    axios.all(likesArr.map((id) => getOneProduct(id))).then((responses) => {
      responses.map((response) => {
        productArr.push(response.data.data);
      });
      setProducts(productArr);
    });
  }, [likesArr]);
  return (
    <>
      <Seo title="Likes" description="Likes Page Description" />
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
