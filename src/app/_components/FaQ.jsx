import React, { useEffect } from 'react'
import './FaQ.scss'
import { useState } from 'react'
import AOS from "aos";
import "aos/dist/aos.css";

const data = [
  {
    id: 1,
    title: "What type of custom AI solutions does your company offer? ",
    des: "Athena Solutions specializes in providing a wide range of custom AI solutions, including AI Development Services, NLP Services, and Machine Learning Services. Our expertise extends to ChatGPT integration services, offering cutting-edge AI development solutions tailored to your business needs"
  },

  {
    id: 2,
    title: "Do you offer post-development support? ",
    des: "Athena Solutions offers comprehensive post-development support for all our services, including AI Development, UI/UX Design, and Custom Software Development. We ensure your solutions run smoothly and efficiently after the initial development phase"
  },

  {
    id: 3,
    title: "What type of custom AI solutions does your company offer? ",
    des: "Athena Solutions specializes in providing a wide range of custom AI solutions, including AI Development Services, NLP Services, and Machine Learning Services. Our expertise extends to ChatGPT integration services, offering cutting-edge AI development solutions tailored to your business needs"
  },

  {
    id: 4,
    title: "Do you offer post-development support? ",
    des: "Athena Solutions offers comprehensive post-development support for all our services, including AI Development, UI/UX Design, and Custom Software Development. We ensure your solutions run smoothly and efficiently after the initial development phase"
  },
  
  {
    id: 5,
    title: "What type of custom AI solutions does your company offer? ",
    des: "Athena Solutions specializes in providing a wide range of custom AI solutions, including AI Development Services, NLP Services, and Machine Learning Services. Our expertise extends to ChatGPT integration services, offering cutting-edge AI development solutions tailored to your business needs"
  },

  {
    id: 6,
    title: "Do you offer post-development support? ",
    des: "Athena Solutions offers comprehensive post-development support for all our services, including AI Development, UI/UX Design, and Custom Software Development. We ensure your solutions run smoothly and efficiently after the initial development phase"
  },
  
  {
    id: 7,
    title: "What type of custom AI solutions does your company offer? ",
    des: "Athena Solutions specializes in providing a wide range of custom AI solutions, including AI Development Services, NLP Services, and Machine Learning Services. Our expertise extends to ChatGPT integration services, offering cutting-edge AI development solutions tailored to your business needs"
  },

  {
    id: 8,
    title: "Do you offer post-development support? ",
    des: "Athena Solutions offers comprehensive post-development support for all our services, including AI Development, UI/UX Design, and Custom Software Development. We ensure your solutions run smoothly and efficiently after the initial development phase"
  }
]

function FaQ() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 100,
      easing: "ease-out-cubic",
      once: true,
      mirror: false,
      anchorPlacement: "top-bottom",
    });
  }, []);

  const toggle = (i) => {
    if (selected == i) {
      return setSelected(null)
    }
    setSelected(i)
  }

  return (
    <div className='wrapper'>
      <div className="data" data-aos="fade-up" data-aos-delay="100">
        {data.map((item, i) => {
          return (
            <div key={item.id}>
              <div 
                className="item" 
                onClick={() => toggle(i)}
                data-aos="fade-up"
                data-aos-delay={200 + (i * 50)}
                data-aos-duration="600"
              >
                <h2>{item.title}</h2>
                <span>{selected == i ? '-' : '+'}</span>
              </div>
              <div className={selected == i ? 'show' : 'content'}>
                {item.des}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default FaQ










