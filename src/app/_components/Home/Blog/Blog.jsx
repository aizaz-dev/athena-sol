import React, { useEffect } from "react";
import "../Blog/Blog.scss";
import { IoIosArrowRoundForward } from "react-icons/io";
import { CiCalendar } from "react-icons/ci";
import Heading from "../../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";

function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 200,
    });
  }, []);

  return (
    <div className="main-container-first">
      <div className="main_container">
        <Heading blog={"Blogs & Articles"} />
        <div className="blogs-box">
          <div className="box_1" data-aos="fade-up">
            <div className="box-img">
              <img src="/Machine-Learning.jpg" alt="" />
            </div>
            <div className="box-text">
              <span>
                <CiCalendar className=" me-[5px]" />
                January 19 ,2024
              </span>
              <h2>How to Choose the Best AI Development Company?</h2>
              <p>
                Machine Learning (ML) has become an integral part of our
                technological landscape, powering various applications and
                services we use daily. Many different algorithms in machine…
              </p>
              <a href="#">ReadMore</a>
            </div>
          </div>
          {/* box-2 */}

          <div className="box-2 ">
            <div className="artical-1" data-aos="fade-up">
              <div className="artical-img">
                <img src="/blog-1.jpg" alt="" />
              </div>
              <div className="artical-text">
                <h2>Top 10 Use Cases of Machine Learning </h2>
                <p>
                  The danger of artificial intelligence cyber attacks is rapidly
                  increasing…
                </p>
                <a href="#">
                  ReadMore{" "}
                  <IoIosArrowRoundForward className=" inline text-[#AF3CFF]" />
                </a>
              </div>
            </div>
            {/* box-1 */}
            <div className="artical-1" data-aos="fade-up">
              <div className="artical-img">
                <img src="/blog-2.jpg" alt="" />
              </div>
              <div className="artical-text">
                <h2>Top 10 Use Cases of Machine Learning </h2>
                <p>
                  The danger of artificial intelligence cyber attacks is rapidly
                  increasing…
                </p>
                <a href="#">
                  ReadMore <IoIosArrowRoundForward className=" inline" />
                </a>
              </div>
            </div>
            {/* box2 */}
            <div className="artical-1" data-aos="fade-up">
              <div className="artical-img">
                <img src="/Blog-3.jpg" alt="" />
              </div>
              <div className="artical-text">
                <h2>Top 10 Use Cases of Machine Learning </h2>
                <p>
                  The danger of artificial intelligence cyber attacks is rapidly
                  increasing…
                </p>
                <a href="#">
                  ReadMore <IoIosArrowRoundForward className=" inline" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Blog;
