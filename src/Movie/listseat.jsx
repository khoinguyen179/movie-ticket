import { setDetailSea } from "../store/TheaterMovie";
import { useSelector, useDispatch } from "react-redux";
import Table from "./table";
export default function Listseat() {
  const dispatch = useDispatch();
  const listSeat = useSelector((state) => state.TheaterMovie.listSeat);
  const detailsea = useSelector((state) => state.TheaterMovie.detailSea);

  const renderRowNumber = () => {
    const NumberCol = listSeat[0];
    const { hang, danhSachGhe } = NumberCol;
    return (
      <div className="grid grid-cols-12 gap-5  ">
        {danhSachGhe.map((number) => {
          return (
            <div
              key={number.soGhe}
              className="font-bold text-xl text-amber-500  text-center  w-10 h-10"
            >
              <div>{number.soGhe}</div>
            </div>
          );
        })}
      </div>
    );
  };
  const renderRow = () => {
    return (
      <div className="grid grid-rows-12 gap-5 ">
        {listSeat.map((sea) => {
          return (
            <div
              key={sea.hang}
              className="font-bold text-xl text-amber-500  h-10  "
            >
              {sea.hang}
            </div>
          );
        })}
      </div>
    );
  };
  const renderSeas = () => {
    return (
      <div className="grid grid-cols-12 gap-5  select-none mt-4">
        {listSeat.slice(1).map((list) => {
          const { hang, danhSachGhe } = list;
          return danhSachGhe.map((sea) => {
            // detailSea là Số ghê đang ở trong mảng đại diện cho đang chọn
            const isSelected = detailsea.some((SEA) => SEA.soGhe === sea.soGhe);
            // sea.daDat đại diện cho được chọn
            const isBook = sea.daDat;
            const setColor = isBook
              ? "bg-amber-900 border-amber-900"
              : isSelected
              ? "bg-green-500 border-green-500"
              : "bg-white border-amber-900";

            const disable = isBook ? "disabled" : "";

            return (
              <button
                onClick={() => dispatch(setDetailSea(sea))}
                key={sea.soGhe}
                disabled={disable}
                className={`w-10 h-10 hover:bg-green-500  border-4 ${setColor} rounded-xl font-bold leading-7 flex items-center justify-center `}
              >
                {sea.soGhe}
              </button>
            );
          });
        })}
      </div>
    );
  };
  return (
    <div className="grid grid-cols-6 gap-20">
      <div className=" col-span-4">
        <div className="pb-15  ">
          <h1 className="text-white font-bold text-2xl text-center pb-3 text-shadow-amber-100">
            Màn hình
          </h1>
          <div className=" w-full h-10 bg-amber-200 [clip-path:polygon(10%_0,90%_0,100%_100%,0_100%)] "></div>
        </div>

        <div className="grid grid-cols-12">
          <div className="col-span-1">
            <div className="">{renderRow()}</div>
          </div>
          <div className="col-span-11">
            <div> {renderRowNumber()}</div>
            <div className="">{renderSeas()}</div>
          </div>
        </div>
      </div>
      <div className="col-span-2 mt-5">
        <div className="">
          <h1 className="text-white font-bold text-2xl text-center pb-3 text-shadow-amber-100">
            Danh sách ghế đã chọn
          </h1>
          {/* lựa chọn  */}
          <div className=" ">
            <Table />
          </div>
        </div>
      </div>
    </div>
  );
}
