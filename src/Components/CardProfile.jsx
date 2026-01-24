import React from 'react'
import eliopse from "../assets/Ellipse 70.png"
import group from "../assets/Group 17.png"

const CardProfile = () => {
    return (
        <>
            <div id="card" className='p-[20px] w-[420px] flex flex-col gap-[20px] hover:shadow-2xl duration-300 ease-out '>
                <div id="wrapper" className='flex gap-[24px] '>
                    <img className='w-[80px]  ' src={eliopse} alt="img" />
                    <div id="text_img" className='flex flex-col-reverse justify-between items-center '>
                        <img src={group} alt="img" />
                        <p className='font-[600] text-[18px] text-[#222222] '>Никита Евреев</p>
                    </div>
                </div>
                <p className='font-[400] text-[14px] text-[#000] flex flex-wrap '>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tellus tincidunt eget eu, eget commodo condimentum non, fringilla fermentum. Morbi sed enim facilisis metus pretium leo, mauris. In egestas cursus orci dignissim in lectus nulla. </p>
            </div>
        </>
    )
}

export default CardProfile
