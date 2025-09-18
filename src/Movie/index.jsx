import Listseat from "./listseat";
import { useSelector } from "react-redux";
export default function Movie() {
  return (
    <div className="relative py-30">
      <div className=" inset-0 bg-[url('/image/bg-movie.jpg')] bg-center bg-cover fixed z-0"></div>
      <div className=" inset-0 bg-gradient-to-b from-black to-black/35 fixed z-0"></div>
      {/* content  */}
      <div className="relative z-10 container mx-auto">
        <div className="relative z-10 min-h-screen">
          <h1 className="font-bold text-shadow-yellow-500 text-shadow-glow text-yellow-400  text-center text-6xl pt-10">
            Movie Theater
          </h1>
          <div className=""></div>
          <div className="z-10 relative mt-10 ">
            <Listseat />
          </div>
        </div>
      </div>
    </div>
  );
}
