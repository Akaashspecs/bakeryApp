import axios from "axios";

const DeleteScreen = ({
  setDeleteReservationScreen,
  bookings,
  setBookings,
}) => {
  const handleDeleteBooking = (id) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      axios
        .delete(
          `https://reservation-backend-dauj.onrender.com/api/bookings/${id}`
        )
        .then((response) => {
          console.log(response.data.message);
          setBookings((prevBookings) =>
            prevBookings.filter((booking) => booking._id !== id)
          );
        })
        .catch((error) => {
          console.error("Error deleting booking:", error);
        });
    }
  };

  return (
    <div className="absolute z-50 h-screen w-screen backdrop-blur-sm flex justify-center items-center">
      <div className="h-fit  text-black bg-white rounded-xl shadow-2xl w-[90%] sm:w-[500px]  p-4">
        <div className="text-[30px] w-full text-center sm:text-start ">
          Delete Reservations
        </div>
        {bookings.length > 0 ? (
          <div className="max-h-[300px] overflow-y-scroll flex flex-col gap-3">
            {bookings.map((item) => (
              <div key={item._id} className=" border rounded-xl">
                <div className="flex flex-col gap-2 my-4">
                  <div className="text-[14px] flex ml-[15%]">
                    <div className="w-[100px]">Booked By: </div> {item.name}
                  </div>
                  <div className="text-[14px] flex ml-[15%]">
                    <div className="w-[100px]">Contact: </div> {item.contact}
                  </div>
                  <div className="text-[14px] flex ml-[15%]">
                    {" "}
                    <div className="w-[100px]">Date: </div> {item.date}
                  </div>
                  <div className="text-[14px] flex ml-[15%]">
                    {" "}
                    <div className="w-[100px] flex"> Time: </div>
                    {item.time}
                  </div>
                  <div className="text-[14px] flex ml-[15%]">
                    <div className="w-[100px]"> No. of guests:</div>{" "}
                    {item.guests}
                  </div>
                </div>
                <div className="w-full flex justify-end">
                  <button
                    onClick={() => handleDeleteBooking(item._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded mb-2 mr-2 "
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="min-h-[300px] mt-3">No Result found</div>
        )}

        <div className="flex w-full justify-center">
          <button
            onClick={() => setDeleteReservationScreen(false)}
            className="mt-[20px] text-[20px] bg-blue-400 px-6 py-1 rounded-md border"
          >
            Close
          </button>
        </div>
      </div>{" "}
    </div>
  );
};

export default DeleteScreen;
