"use client"
import React, { useEffect } from "react";
import "../../Resources/Post/Post.scss";
import { CiCalendar } from "react-icons/ci";
import AOS from "aos";
import "aos/dist/aos.css";

function Post() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Specify the duration of animation
      offset: 200, // Specify the offset (in px) from the original position when animation triggers
      // You can add more options as needed
    });
  }, []);

  const postData = [
    {
      id: 1,
      img: "/Big-data-and-machine-learning-in-Healthcare (1).jpg",
      date: "January 22 ,2024 ",
      text: "Top 10 Use Cases of Machine Learning ",
      btn: "Read more",
    },
    {
      id: 2,
      img: "/AI-Development-Company.jpg",
      date: "January 22 ,2024 ",
      text: "Top 10 Use Cases of Machine Learning ",
      btn: "Read more",
    },
    {
        id: 3,
        img: "/Big-data-and-machine-learning-in-Healthcare (1).jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id: 4,
        img: "/AI-Development-Company.jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id: 5,
        img: "/Big-data-and-machine-learning-in-Healthcare (1).jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id: 6,
        img: "/AI-Development-Company.jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id:7,
        img: "/Big-data-and-machine-learning-in-Healthcare (1).jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id: 8,
        img: "/AI-Development-Company.jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id: 9,
        img: "/Big-data-and-machine-learning-in-Healthcare (1).jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id: 10,
        img: "/AI-Development-Company.jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id: 11,
        img: "/Big-data-and-machine-learning-in-Healthcare (1).jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id: 12,
        img: "/AI-Development-Company.jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id: 13,
        img: "/Big-data-and-machine-learning-in-Healthcare (1).jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id: 14,
        img: "/AI-Development-Company.jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id: 15,
        img: "/Big-data-and-machine-learning-in-Healthcare (1).jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id: 16,
        img: "/AI-Development-Company.jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id: 17,
        img: "/Big-data-and-machine-learning-in-Healthcare (1).jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id: 18,
        img: "/AI-Development-Company.jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id: 19,
        img: "/Big-data-and-machine-learning-in-Healthcare (1).jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
      {
        id: 20,
        img: "/AI-Development-Company.jpg",
        date: "January 22 ,2024 ",
        text: "Top 10 Use Cases of Machine Learning ",
        btn: "Read more",
      },
    // Add other post data here...
  ];

  return (
    <div className="resource_container_main_div">
    <div className="Resources_container">
      <div className="Resources_cards">
        {postData.map((postData) => {
          return (
            <div
              key={postData.id}
              className="box_1"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              <div className="box-img">
                <img src={postData.img} alt="" />
              </div>
              <div className="box-text">
                <span>
                  <CiCalendar className=" me-[5px]" />
                  {postData.date}
                </span>
                <h2>{postData.text}</h2>
                <a href="#">{postData.btn}</a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
    </div>
  );
}

export default Post;
