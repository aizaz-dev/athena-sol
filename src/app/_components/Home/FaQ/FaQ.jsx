import React from "react";
import "../FaQ/FaQ.scss";
import { useState } from "react";
import Heading from "../../Heading/Heading";

const data = [
  {
    id: 1,
    title: "What type of custom AI solutions does your company offer? ",
    des: "Athena Solutions specializes in providing a wide range of custom AI solutions, including AI Development Services, NLP Services, and Machine Learning Services. Our expertise extends to ChatGPT integration services, offering cutting-edge AI development solutions tailored to your business needs",
  },

  {
    id: 2,
    title: "Do you offer post-development support? ",
    des: "Athena Solutions offers comprehensive post-development support for all our services, including AI Development, UI/UX Design, and Custom Software Development. We ensure your solutions run smoothly and efficiently after the initial development phase",
  },

  {
    id: 3,
    title: "What type of custom AI solutions does your company offer? ",
    des: "Athena Solutions specializes in providing a wide range of custom AI solutions, including AI Development Services, NLP Services, and Machine Learning Services. Our expertise extends to ChatGPT integration services, offering cutting-edge AI development solutions tailored to your business needs",
  },

  {
    id: 4,
    title: "Do you offer post-development support? ",
    des: "Athena Solutions offers comprehensive post-development support for all our services, including AI Development, UI/UX Design, and Custom Software Development. We ensure your solutions run smoothly and efficiently after the initial development phase",
  },

  {
    id: 3,
    title: "What type of custom AI solutions does your company offer? ",
    des: "Athena Solutions specializes in providing a wide range of custom AI solutions, including AI Development Services, NLP Services, and Machine Learning Services. Our expertise extends to ChatGPT integration services, offering cutting-edge AI development solutions tailored to your business needs",
  },

  {
    id: 4,
    title: "Do you offer post-development support? ",
    des: "Athena Solutions offers comprehensive post-development support for all our services, including AI Development, UI/UX Design, and Custom Software Development. We ensure your solutions run smoothly and efficiently after the initial development phase",
  },

  {
    id: 3,
    title: "What type of custom AI solutions does your company offer? ",
    des: "Athena Solutions specializes in providing a wide range of custom AI solutions, including AI Development Services, NLP Services, and Machine Learning Services. Our expertise extends to ChatGPT integration services, offering cutting-edge AI development solutions tailored to your business needs",
  },

  {
    id: 4,
    title: "Do you offer post-development support? ",
    des: "Athena Solutions offers comprehensive post-development support for all our services, including AI Development, UI/UX Design, and Custom Software Development. We ensure your solutions run smoothly and efficiently after the initial development phase",
  },
];

function FaQ() {
  const [selected, setSelected] = useState(null);
  const toggle = (i) => {
    if (selected == i) {
      return setSelected(null);
    }
    setSelected(i);
  };
  return (
    <div className="main-wrapper">
      <Heading faq={"Frequently Asked Questions"} />
      <div className="wrapper">
        <div className="data">
          {data.map((item, i) => {
            <>
              <div className="item" onClick={() => toggle(i)}>
                <h2 key={item}>{item.title}</h2>
                <span>{selected == i ? "-" : "+"}</span>
              </div>
              <div className={selected == i ? "show" : "content"}>
                {item.des}
              </div>
            </>;
          })}
        </div>
      </div>
    </div>
  );
}

export default FaQ;
