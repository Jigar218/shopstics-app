import * as Yup from "yup";

const getValidationSchema = (paymentType) => {
  const baseSchema = {
    firstName: Yup.string().required("First Name is required"),
    lastName: Yup.string().required("Last Name is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
      .required("Phone is required"),
    address: Yup.string().required("Address is required"),
    city: Yup.string().required("City is required"),
    state: Yup.string().required("State is required"),
    zip: Yup.string().required("Zip Code is required"),
  };

  if (paymentType === "card") {
    return Yup.object().shape({
      ...baseSchema,
      cardName:
        paymentType === "card"
          ? Yup.string().required("Cardholder name is required")
          : Yup.string(),

      cardNumber: Yup.string()
        .matches(/^[0-9]{16}$/, "Card number must be 16 digits")
        .required("Card number is required"),
      expiry: Yup.string().required("Expiry date is required"),
      cvv: Yup.string()
        .matches(/^[0-9]{3}$/, "CVV must be 3 digits")
        .required("CVV is required"),
    });
  }

  return Yup.object().shape(baseSchema);
};

export const validateForm = async (formData, paymentType, setErrors) => {
  try {
    const schema = getValidationSchema(paymentType);
    await schema.validate(formData, { abortEarly: false });
    setErrors({});
    return true;
  } catch (err) {
    const formattedErrors = {};
    err.inner.forEach((e) => {
      formattedErrors[e.path] = e.message;
    });
    setErrors(formattedErrors);
    return false;
  }
};
