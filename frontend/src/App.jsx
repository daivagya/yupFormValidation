import { useState } from "react";
import * as yup from "yup";
import "./App.css";
const App = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    gender: "",
    birthDate: "",
    age: "",
    interests: [],
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCheckboxChange = (e) => {
    const { checked, name } = e.target;
    let updatedInterests = [...formData.interests];
    if (checked) {
      updatedInterests.push(name);
    } else {
      updatedInterests = updatedInterests?.filter(
        (interest) => interest !== name
      );
    }
    setFormData({ ...formData, interests: updatedInterests });
  };

  const validationSchema = yup.object().shape({
    name: yup
      .string()
      .required("Required")
      .min(2, "Name must be at least 2 characters"),

    email: yup.string().required("required").email("Invalid email"),

    contact: yup
      .string()
      .matches(/^[0-9]{10}$/, "Invalid contact number")
      .required("Required"),

    gender: yup.string().required("Required"),

    birthDate: yup
      .date()
      .required("Required")
      .max(new Date(), "Invalid birth date"),

    age: yup
      .number()
      .required("Required")
      .positive("Age must be positive")
      .integer()
      .min(1)
      .max(100),

    password: yup
      .string() 
      .required("Required")
      .min(8)
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/,
        "Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character"
      ),
      
    confirmPassword: yup
      .string()
      .oneOf([yup.ref("password")]).required("Confirm your password"),

    interests: yup
      .array()
      .min(1, "At least one required")
      .required("Select at least one"),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await validationSchema.validate(formData, { abortEarly: false });
      console.log("Form Data:", formData);
      alert("Form got submitted");
    } catch (errors) {
      alert("Form validation failed");
      let newErrors = {};
      errors.inner.forEach((error) => {
        newErrors[error.path] = error.message;
        setErrors(newErrors);
      });
    }
  };

  return (  
    <form onSubmit={handleSubmit} action="">
      <div>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          name="name"
          id="name"
          value={formData.name}
          placeholder="Enter your name:"
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          name="email"
          id="email"
          value={formData.email}
          placeholder="Enter your email:"
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="contact">Contact:</label>
        <input
          type="text"
          name="contact"
          id="contact"
          value={formData.contact}
          placeholder="Enter your contact details:"
          onChange={handleChange}
        />
        {errors.contact && <p className="error">{errors.contact}</p>}
      </div>

      <div>
        <label htmlFor="gender">Gender:</label>
        <select
          onChange={handleChange}
          name="gender"
          value={formData.gender}
          id="gender"
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        {errors.gender && <p className="error">{errors.gender}</p>}
      </div>

      <div>
        <label htmlFor="birthDate">Birth date:</label>
        <input
          type="date"
          name="birthDate"
          id="birthDate"
          value={formData.birthDate}
          placeholder="Enter your birth date:"
          onChange={handleChange}
        />
        {errors.birthDate && <p className="error">{errors.birthDate}</p>}
      </div>

      <div>
        <label htmlFor="age">Age:</label>
        <input
          type="number"
          name="age"
          id="age"
          value={formData.age}
          placeholder="Enter your age:"
          onChange={handleChange}
        />
        {errors.age && <p className="error">{errors.age}</p>}
      </div>

      <div>
        <label htmlFor="interests">
          Interests:
          <label>
            <input
              type="checkbox"
              name="coding"
              checked={formData.interests.includes("coding")}
              onChange={handleCheckboxChange}
            />
            Coding
          </label>
        </label>

        <label>
          <input
            type="checkbox"
            name="singing"
            checked={formData.interests.includes("singing")}
            onChange={handleCheckboxChange}
          />
          Singing
        </label>

        <label>
          <input
            type="checkbox"
            name="drawing"
            checked={formData.interests.includes("drawing")}
            onChange={handleCheckboxChange}
          />
          Drawing
        </label>

        {errors.interests && <p className="error">{errors.interests}</p>}
      </div>

      <div>
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          name="password"
          id="password"
          value={formData.password}
          placeholder="Enter your password:"
          onChange={handleChange}
        />
        {errors.password && <p className="error">{errors.password}</p>}
      </div>

      <div>
        <label htmlFor="confirmPassword">Confirm password:</label>
        <input
          type="password"
          name="confirmPassword"
          id="confirmPassword"
          value={formData.confirmPassword}
          placeholder="Confirm password:"
          onChange={handleChange}
        />
        {errors.confirmPassword && (
          <p className="error">{errors.confirmPassword}</p>
        )}
      </div>
      <button type="submit">Submit</button>
    </form>
  );
};

export default App;


//  Pseudocode: what validate() might look like:

// validationSchema.prototype.validate = function(value, options = {}) {
//   return new Promise(async (resolve, reject) => {
//     try {
//       // 1. Cast or coerce input (string → Date/number, trim strings…)
//       let casted = this.cast(value);

//       // 2. Run validations in order
//       const errors = [];
//       for (const rule of this.tests) {
//         const passed = await rule.run(casted, options); // always Promise-aware
//         if (!passed.valid) {
//           if (options.abortEarly) throw passed.error;
//           errors.push(passed.error);
//         }
//       }

//       // 3. Throw or resolve
//       if (errors.length) {
//         const validationError = new ValidationError(errors);
//         return reject(validationError);
//       }
//       resolve(casted);
//     } catch (err) {
//       reject(err instanceof ValidationError ? err : new ValidationError([err]));
//     }
//   });
// };
