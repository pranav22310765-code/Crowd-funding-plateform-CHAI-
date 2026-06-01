

export default function Home() {
  return (
    <>
      <div className="flex justify-center flex-col gap-4 text-white h-[44vh] items-center">
        <div className="font-bold  flex g-4  justify-center items-center text-5xl">Buy Me A Chai <span><img src="/tea.gif" width={50} height={50} alt="tea" /></span></div>
        <p>
          A crowdfunding platform that allows users to support their favorite content creators by buying them a chai (tea) as a token of appreciation.
        </p>
        <div className="flex justify-center gap-4">
          <button
            type="button"
            className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-xl text-sm px-4 py-2.5 text-center leading-5"
          >
            Start Here
          </button>
          <button
            type="button"
            className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-xl text-sm px-4 py-2.5 text-center leading-5"
          >
            Read More
          </button>
        </div>
      </div>
      <div className="bg-white h-0.5 opacity-25">

      </div>

      <div className="text-white container mx-auto pb-32 pt-14 ">
        <h1 className="text-3xl text-center font-bold mb-14">Your Fans Can Buy U A Chai</h1>
        <div className="flex  gap-5 justify-around ">
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className=" bg-slate-400 rounded-full p-2" width={88} height={88} src="/man.gif" alt="" />
            <p className="font-bold">Fund Urself </p>
            <p className="text-center">Your Fans are Available to help </p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className=" bg-slate-400 rounded-full p-2" width={88} height={88} src="/coin.gif" alt="" />
            <p className="font-bold">Fans Want to Help </p>
            <p className="text-center">Your Fans are Available to help </p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className=" bg-slate-400 rounded-full p-2" width={88} height={88} src="/group.gif" alt="" />
            <p className="font-bold">Fans Want to Help </p>
            <p className="text-center">Your Fans are Available to help </p>
          </div>
        </div>
      </div>
      <div className="bg-white h-0.5 opacity-25">

      </div>
      <div className="text-white container mx-auto pb-32 pt-14 flex flex-col items-center justify-center">
        <h1 className="text-3xl text-center font-bold mb-14">Learn More About Us </h1>
       <iframe width="560" height="315" src="https://www.youtube.com/embed/K052tdPqa5U?si=pckbqFH4ujxkxqdN" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
      </div>
    </>


  );
}
