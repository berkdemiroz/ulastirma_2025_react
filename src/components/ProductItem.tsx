import { type ReactElement } from "react";
import { NavLink } from "react-router-dom";
import { IProduct } from "../models/IAllProducts";

export default function ProductItem(props: { item: IProduct }): ReactElement {
  return (
    <div className="card">
      <img src={props.item.images[0]} className="card-img-top" alt="..." />
      <div className="card-body">
        <h5 className="card-title" style={{ height: 50 }}>
          {props.item.title}
        </h5>
        <p className="card-text">Price: {props.item.price}₺</p>
        <NavLink
          to={"/productDetail/" + props.item.id}
          className="btn btn-primary"
        >
          Go to Detail
        </NavLink>
      </div>
    </div>
  );
}
