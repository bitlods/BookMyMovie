import * as Yup from 'yup';

export const customerLoginValidation = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email")
    .required("Email is required"),
  password: Yup.string()
    .required("Password is required")
});


export const  UserSignupSchema = Yup.object().shape({
  username: Yup.string()
    .required("Name is required"),
  
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  
  phoneNo: Yup.string()
    .required("Phone number is required")
    .matches(/^[6-9]\d{9}$/, "Phone number must be 10 digits and start with 6-9"),

  location: Yup.string()
    .required("Address is required"),
   gender: Yup.string()
 .required("Gender is required"),

  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
    
    cpassword: Yup.string()
    .required("Confirm password is required")
    .oneOf([Yup.ref("password"), null], "Passwords must match"),
});

export const MovieValidationSchema = Yup.object({
  title: Yup.string().required("Movie title is required"),
  duration: Yup.number()
    .typeError("Duration must be a number")
    .positive("Must be positive")
    .required("Duration is required"),
  showTime: Yup.string().required("Showtime is required"),
  language: Yup.string().required("Language is required"),
  genre: Yup.string().required("Genre is required"),   // matches Genre in DTO
  description: Yup.string().required("Description is required"),
  releaseDate: Yup.string().required("Release date is required"), // maps to ReleaseDate
  imageUrl: Yup.string()
    .url("Must be a valid URL")
    .required("Image URL is required"),
});
