import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="text-white flex justify-center flex-col items-center p-20 w-full gap-4">
        <div className="font-bold text-5xl text-center mb-3 ml-10 flex items-center justify-center">
          Enclave{" "}
          <span>
            <img src="cash.gif" width={70} alt="" />
          </span>
        </div>
        <div className="text-center">
          <p>
            A crowdfunding platform for creators. Get funded by your fans and
            followers.
          </p>
        </div>
        <div>
          <button className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
            <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
              Start Here
            </span>
          </button>
          <button className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
            <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
              Read More
            </span>
          </button>
        </div>
      </div>
      <div className="bg-white h-0.5 opacity-5 mx-3"></div>

      <div className="text-white container max-w-full">
        <h1 className="text-3xl font-bold text-center my-14">
          Your fans can fund your Project
        </h1>
        <div className="flex gap-5 justify-around">
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <img
              src="vlogger.gif"
              className="bg-slate-500 rounded-full p-3"
              width={80}
              alt=""
            />
            <p className="font-bold">Creative Membership</p>
            <p>Your ongoing work, their loyal support.</p>
          </div>
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <img
              src="dollar.gif"
              className="bg-slate-500 rounded-full p-3"
              width={80}
              alt=""
            />
            <p className="font-bold">Project Goals</p>
            <p>Fund a specific dream, together</p>
          </div>
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <img
              src="friendship.gif"
              className="bg-slate-500 rounded-full p-3"
              width={80}
              alt=""
            />
            <p className="font-bold">The Tip Jar</p>
            <p>A simple 'thank you' from a fan.</p>
          </div>
        </div>
      </div>
      <div className="text-white container max-w-full py-10 pt-5 flex flex-col justify-center items-center">
        <h2 className="text-3xl font-bold text-center my-14">
          Learn More about us
        </h2>
        <iframe
          width="560"
          height="315"
          src="https://www.youtube.com/embed/os83isUknJA?si=grHjPBmIXiKQMipn"
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      </div>
    </>
  );
}
