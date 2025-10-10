const validateSignUpData = (req) => {
  const { firstName, lastName, emailId, password } = req.body;
  if (!firstName || !lastName) {
    throw new Error("Name is not valid");
  }
};

const validateEditFields = (req) => {
  const allowedFields = [
    "firstName",
    "lastName",
    "age",
    "emailId",
    "gender",
    "photoUrl",
    "about",
    "skills",
  ];

  const areFieldsValid = Object.keys(req.body).every((f) =>
    allowedFields.includes(f)
  );
  console.log("are", areFieldsValid);
  return areFieldsValid;
};

module.exports = {
  validateEditFields,
};
