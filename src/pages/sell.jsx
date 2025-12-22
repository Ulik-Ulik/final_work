import React from "react";
import ProgramBlock from "../components/programblock/ProgramBlock.jsx";
import Block from "../components/infobox/infobox.jsx";

// Пример изображений (замени на свои пути)
import artwork1 from "../assets/imgs/artwork1.jpg";
import artwork2 from "../assets/imgs/artwork2.jpg";
import artwork3 from "../assets/imgs/artwork3.jpg";


function Sell() {
  const sales = [
    {
      title: "Картины для интерьера",
      text: "Подберите работы, которые гармонично впишутся в ваш интерьер.",
      img: artwork1,
      bgColor: "#c0708b",
      items: [
        "Натюрморты",
        "Пейзажи",
        "Абстракции",
        "Минимализм"
      ]
    },
    {
      title: "Авторские портреты",
      text: "Индивидуальный портрет по фотографии или эскизу.",
      img: artwork2,
      bgColor: "#717370",
      items: [
        "Портрет маслом",
        "Портрет акварелью",
        "Цифровой портрет",
        "Сюрреалистический стиль"
      ]
    },
    {
      title: "Подарочные и сувенирные работы",
      text: "Малые форматы для подарка или коллекции.",
      img: artwork3,
      bgColor: "#c0708b",
      items: [
        "Мини-картины",
        "Иллюстрации",
        "Авторские открытки",
        "Подарочные наборы"
      ]
    }
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px"
      }}
    >
      {sales.map((sale, index) => (
        <ProgramBlock
          key={index}
          title={sale.title}
          text={sale.text}
          imgsrc={sale.img}
          items={sale.items}
          bgColor={sale.bgColor}
        />
      ))}

    </div>
  );
}

export default Sell;