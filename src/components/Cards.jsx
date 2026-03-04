import React from "react";

const Cards = (props) => {
  return (
    <div>
      <a href={props.elem.url} target="_blank">
        <div className="h-60 w-64 overflow-hidden bg-white rounded-xl">
          <img
            className="h-full w-full object-cover"
            src={props.elem.download_url}
            alt=""
          />
        </div>
        <h2 className="font-bold text-lg text-center pt-3">{props.elem.author}</h2>
      </a>
    </div>
  );
};

export default Cards;
