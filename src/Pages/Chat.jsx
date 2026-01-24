import React from "react";

const Chat = () => (

    <div>
        <main className="flex items-center justify-center p-5 m-5 gap-5">
            <section>
                <div>
                    <label className="input">
                        <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                                fill="none"
                                stroke="currentColor"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.3-4.3"></path>
                            </g>
                        </svg>
                        <input type="search" required placeholder="Search" />
                    </label>
                </div>
                <div className="mt-5 rounded-box shadow-md">
                    <ul className="list bg-base-100 rounded-box shadow-md gap-5">
                        <li className="list-row w-[400px] h-[120px]">
                            <div><img className="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/1@94.webp" /></div>
                            <div>
                                <div>Dio Lupa</div>
                                <div className="text-xs uppercase font-semibold opacity-60">Remaining Reason</div>
                            </div>
                        </li>
                        <li className="list-row w-[400px] h-[120px]">
                            <div><img className="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/1@94.webp" /></div>
                            <div>
                                <div>Dio Lupa</div>
                                <div className="text-xs uppercase font-semibold opacity-60">Remaining Reason</div>
                            </div>
                        </li><li className="list-row w-[400px] h-[120px]">
                            <div><img className="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/1@94.webp" /></div>
                            <div>
                                <div>Dio Lupa</div>
                                <div className="text-xs uppercase font-semibold opacity-60">Remaining Reason</div>
                            </div>
                        </li><li className="list-row w-[400px] h-[120px]">
                            <div><img className="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/1@94.webp" /></div>
                            <div>
                                <div>Dio Lupa</div>
                                <div className="text-xs uppercase font-semibold opacity-60">Remaining Reason</div>
                            </div>
                        </li><li className="list-row w-[400px] h-[120px]">
                            <div><img className="size-10 rounded-bo" src="https://img.daisyui.com/images/profile/demo/1@94.webp" /></div>
                            <div>
                                <div>Dio Lupa</div>
                                <div className="text-xs uppercase font-semibold opacity-60">Remaining Reason</div>
                            </div>
                        </li><li className="list-row w-[400px] h-[120px]">
                            <div><img className="size-10 rounded-box " src="https://img.daisyui.com/images/profile/demo/1@94.webp" /></div>
                            <div>
                                <div>Dio Lupa</div>
                                <div className="text-xs uppercase font-semibold opacity-60">Remaining Reason</div>
                            </div>
                        </li>
                    </ul>
                </div>
            </section>
            <section className="w-[870px] h-[870px]  rounded-box shadow-md">
                <header className="flex ml-5    ">
                    <div className="flex items-center justify-center gap-5">
                        <img className="rounded-[50px] w-15 h-15"
                            alt="Tailwind CSS chat bubble component"
                            src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp" />
                        <div>
                            <span>Никита Евреев</span>
                            <p className="text-lime-500">Онлайн</p>
                        </div>
                    </div>
                </header>
                <div className="m-5 justify-between mt-[100px]">
                    <div className="chat chat-start  items-center justify-between">
                        <div className="chat-image avatar">
                            <div className="w-10 rounded-full">
                                <img
                                    alt="Tailwind CSS chat bubble component"
                                    src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp" />
                            </div>
                        </div>
                        <div className="chat-header">
                            Никита Евреев
                            <time className="text-xs opacity-50">12:45</time>
                        </div>
                        <div className="chat-bubble">Ты был избранным!</div>
                        <div className="chat-footer opacity-50">Доставлено в 12:45</div>
                    </div>
                    <div className="chat chat-end">
                        <div className="chat-image avatar">
                            <div className="w-10 rounded-full">
                                <img
                                    alt="Tailwind CSS chat bubble component"
                                    src="https://img.daisyui.com/images/profile/demo/anakeen@192.webp" />
                            </div>
                        </div>
                        <div className="chat-header">
                            Анакин
                            <time className="text-xs opacity-50">12:46</time>
                        </div>
                        <div className="chat-bubble">Я ненавижу тебя!</div>
                        <div className="chat-footer opacity-50">Просмотрено в 12:46</div>
                    </div>
                </div>
                <section className="flex items-center justify-center absolute bottom-[-290px] gap-10 m-5">
                    <div>
                        <button className="btn bg-[#B0AAD0]">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="#ffffff" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="size-[1.2em]"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>
                        </button>
                    </div>
                    <div>
                        <input className="w-[500px] h-11 bg-[#F2F0FE] rounded-2xl border-none placeholder:text-[#B0AAD0] placeholder:ml-5" type="text" placeholder="Введите ваше сообщение" />
                    </div>
                    <div><button className="btn btn-wide w-[160px] h-11 rounded-2xl bg-[#1DBF73] text-white">Отправить</button></div>
                </section>
            </section>

        </main>
        <footer className="footer sm:footer-horizontal bg-base-300 text-base-content p-10">
            <nav>
                <h6 className="footer-title">Services</h6>
                <a className="link link-hover">Branding</a>
                <a className="link link-hover">Design</a>
                <a className="link link-hover">Marketing</a>
                <a className="link link-hover">Advertisement</a>
            </nav>
            <nav>
                <h6 className="footer-title">Company</h6>
                <a className="link link-hover">About us</a>
                <a className="link link-hover">Contact</a>
                <a className="link link-hover">Jobs</a>
                <a className="link link-hover">Press kit</a>
            </nav>
            <nav>
                <h6 className="footer-title">Social</h6>
                <div className="grid grid-flow-col gap-4">
                    <a>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            className="fill-current">
                            <path
                                d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
                        </svg>
                    </a>
                    <a>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            className="fill-current">
                            <path
                                d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
                        </svg>
                    </a>
                    <a>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            className="fill-current">
                            <path
                                d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
                        </svg>
                    </a>
                </div>
            </nav>
        </footer>
    </div>


);

export default Chat;
