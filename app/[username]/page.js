import React from 'react'

const Username = async ({ params }) => {
  const { username } = await params;
  return (
    <>

      <div className="cover w-full bg-red-50 relative">
        <img className='object-cover w-full h-[350px]' src="/profile.gif" alt="" />
        <div className="profile-pic absolute  -bottom-20 right-[46%] border-white border-3 rounded-lg">
          <img width={125} height={125} src="/pro-pic.gif
      " alt="" />
        </div>
      </div>
      <div className="info flex  justify-center items-center my-24 flex-col gap-2 mb-32 ">
        <div className="username text-lg font-bold">
          @{username}
        </div>
        <div className="text-slate-500">
          Creating Animated Art for VIT's Social Media
        </div>
        <div className="text-slate-400">
          9.8K Followers . 89 Posts . $799/release
        </div>
        <div className="payment flex gap-3 w-[80%] mt-11">
          <div className="supporters w-1/2 bg-slate-900 rounded-lg text-white p-10">
            {/* show list of all the the supporters as a leaderboard */}
            <h2 className='text-2xl  font-bold my-5 '>Supporters</h2>

            <ul className='mx-5 text-lg'>
              <li className='my-5'>
                <img className='inline-block w-5 h-5 rounded-full mr-3' src="/supporter.gif" alt="" />
                <span>Shubham donated <span className='font-bold'>$30</span> with an message"i support u bro❤️❤️"</span>  </li>
              <li className='my-5'>
                <img className='inline-block w-5 h-5 rounded-full mr-3' src="/supporter.gif" alt="" />
                <span>Shubham donated <span className='font-bold'>$30</span> with an message"i support u bro❤️❤️"</span>  </li>
              <li className='my-5'>
                <img className='inline-block w-5 h-5     rounded-full mr-3' src="/supporter.gif" alt="" />
                <span>Shubham donated <span className='font-bold'>$30</span> with an message"i support u bro❤️❤️"</span>  </li>
              <li className='my-5'>
                <img className='inline-block w-5 h-5 rounded-full mr-3' src="/supporter.gif" alt="" />
                <span>Shubham donated <span className='font-bold'>$30</span> with an message"i support u bro❤️❤️"</span>  </li>
              <li className='my-5'>
                <img className='inline-block w-5 h-5 rounded-full mr-3' src="/supporter.gif" alt="" />
                <span>Shubham donated <span className='font-bold'>$30</span> with an message"i support u bro❤️❤️"</span>  </li>
              <li className='my-5'>
                <img className='inline-block w-5 h-5 rounded-full mr-3' src="/supporter.gif" alt="" />
                <span>Shubham donated <span className='font-bold'>$30</span> with an message"i support u bro❤️❤️"</span>  </li>


            </ul>
          </div>
          <div className="makepayment w-1/2 bg-slate-900 rounded-lg text-white p-10">
            <h2 className='text-2xl  font-bold my-5 '>Make a Payment</h2>
            <div className="flex flex-col gap-5">
              {/* input for name and message */}
              <input type="text" placeholder='Enter Your Name' className='p-3  w-full rounded-lg bg-slate-800' />
              <input type="text" placeholder='Enter a Message' className='p-3  w-full rounded-lg bg-slate-800' />
              <input type="text" placeholder='Enter Amount' className='p-3  w-full rounded-lg bg-slate-800' />
              <button type="button" className="text-white rounded-lg bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Submit Payment</button>
            </div>
            {/* or choose from the preset amounts */}
            <div className="flex flex-wrap justify-center gap-3 mt-5">
              <button className='bg-slate-800 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded m-2'>$10</button>
              <button className='bg-slate-800 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded m-2'>$20</button>
              <button className='bg-slate-800 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded m-2'>$50</button>
              <button className='bg-slate-800 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded m-2'>$100</button>
            </div>
          </div>
        </div>
      </div>


    </>

  )
}

export default Username
