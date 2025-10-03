import React, { useEffect } from "react";
import "../AiBlog/AiBlog.scss";
import { IoIosArrowRoundForward } from "react-icons/io";
import { CiCalendar } from "react-icons/ci";
import Heading from "../../Heading/Heading";
import AOS from "aos";
import "aos/dist/aos.css";

function AiBlog() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Specify the duration of animation
      offset: 200, // Specify the offset (in px) from the original position when animation triggers
      // You can add more options as needed
    });
  }, []);

  return (
    <div>
      <div className="aiBlog_container" data-aos="fade-up">
        <div className="blogs-box">
          <div className="box_1">
            <Heading title="Blogs & Articles" />
            <div className="box-img">
              <img src="/blog-sec.jpg" alt="" />
            </div>
            <div className="box-text">
              <span>
                <CiCalendar className=" me-[5px]" />
                January 26 ,2024
              </span>
              <h6>Top 10 Use Cases of Machine Learning</h6>
              <p>
                When most people think about what machine learning is, it
                doesn’t seem very clear. It seems like something from the
                future, with robots taking over.…
              </p>
              <a href="#">Read more</a>
            </div>
          </div>
          {/* box-2 */}

          <div className="box-2 ">
            <div className="artical-1">
              <div className="artical-img">
                <img src="/blog-secton-2.jpg" alt="" />
              </div>
              <div className="artical-text">
                <h6>
                  Artificial Intelligence Cyber Attacks: Causes and Ways…{" "}
                </h6>
                <p>
                  The danger of artificial intelligence cyber attacks is rapidly
                  increasing…
                </p>
                <a href="#">
                  Read more <IoIosArrowRoundForward className=" inline" />
                </a>
              </div>
            </div>
            {/* box-1 */}
            <div className="artical-1" data-aos="fade-right">
              <div className="artical-img">
                <img src="/blog-section-3.jpg" alt="" />
              </div>
              <div className="artical-text">
                <h6>4 Key Features of Modern Healthcare Services</h6>
                <p>
                  In the modern digital age, the need for Custom Healthcare
                  Solutions has improved the healthcare sector. Due…
                </p>
                <a href="#">
                  Read more <IoIosArrowRoundForward className=" inline" />
                </a>
              </div>
            </div>
            {/* box2 */}
            <div className="artical-1" data-aos="fade-right">
              <div className="artical-img">
                <img src="/blog-section-4.jpg" alt="" />
              </div>
              <div className="artical-text">
                <h6>Custom Healthcare Solution Features and Technologies</h6>
                <p>
                  The size of the healthcare IT market was estimated to be over
                  USD 261 billion…
                </p>
                <a href="#">
                  Read more <IoIosArrowRoundForward className=" inline" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AiBlog;
