import { useEffect, useState, type ReactElement } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import Seo from "../components/Seo";
import { IProduct } from "../models/IAllProducts";
import { getOneProduct } from "../services/productService";
import { ELikes, ILikeAction } from "../useRedux/likesReducer";
import { addRemoveLike, allLikes, fncIsLike } from "../utils/likesStore";

export default function ProductDetail(): ReactElement {
  const params = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState<IProduct>();
  const [bigImage, setBigImage] = useState("");
  const [isLike, setIsLike] = useState(false);
  const id = Number(params.id);

  //redux data send
  const dispatch = useDispatch();

  useEffect(() => {
    const id = Number(params.id);
    if (Number.isInteger(id) && id > -1) {
      getOneProduct(id)
        .then((response) => {
          const data = response.data;
          setItem(data.data);
          setBigImage(data.data.images[0]);
          console.log(data);
        })
        .catch((error) => {
          navigate("/dashboard");
        });
    } else {
      navigate("/dashboard");
    }
  }, []);

  useEffect(() => {
    const isStatus = fncIsLike(id);
    setIsLike(isStatus);
  }, [isLike]);

  const addRemove = () => {
    setIsLike(!isLike);
    addRemoveLike(id);

    const arr = allLikes();
    const likesObj: ILikeAction = {
      type: ELikes.LIST,
      payload: arr,
    };
    dispatch(likesObj);
  };
  return (
    <>
      <Seo
        title={item ? item.title : "Product Detail"}
        description={item ? item.description : "Product Detail Page"}
      />
      {item && (
        <>
          <div className="row">
            <div className="col-sm-6">
              <h2>{item.title}</h2>
              <h3>{item.price}₺</h3>
              <p>
                <span className="badge text-bg-warning">{item.category}</span>
              </p>
              <i
                role="button"
                onClick={addRemove}
                className={
                  isLike
                    ? "bi bi-hand-thumbs-up-fill fs-3 text-success"
                    : "bi bi-hand-thumbs-up fs-3 text-success"
                }
              ></i>
              <p>{item.description}</p>
            </div>
            <div className="col-sm-6">
              <img src={bigImage} className="img-fluid" />
              <hr />
              {item.images.map((image, index) => (
                <img
                  onClick={() => setBigImage(image)}
                  role="button"
                  src={image}
                  className="img-thumbnail"
                  width={88}
                  key={index}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </>
  );
}
