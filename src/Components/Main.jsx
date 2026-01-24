import React, { useState } from 'react'

const Main = () => {

    const [showAll, setShowAll] = useState(false)

    let usermass = [

        {
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHOyweUERP_PkAHflHnp-jMxGTx_D-DD638A&s",
            leading: "Интернет-магазин под ключ",
            poragraf: "Требуется разработать полноценный интернет-магазин с нуля. Необходимо продумать современный дизайн, удобную структуру каталога, карточки товаров и простой процесс оформления заказа. Важно, чтобы сайт корректно работал на всех устройствах, быстро загружался и был ориентирован на увеличение продаж."
        },
        {
            img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
            leading: "Верстка лендинга по готовому дизайну",
            poragraf: "Есть готовый дизайн лендинга в Figma. Необходимо выполнить качественную адаптивную верстку с использованием современных технологий. Важно сохранить все отступы, шрифты и анимации, а также обеспечить корректное отображение на мобильных устройствах и планшетах."
        },
        {
            img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
            leading: "Продвижение бизнеса в Instagram",
            poragraf: "Ищу специалиста для комплексного продвижения Instagram-аккаунта. Необходимо разработать стратегию продвижения, контент-план, заниматься публикацией постов и сторис, а также анализировать статистику. Цель — увеличить охваты, привлечь живых подписчиков и повысить продажи."
        },
        {
            img: "https://media.nngroup.com/media/people/photos/20211213_Vegas-tanner.jpg",
            leading: "Дизайн сайта-каталога",
            poragraf: "Нужно разработать дизайн сайта-каталога для компании. Сайт должен быть стильным, удобным и понятным для пользователей. Планируется размещение большого количества товаров с фильтрами, категориями и возможностью дальнейшего масштабирования проекта."
        },
        {
            img: "https://plus.unsplash.com/premium_photo-1670071482460-5c08776521fe",
            leading: "Срочно требуется веб-дизайнер",
            poragraf: "Срочно нужен опытный веб-дизайнер для участия в текущем проекте. Необходимо быстро включиться в работу, предложить современные дизайнерские решения и соблюдать дедлайны. Рассматривается как разовое сотрудничество, так и дальнейшая работа на постоянной основе."
        },
        {
            img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
            leading: "Ведение и развитие соцсетей",
            poragraf: "Требуется специалист для полного ведения социальных сетей бренда. В задачи входит создание контента, написание текстов, оформление визуала, работа с комментариями и анализ эффективности публикаций. Ожидается системный подход и ориентация на результат."
        },
        {
            img: "https://media.nngroup.com/media/people/photos/20211213_Vegas-tanner.jpg",
            leading: "Разработка корпоративного сайта",
            poragraf: "Ищем исполнителя для разработки корпоративного сайта компании. Сайт должен отражать ценности бренда, предоставлять информацию об услугах и вызывать доверие у клиентов. Важно продумать структуру, дизайн и удобную форму обратной связи."
        },
        {
            img: "https://plus.unsplash.com/premium_photo-1670071482460-5c08776521fe",
            leading: "Редизайн существующего веб-сайта",
            poragraf: "Имеется действующий сайт, который нуждается в обновлении. Необходимо переработать дизайн, улучшить пользовательский интерфейс и повысить удобство навигации. Основная задача — сделать сайт более современным и увеличить конверсию."
        },
        {
            img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
            leading: "Настройка таргетированной рекламы",
            poragraf: "Нужен специалист по таргетированной рекламе для запуска и оптимизации рекламных кампаний. Важно грамотно настроить аудитории, протестировать креативы и добиться стабильного потока заявок при разумном бюджете."
        },
        {
            img: "https://media.nngroup.com/media/people/photos/20211213_Vegas-tanner.jpg",
            leading: "UI/UX дизайн онлайн-сервиса",
            poragraf: "Требуется разработка UI/UX дизайна для онлайн-сервиса. Необходимо продумать пользовательские сценарии, логику взаимодействия и визуальный стиль. Особое внимание уделяется удобству использования и понятности интерфейса для конечных пользователей."
        },
        {
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHOyweUERP_PkAHflHnp-jMxGTx_D-DD638A&s",
            leading: "Интернет-магазин под ключ",
            poragraf: "Требуется разработать полноценный интернет-магазин с нуля. Необходимо продумать современный дизайн, удобную структуру каталога, карточки товаров и простой процесс оформления заказа. Важно, чтобы сайт корректно работал на всех устройствах, быстро загружался и был ориентирован на увеличение продаж."
        },
        {
            img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
            leading: "Верстка лендинга по готовому дизайну",
            poragraf: "Есть готовый дизайн лендинга в Figma. Необходимо выполнить качественную адаптивную верстку с использованием современных технологий. Важно сохранить все отступы, шрифты и анимации, а также обеспечить корректное отображение на мобильных устройствах и планшетах."
        },
        {
            img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
            leading: "Продвижение бизнеса в Instagram",
            poragraf: "Ищу специалиста для комплексного продвижения Instagram-аккаунта. Необходимо разработать стратегию продвижения, контент-план, заниматься публикацией постов и сторис, а также анализировать статистику. Цель — увеличить охваты, привлечь живых подписчиков и повысить продажи."
        },
        {
            img: "https://media.nngroup.com/media/people/photos/20211213_Vegas-tanner.jpg",
            leading: "Дизайн сайта-каталога",
            poragraf: "Нужно разработать дизайн сайта-каталога для компании. Сайт должен быть стильным, удобным и понятным для пользователей. Планируется размещение большого количества товаров с фильтрами, категориями и возможностью дальнейшего масштабирования проекта."
        },
        {
            img: "https://plus.unsplash.com/premium_photo-1670071482460-5c08776521fe",
            leading: "Срочно требуется веб-дизайнер",
            poragraf: "Срочно нужен опытный веб-дизайнер для участия в текущем проекте. Необходимо быстро включиться в работу, предложить современные дизайнерские решения и соблюдать дедлайны. Рассматривается как разовое сотрудничество, так и дальнейшая работа на постоянной основе."
        },
        {
            img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
            leading: "Ведение и развитие соцсетей",
            poragraf: "Требуется специалист для полного ведения социальных сетей бренда. В задачи входит создание контента, написание текстов, оформление визуала, работа с комментариями и анализ эффективности публикаций. Ожидается системный подход и ориентация на результат."
        },
        {
            img: "https://media.nngroup.com/media/people/photos/20211213_Vegas-tanner.jpg",
            leading: "Разработка корпоративного сайта",
            poragraf: "Ищем исполнителя для разработки корпоративного сайта компании. Сайт должен отражать ценности бренда, предоставлять информацию об услугах и вызывать доверие у клиентов. Важно продумать структуру, дизайн и удобную форму обратной связи."
        },
        {
            img: "https://plus.unsplash.com/premium_photo-1670071482460-5c08776521fe",
            leading: "Редизайн существующего веб-сайта",
            poragraf: "Имеется действующий сайт, который нуждается в обновлении. Необходимо переработать дизайн, улучшить пользовательский интерфейс и повысить удобство навигации. Основная задача — сделать сайт более современным и увеличить конверсию."
        },
        {
            img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
            leading: "Настройка таргетированной рекламы",
            poragraf: "Нужен специалист по таргетированной рекламе для запуска и оптимизации рекламных кампаний. Важно грамотно настроить аудитории, протестировать креативы и добиться стабильного потока заявок при разумном бюджете."
        },
        {
            img: "https://media.nngroup.com/media/people/photos/20211213_Vegas-tanner.jpg",
            leading: "UI/UX дизайн онлайн-сервиса",
            poragraf: "Требуется разработка UI/UX дизайна для онлайн-сервиса. Необходимо продумать пользовательские сценарии, логику взаимодействия и визуальный стиль. Особое внимание уделяется удобству использования и понятности интерфейса для конечных пользователей."
        }

    ]

    const visibleData = showAll ? usermass : usermass.slice(0, 5)

    return (
        <>

            <main>

                <section>
                    <div className="max-w-full w-[85%] mx-auto py-5 flex flex-col gap-8">
                        <p className='text-[20px] font-medium'>
                            Актуальные ворки
                        </p>

                        <div className='flex flex-wrap gap-5 items-center justify-center'>
                            {visibleData.map((e) => (
                                <div className='border-2 border-seri flex flex-col justify-between gap-3 shadow-lg shadow-seri w-[416px] min-h-[270px] p-5 rounded-xl'>
                                    <div className='flex items-center gap-5'>
                                        <img className='w-9 h-9 object-cover rounded-full ' src={e.img} alt="" />

                                        <p className='text-[16px] text-black font-medium'>
                                            {e.leading}
                                        </p>

                                    </div>
                                    <p className='line-clamp-5'>
                                        {
                                            e.poragraf
                                        }
                                    </p>

                                    <button className='w-full border-yashil border-2 text-yashil py-[8px] rounded-full hover:bg-yashil hover:text-white transition'>
                                        Посмотреть
                                    </button>
                                </div>
                            ))}

                            <button onClick={() => setShowAll(!showAll)} className='border-2 border-seri flex flex-col gap-3 shadow-lg bg-seri flex items-center justify-center shadow-seri w-[416px] min-h-[270px] p-5 rounded-xl'>
                                <p className='text-yashil text-xl font-medium'>{showAll ? "Скрыть ворки" : "Смотреть все ворки"}</p>
                            </button>
                        </div>
                    </div>


                </section>



                <section>

                    <div className="max-w-full w-[85%] mx-auto py-5 flex flex-col gap-8">
                        <p className='text-[20px] font-medium'>
                            Топ фрилансеров
                        </p>


                        <div className='flex flex-wrap gap-5 items-center justify-center'>
                            {visibleData.map((e) => (
                                <div className='border-2 border-seri flex flex-col justify-between gap-3 shadow-lg shadow-seri w-[416px] min-h-[270px] p-5 rounded-xl'>
                                    <div className='flex items-center gap-5'>
                                        <img className='w-9 h-9 object-cover rounded-full ' src={e.img} alt="" />

                                        <p className='text-[16px] text-black font-medium'>
                                            {e.leading}
                                        </p>

                                    </div>
                                    <p className='line-clamp-5'>
                                        {
                                            e.poragraf
                                        }
                                    </p>

                                    <button className='w-full border-yashil border-2 text-yashil py-[8px] rounded-full hover:bg-yashil hover:text-white transition'>
                                        Посмотреть
                                    </button>
                                </div>
                            ))}

                            <button onClick={() => setShowAll(!showAll)} className='border-2 border-seri flex flex-col gap-3 shadow-lg bg-seri flex items-center justify-center shadow-seri w-[416px] min-h-[270px] p-5 rounded-xl'>
                                <p className='text-yashil text-xl font-medium'>{showAll ? "Скрыть ворки" : "Смотреть все ворки"}</p>
                            </button>
                        </div>

                    </div>

                </section>

            </main>


        </>
    )
}

export default Main