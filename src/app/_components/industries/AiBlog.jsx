import React from 'react'
import img_1 from '/Big-data-and-machine-learning-in-Healthcare.jpg';
import { IoIosArrowRoundForward } from "react-icons/io";
import { CiCalendar } from "react-icons/ci";
import img_2 from '/blog-sec.jpg';
import img_3 from '/blog-section-1.jpg';
import img_4 from '/Healthcare-App.jpg';
import Heading from '../../Components/Heading/Heading';


function AiBlog() {
    return (
        <div>
            <div className="aiBlog_container">
                <div className="blogs-box">
                    <div className="box_1">
                        <Heading  title="Blogs & Articles"/>
                        <div className="box-img">
                            <img src={img_1} alt="" />
                        </div>
                        <div className="box-text">
                            <span><CiCalendar className=' me-[5px]'/>January 26 ,2024</span>
                            <h6>Top 10 Use Cases of Machine Learning</h6>
                            <p>When most people think about what machine learning is, it doesn’t seem very clear. It seems like something from the future, with robots taking over.…</p>
                            <a href="#">Read more</a>
                        </div>
                    </div>
                    {/* box-2 */}

                    <div className="box-2 ">
                        <div className="artical-1">
                            <div className="artical-img">
                                <img src={img_2} alt="" />
                            </div>
                            <div className="artical-text">
                                <h6>Artificial Intelligence Cyber Attacks: Causes and Ways…	</h6>
                                <p>The danger of artificial intelligence cyber attacks is rapidly increasing…</p>
                                <a href="#">Read more <IoIosArrowRoundForward  className=' inline'/></a>
                            </div>
                        </div>
                        {/* box-1 */}
                        <div className="artical-1">
                            <div className="artical-img">
                                <img src={img_3} alt="" />
                            </div>
                            <div className="artical-text">
                                <h6>4 Key Features of Modern Healthcare Services</h6>
                                <p>In the modern digital age, the need for Custom Healthcare Solutions has improved the healthcare sector. Due…</p>
                                <a href="#">Read more <IoIosArrowRoundForward  className=' inline'/></a>
                            </div>
                        </div>
                        {/* box2 */}
                        <div className="artical-1">
                            <div className="artical-img">
                                <img src={img_4} alt="" />
                            </div>
                            <div className="artical-text">
                                <h6>Custom Healthcare Solution Features and Technologies</h6>
                                <p>The size of the healthcare IT market was estimated to be over USD 261 billion…</p>
                                <a href="#">Read more <IoIosArrowRoundForward  className=' inline'/></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AiBlog ;