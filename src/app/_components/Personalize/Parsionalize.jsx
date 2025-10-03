import React from 'react';
import Tab_Img from '/public/tab-1.webp';
import '../Personalize/personalize.scss';

function Parsionalize() {
    return (
        <div className='main'>
            <h3>Personalized Digital AI Solutions</h3>
            <div className="btn">
                <button>Faical Recogization</button>
                <button>Legical Contract Analyzer</button>
                <button>Blog Post Genreate</button>
            </div>
            <div className="textWithPic">
                <div className="text">
                    <h5>Facial Recognition</h5>
                    <p>At Athena Solutions, our advanced AI-based solutions make us a leader
                        in AI development for facial recognition features. Our specialists
                        develop software with cutting-edge designs and advanced neural networks.
                        This enables the detection of faces, identity verification, and rapid
                        access for authenticated users. The state-of-the-art algorithms allow
                        advanced tracking capabilities. It authenticates user faces promptly
                        in any given video stream or image. We provide organizations and
                        applications with the highest level of security available. Our advanced
                        yet user-friendly technology ensures enhanced protection and ease of use.</p>
                    <button>Book a Demo</button>
                </div>
                <div className="img">
                    <img src={Tab_Img} alt="" />
                </div>
            </div>
        </div>
    )
}

export default Parsionalize