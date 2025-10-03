import React, { useEffect, useState } from "react";
import ProductItem from "../components/ProductItem";
import Seo from "../components/Seo";
import { IProduct } from "../models/IAllProducts";
import { getAllProducts } from "../services/productService";

export default function DashboardPage() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [pages, setPages] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setProducts([]);
    getAllProducts(currentPage).then((response) => {
      const data = response.data;
      setProducts(data.data);
      let pageArr: number[] = [];
      for (let i = 1; i <= data.meta.pagination.total_pages; i++) {
        pageArr.push(i);
      }
      setPages(pageArr);
    });
  }, [currentPage]);
  return (
    <>
      <Seo title="Products" description="Dashboard Page" />
      <h2>Products</h2>
      <nav>
        <ul className="pagination pagination-sm justify-content-end">
          {pages.map((item, index) => (
            <li
              onClick={() => setCurrentPage(item)}
              key={index}
              className={
                item === currentPage ? "page-item active" : "page-item"
              }
            >
              <a className="page-link" type="button">
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>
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
