import React from 'react'
import img from "../assets/Ellipse 66.png"
import ProfileCard from '../Components/ProfileCard'
import image from "../assets/Rectangle 20.png"
import ProfileLoading from "../Components/ProfileLoading"
import CardProfile from '../Components/CardProfile'


const Profile = () => {
    return (
        <>
        
            <div id="container" className='max-w-full w-[80%] mx-auto '>
                <div id="profile_wrapper" className='flex justify-between py-[30px] items-center '>
                    <div id="profile_texts" className='w-[550px] flex flex-col items-start gap-[15px] '>
                        <p className='font-[600] text-[24px] text-[#FBA457] '>Дизайнер </p>
                        <p className='font-[600] text-[36px] text-[#000] '><span className='text-[#1DBF73]'>Ернар</span> Ибрагимов</p>
                        <p className='font-[400] text-[#000] text-[14px] '>Работаю дизайнером с 1999 года. <br />
                            Был опыт в газетах, журналах, типографиях, рекламных агентствах, издательских <br /> домах... Порядка 8 лет, занимаюсь логотипами и фирменными стилями.</p>
                        <div className='flex gap-[20px] flex-wrap '>
                            <p className='badge'>Figma</p>
                            <p className='badge'>Adobe photoshop</p>
                            <p className='badge'>Adobe illustrator</p>
                            <p className='badge'>Corel draw</p>
                            
                            <p className='badge'>Adobe After Effects</p>
                            <p className='badge'>HTML/CSS</p>
                        </div>
                        <div tabIndex={0} className="collapse collapse-arrow bg-base-100 border-base-300 border">
                            <div className="collapse-title font-semibold">How do I create an account?</div>
                            <div className="collapse-content text-sm">
                                Click the "Sign Up" button in the top right corner and follow the registration process.
                            </div>
                        </div>
                    </div>
                    <div id="profile_imgs">
                        <img className='w-[421px]  ' src={img} alt="img" />
                    </div>
                </div>

                
            </div>

            <section>
                <div id="container" className='max-w-full w-[80%] mx-auto flex flex-col '>
                    <p className='font-[600] text-[24px] text-[#000] py-[20px] '>Мой ворки</p>
                    <div id="profileCard_wrapper" className='flex flex-wrap justify-between py-[20px]'>
                        <ProfileCard img={image}/>
                    </div>
                    <ProfileLoading/>
                </div>
            </section>

            <section>
                <div id="container" className='max-w-full w-[80%] mx-auto flex flex-col '>
                    <p className='font-[600] text-[24px] text-[#000] py-[20px] '>Отзывы</p>
                    <div className="flex gap-[40px]">
                        <p className='font-[600] text-[16px] text-[#1DBF73] '>Положительные (65)</p>
                        <p className='font-[400] text-[16px] text-[#000] '>Отрицательные(10)</p>
                    </div>
                    <div id="profileCard_wrapper" className='flex flex-wrap justify-between py-[20px]'>
                        <CardProfile/>
                    </div>
                    <ProfileLoading/>
                </div>
            </section>
        </>
    )
}

export default Profile