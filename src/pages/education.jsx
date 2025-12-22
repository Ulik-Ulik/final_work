import React from "react";
import ProgramBlock from "../components/programblock/ProgramBlock.jsx";
import Block from '../components/infobox/infobox.jsx'


// Пример изображений (замени на свои пути)
import programImg1 from "../assets/imgs/programImg1.jpg";
import programImg2 from "../assets/imgs/programImg2.jpg";
import programImg3 from "../assets/imgs/programImg3.jpg";
import teacherImg from "../assets/imgs/teacher.jpg";

function Education() {
  const programs = [
    {
      title: "Базовый курс",
      text: "Подходит для тех, кто только начинает знакомство с живописью.",
      img: programImg1,
      bgColor: "#c0708b",
      items: [
        "Основы рисования",
        "Работа с формой",
        "Простые композиции",
        "Практика с нуля"
      ]
    },
    {
      title: "Продвинутый курс",
      text: "Для тех, кто хочет углубить навыки и найти свой стиль.",
      img: programImg2,
      bgColor: "#717370",
      items: [
        "Работа с цветом",
        "Сложные композиции",
        "Передача настроения",
        "Авторские задания"
      ]
    },
    {
      title: "Индивидуальное обучение",
      text: "Персональная программа под ваши цели и темп.",
      img: programImg3,
      bgColor: "#c0708b",
      items: [
        "Разбор работ",
        "Индивидуальные задачи",
        "Поиск стиля",
        "Подготовка портфолио"
      ]
    }
  ];
return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      {programs.map((program, index) => (
        <ProgramBlock
          key={index}
          title={program.title}
          text={program.text}
          imgsrc={program.img}
          items={program.items}
          bgColor={program.bgColor}
        />
      ))}

      <Block
        title="Преподаватель"
        text="Анна более 10 лет занимается живописью и обучает студентов всех уровней. На её курсах вы научитесь создавать красивые картины с нуля."
        imgsrc={teacherImg}
        bgColor="#f8afc9"
      />
    </div>
  );
}

export default Education;