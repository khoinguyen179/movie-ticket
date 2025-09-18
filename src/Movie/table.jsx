import { useSelector, useDispatch } from "react-redux";
import { bookSeas, removeSea } from "../store/TheaterMovie";

export default function Table() {
  const dispatch = useDispatch();
  const listSelectSea = useSelector((state) => state.TheaterMovie.detailSea);
  const total = useSelector((state) => state.TheaterMovie.total);
  const renderSeas = () => {
    return listSelectSea.map((sea) => {
      return (
        <tr
          key={sea.soGhe}
          className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
        >
          <th
            scope="row"
            className="px-6 py-4  whitespace-nowrap text-amber-600  font-xs "
          >
            {sea.soGhe}
          </th>
          <td className="px-6 py-4 text-amber-600 ">{sea.gia}</td>
          <td className="px-6 py-4">
            <button
              onClick={() => dispatch(removeSea(sea))}
              className="hover:text-red-500 text-red-800 text-xl font-bold"
            >
              X
            </button>
          </td>
        </tr>
      );
    });
  };

  return (
    <div className="grid grid-cols-1 gap-5">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10  border-4 bg-amber-900 border-amber-900 rounded-xl select-none"></div>
        <span className="text-white font-bold">Ghế đã đặt</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10  border-4 bg-green-500 border-green-500 rounded-xl select-none"></div>
        <span className="text-white font-bold">Ghế đang chọn</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10  border-4 bg-white border-amber-900  rounded-xl select-none"></div>
        <span className="text-white font-bold">Ghế chưa đặt</span>
      </div>
      <div>
        <div className="relative overflow-x-auto">
          <table className="w-full   rtl:text-right  dark:text-gray-400 text-center text-white select-none ">
            <thead className="text-xl  bg-gray-50 dark:bg-gray-700 dark:text-yellow-400">
              <tr>
                <th scope="col" className="px-6 py-3">
                  Số ghế
                </th>
                <th scope="col" className="px-6 py-3">
                  Giá
                </th>
                <th scope="col" className="px-6 py-3">
                  Hủy
                </th>
              </tr>
            </thead>
            <tbody className="text-xl">
              {/* renderSea  */}
              {renderSeas()}
            </tbody>
            <tfoot className="text-xl">
              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <th
                  scope="row"
                  className="px-6 py-4 font-medium dark:text-yellow-400 whitespace-nowrap "
                >
                  Tổng tiền: {total}
                </th>
                <td className="px-6 py-4"></td>
                <td className="px-6 py-4"></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
      <div className="select-none">
        <button
          onClick={() => dispatch(bookSeas(listSelectSea))}
          type="button"
          className="text-white bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-pink-300 dark:focus:ring-pink-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
        >
          Đặt ghế
        </button>
      </div>
    </div>
  );
}
