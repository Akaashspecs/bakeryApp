import * as Yup from "yup";

export const reservationSchema = Yup.object().shape({
  name: Yup.string()
    .required("Name is required")
    .min(3, "Name must be at least 3 characters"),
  contact: Yup.number().required("Contact number is required"),
  date: Yup.date()
    .required("Date is required")
    .min(new Date(), "Date cannot be in the past"),
  time: Yup.string().required("Time slot is required"),
  guests: Yup.number()
    .required("Number of guests is required")
    .min(1, "At least 1 guest is required")
    .max(20, "Maximum 20 guests allowed"),
});
