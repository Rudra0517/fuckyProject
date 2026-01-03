import React, { useContext } from "react";
import { MdDelete } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import { GlobalContext } from "../globalContext/GlobalContext";

const Products = () => {
  const { products, setProducts } = useContext(GlobalContext);
  const randomColor = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
  };
  const color = randomColor();
  const stars = [1, 2, 3, 4, 5];
  const deleteItem = (id) => {
    const result = products.filter((ele) => ele.id !== id);
    setProducts(result);
  };
  return (
    <div className="ml-[200px]">
      <div className="h-[90vh] w-4/5 m-auto flex items-center justify-evenly flex-wrap">
        {products.map((ele, index) => {
          return (
            <div
              className="w-[280px] h-[380px] shadow-[1px_1px_8px_0.7px_black] m-5 bg-[rgb(240,255,244)] relative overflow-hidden rounded-[10px] z-[1]"
              style={{ backgroundColor: color }}
              key={index}
            >
              <div className="h-1/4 w-full z-[2] flex justify-around items-center">
                <div className="h-full w-2/3 text-[rgba(245,245,220,0.947)] flex flex-col justify-evenly items-start">
                  <h2>{ele.title.split(" ").slice(0, 3).join(" ")}</h2>
                  <p>
                    {ele.description
                      .split(" ")
                      .slice(0, 8)
                      .join(" ")
                      .toLowerCase()}
                  </p>
                </div>
                <div className="h-4/5 w-[28%] rounded-full flex justify-center items-center text-[#05497A] font-extrabold text-[20px] font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif] bg-[#FFDBCD]">
                  ${ele.price}
                </div>
              </div>
              <div className="h-[55%] w-full flex items-center justify-center">
                <div className="h-[190px] w-[190px] rounded-full relative bg-[#fdddcce4] flex justify-center items-center">
                  <img
                    src={ele.image}
                    alt=""
                    className="z-10 object-cover object-top pt-[15px] pr-[25px] h-[180px] w-[180px] rounded-full"
                  />
                </div>
              </div>
              <div className="h-[15%] w-full flex justify-evenly items-center">
                <div className="h-[70%] w-2/5 flex justify-center items-center rounded-[40px] bg-[#0c4166ef] text-white text-lg cursor-pointer">
                  <button
                    onClick={() => deleteItem(ele.id)}
                    className="h-full w-full bg-transparent rounded-[20px] border-none cursor-pointer text-[rgba(255,255,255,0.925)] flex items-center justify-center p-[5px]"
                  >
                    Delete
                    <MdDelete className="icon" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Products;
