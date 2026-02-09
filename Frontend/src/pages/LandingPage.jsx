import React from 'react'

const Landing = () => {
  return (
    <div>
                  <div className="flex items-center justify-center flex-col lg:px-28 md:px-20 sm:px-10 box-border">
                <div className="text-5xl pb-10">
                    <strong className="text-7xl text-blue-500">I</strong>NTERN
                </div>
                <div className="pb-20 w-2/3 content-around">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Odit, ipsa similique magnam ex quae sequi unde corporis
                    deserunt sit maxime facere voluptas nostrum in dignissimos
                    aliquam modi ipsum! Laboriosam accusamus fugiat voluptates
                    eligendi dolor nulla exercitationem, numquam eius blanditiis
                    enim?
                </div>
                <div className="flex gap-10 items-center justify-center">
                    <a href="/login"><button
                        class="align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 bg-blue-500 text-white shadow-md shadow-gray-900/10 hover:shadow-lg hover:scale-[1.1] active:opacity-[0.85] rounded-full"
                        type="button"
                    >
                        LOGIN
                    </button></a>
                    
                    <a href="/register"><button
                        class="align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 bg-blue-500 text-white shadow-md shadow-gray-900/10 hover:shadow-lg hover:scale-[1.1] active:opacity-[0.85] rounded-full"
                        type="button"
                    >
                        REGISTER
                    </button></a>
                    
                </div>
            </div>
    </div>
  )
}

export default Landing
