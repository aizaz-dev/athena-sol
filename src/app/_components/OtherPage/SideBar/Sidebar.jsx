"use client";
import Link from "next/link";
import React from "react";
import "./Sidebar.scss";

const Sidebar = () => {
  return (
    <div className="">
      <div className="w-full h-full">
        <div className="">
          {/* img1 */}
          <div>
            <img
              src="https://firebasestorage.googleapis.com/v0/b/athena-sols.appspot.com/o/blogs%2Fwordpress-sites-into-reactjs-nextjs%2FVsosXML0SQC3E503qg8WhA.webp?alt=media&token=b277aa4b-9407-43ed-b2c1-145313a3e200"
              alt=""
            />
            <div className="sidebar-text">
              <p className="sidebar-description">
                We are a passionate team of developers and designers dedicated
                to helping businesses thrive in the digital age. Through
                cutting-edge technologies and innovative solutions, we empower
                you to achieve success with powerful websites, custom software,
                and intelligent digital products.
              </p>
            </div>
            <div className="sidebar-cta">
              <Link href="/contact">
                <p>Hire  Us</p>
              </Link>
            </div>
          </div>
          {/* related to guide  */}
          {/* <p className="mt-[78px] mb-[10px] border-b border-light text-light font-sans  py-3">RELATED GUIDES</p> */}
          {/* img-1 */}
          {/* <div className="mt-[50px]  py-[5px]">
          <div>
            <img src="/blog/birtin-4.jpg" alt="" />
          </div>
          <div className="pt-2">
            <Link href={"#"} className="text-light font-sans">
              20 Essential Places To Visit In Switzerland + What To Do & Map
            </Link>
          </div>
        </div> */}

          {/* img-2 */}
          {/* <div className="mt-[20px] py-[5px]">
          <div>
            <img src="/blog/city-3.webp" alt="" />
          </div>
          <div  className="pt-2">
            <Link href={"#"} className="text-light font-sans">
              20 Essential Places To Visit In Switzerland + What To Do & Map
            </Link>
          </div>
        </div> */}
          {/* img-3 */}
          {/* <div className="mt-[20px] py-[5px]">
          <div  className="pt-2">
            <img src="/blog/chion-in-temple-kyoto-1024x683.webp" alt="" />
          </div>
          <div>
            <Link href={"#"} className="text-light font-sans">
              20 Essential Places To Visit In Switzerland + What To Do & Map
            </Link>
          </div>
        </div> */}
          {/* img-4 */}
          {/* <div className="mt-[20px] py-[5px]">
          <div>
            <img src="/blog/chion-in-temple-kyoto-1024x683 (1).webp" alt="" />
          </div>
          <div  className="pt-2">
            <Link href={"#"} className="text-light font-sans">
              20 Essential Places To Visit In Switzerland + What To Do & Map
            </Link>
          </div>
        </div> */}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
