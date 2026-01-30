import React from 'react'
import { assets } from '../assets/assets'
import Title from '../components/Title'

const About = () => {
    return (
        <div>

            <div className='text-2xl text-center pt-8 broder-t' >
                <Title text1={'ABOUT'} text2={'US'} />
            </div>
            <div className='flex flex-col my-10 gap-16 md:flex-row'>



                <img
                    className="w-full md:w-[450px] md:ml-3"
                    src={assets.about_img}
                    alt=""
                />

                <div className="flex flex-col gap-6  md:w-2/4 justify-center">
                    <p > Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officia quisquam suscipit expedita sequi nostrum unde odio eum eaque, aperiam dicta architecto. Ullam omnis assumenda itaque reprehenderit odit veritatis amet minima, ex, vel neque quisquam beatae est voluptates obcaecati corrupti aperiam?
                    </p>

                    <p > Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officia quisquam suscipit expedita sequi nostrum unde odio eum eaque, aperiam dicta architecto. Ullam omnis assumenda itaque reprehenderit odit veritatis amet minima, ex, vel neque quisquam beatae est voluptates obcaecati corrupti aperiam?
                    </p>
                </div>

            </div>
        </div>
    )
}

export default About