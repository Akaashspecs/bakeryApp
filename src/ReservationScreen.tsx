"use client";
import axios from "axios";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { IoFastFood } from "react-icons/io5";
import DeleteScreen from "./DeleteScreen";
import { reservationSchema } from "./reservationSchema";
import { guests, time } from "./utils";

const ReservationScreen = ({ switchToComponentOne }) => {
  const [confirmationScreen, setConfirmationScreen] = useState(false);
  const [deleteReservationScreen, setDeleteReservationScreen] = useState(false);
  const [currentBooking, setcurrentBooking] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [bookedSlots, setBookedSlots] = useState([]);

  useEffect(() => {
    axios
      .get("https://reservation-backend-dauj.onrender.com/api/bookings")
      .then((response) => {
        setBookings(response.data);
      })
      .catch((error) => {
        console.error("Error fetching bookings:", error);
      });
  }, []);

  const formik = useFormik({
    initialValues: {
      name: "",
      contact: "",
      date: "",
      time: "",
      guests: "",
    },
    validationSchema: reservationSchema,
    onSubmit: (values, { resetForm }) => {
      const updatedValues = { ...values, contact: String(values.contact) };
      axios
        .post(
          "https://reservation-backend-dauj.onrender.com/api/bookings/create",
          updatedValues
        )
        .then((response) => {
          console.log("Booking created successfully:", response.data);
          setConfirmationScreen(true);
          setSuccessMsg(response.data.message);
          if (response.data.booking) {
            setcurrentBooking(response.data.booking);
          }
          resetForm();
        })
        .catch((error) => {
          console.error("Error creating booking:", error);
        });
    },
  });

  const handleDateChange = (date) => {
    formik.setFieldValue("date", date);
    const bookingsForDate = bookings.filter((booking) => booking.date === date);
    const slots = bookingsForDate.map((booking) => booking.time);
    setBookedSlots(slots); // Store the booked slots
  };

  const handleOkButton = () => {
    setSuccessMsg(null);
    setcurrentBooking(null);
    setConfirmationScreen(false);
  };

  return (
    <div className="h-screen w-screen bg-orange-50 flex justify-center items-center">
      <div
        onClick={() => setDeleteReservationScreen(true)}
        className="absolute top-3 z-40 right-5 bg-red-500 px-4 py-2 text-white rounded-lg"
      >
        Delete Reservation
      </div>
      {deleteReservationScreen && (
        <DeleteScreen
          setDeleteReservationScreen={setDeleteReservationScreen}
          bookings={bookings}
          setBookings={setBookings}
        />
      )}
      {confirmationScreen && (
        <div className="absolute z-30 h-screen w-screen backdrop-blur-sm flex justify-center items-center">
          <div className="h-fit  text-black bg-white rounded-xl shadow-2xl p-4">
            <div className="text-[20px]">{successMsg ? successMsg : ""}</div>
            {currentBooking && (
              <div className="flex flex-col gap-2 mt-8">
                <div className="w-full text-center">Summary</div>
                <div className="text-[14px] flex ml-[15%]">
                  <div className="w-[100px]">Booked By: </div>{" "}
                  {currentBooking.name}
                </div>
                <div className="text-[14px] flex ml-[15%]">
                  <div className="w-[100px]">Contact: </div>{" "}
                  {currentBooking.contact}
                </div>
                <div className="text-[14px] flex ml-[15%]">
                  {" "}
                  <div className="w-[100px]">Date: </div> {currentBooking.date}
                </div>
                <div className="text-[14px] flex ml-[15%]">
                  {" "}
                  <div className="w-[100px] flex"> Time: </div>
                  {currentBooking.time}
                </div>
                <div className="text-[14px] flex ml-[15%]">
                  <div className="w-[100px]"> No. of guests:</div>{" "}
                  {currentBooking.guests}
                </div>
              </div>
            )}

            <div className="flex w-full justify-center">
              <button
                onClick={() => handleOkButton()}
                className="mt-[20px] text-[20px] bg-blue-400 px-6 py-1 rounded-md border"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      <form
        onSubmit={formik.handleSubmit}
        className="h-[75%] sm:h-[55%] w-[90%] sm:w-[75%] lg:w-[50%] text-black bg-white overflow-y-scroll rounded-xl shadow-2xl p-4"
      >
        <div className="text-[30px] font-heading w-full text-center">
          Reservation Form
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <label htmlFor="date">Select a Date: </label>
            <input
              type="date"
              id="date"
              value={formik.values.date}
              onChange={(e) => handleDateChange(e.target.value)}
              onBlur={formik.handleBlur}
              className="bg-orange-50 rounded-md border w-[40%] h-[30px] mt-2 px-2"
            />
            {formik.touched.date && formik.errors.date && (
              <div className="text-red-500 text-sm">{formik.errors.date}</div>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row w-full">
            <div className="w-full">
              <div>Contact</div>
              <input
                type="number"
                name="contact"
                value={formik.values.contact}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="bg-orange-50 rounded-md border w-[80%] h-[30px] mt-2 px-2"
              />
              {formik.touched.contact && formik.errors.contact && (
                <div className="text-red-500 text-sm">
                  {formik.errors.contact}
                </div>
              )}
            </div>
            <div className="w-full">
              <div>Name</div>
              <input
                type="text"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="bg-orange-50 rounded-md border w-[80%] h-[30px] mt-2 px-2"
              />
              {formik.touched.name && formik.errors.name && (
                <div className="text-red-500 text-sm">{formik.errors.name}</div>
              )}
            </div>
          </div>

          <div>
            <div>Time Slots</div>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-2">
              {time.map((item) => (
                <div
                  key={item}
                  onClick={() =>
                    !bookedSlots.includes(item) &&
                    formik.setFieldValue("time", item)
                  }
                  className={`flex hover:cursor-pointer border items-center border-black rounded-md w-[140px] px-3 py-2 justify-center gap-2 ${
                    formik.values.time === item
                      ? "bg-blue-400 text-white"
                      : bookedSlots.includes(item)
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <IoFastFood />
                  <div className="grow pl-2">{item}</div>
                </div>
              ))}
            </div>
            {formik.touched.time && formik.errors.time && (
              <div className="text-red-500 text-sm">{formik.errors.time}</div>
            )}
          </div>
          <div>
            <div>Guests</div>
            <div className="flex flex-wrap gap-3 mt-2">
              <select
                id="guests"
                name="guests"
                value={formik.values.guests}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="mt-2 p-2 border rounded-md"
              >
                <option value="" disabled>
                  Select an option
                </option>
                {guests.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              {formik.touched.guests && formik.errors.guests && (
                <div className="text-red-500 text-sm">
                  {formik.errors.guests}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="flex w-full justify-end gap-6">
          <button
            onClick={() => switchToComponentOne()}
            className="mt-[20px] text-[20px] bg-orange-50 px-6 py-1 rounded-md border"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="mt-[20px] text-[20px] bg-orange-50 px-6 py-1 rounded-md border"
          >
            Book table
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReservationScreen;
