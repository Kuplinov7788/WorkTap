import React from 'react'

const ProfileCard = (props) => {
    return (
        <div id='card' className='flex flex-col rounded-[20px]'>
            <img className='w-[308px] ' src={props.img} alt="img" />
            <div id="card_text" className='flex flex-col gap-[20px] p-[20px] '>
                <p className='font-[600] text-[18px] text-[#222222] '>Дизайн сайта</p>
                <p className='font-[600] text-[18px] text-[#1DBF73] '>50 000 тенге</p>
            </div>
        </div>
    )
}

export default ProfileCard
