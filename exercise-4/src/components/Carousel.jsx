import React, { useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

export const Carousel = ({ images }) => {
  /* You will need to  use  state to mnage the current image */
  const [imageIndex, setImageIndex] = useState(0);

  /* You will need to hanle the click on left and right button */
  function handleleft(){
    setImageIndex( prev => prev === 0 ? images.length - 1 : prev -1);
  }
  function handleright(){
    setImageIndex( prev => prev === images.length - 1 ? 0: prev +1);
  }

  /* You will need to manage the cases when we are on the last image or first image*/

  return (
    <div className="carousel">
      <BsArrowLeftCircleFill className="arrow arrow-left" onClick={handleleft}  />

      {/* YOu will need to display the current image, not the first one.. */}
      <img src={images[imageIndex].src} alt={images[imageIndex].alt} className="slide" />

      <BsArrowRightCircleFill className="arrow arrow-right" onClick={handleright}  />
    </div>
  );
};
