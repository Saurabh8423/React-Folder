//Validation
import * as Yup from "yup";

// Context
import { useContext, useState } from "react";
import { UserContext } from "../../Context/UserContextProvider";

//Redux
import { useDispatch, useSelector } from "react-redux";
import { setUser, setUsers, editUser } from "../../Redux/Slice/State/userSlice";

const Form = () => {
  // const {user,handleChange, handleSubmit}= useContext(UserContext)

  const dispatch = useDispatch();
  const { user, users } = useSelector((state) => state.user);

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(setUser({ ...user, [name]: value }));
  };

  //userSchema validation
  const validationSchema = Yup.object().shape({
    name: Yup.string().required("Name is required!"),
    email: Yup.string().matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid Phone number Formate")
    .required("Email is required!"),
    phone: Yup.string().matches(/^[6-9]\d{9}$/, "Invalid Phone Number Formet")
    .required("Phone is required!"),
    password: Yup.string().required("Password is required!"),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await validationSchema.validate(user, { abortEarly: false });
      if (user.id) {
        const updatedusers = users.map((item) =>
          item.id === user.id ? { ...user } : item
        );
        dispatch(editUser(updatedusers));
      } else {
        dispatch(setUsers({ ...user, id: crypto.randomUUID() }));
      }
      dispatch(
        setUser({
          name: "",
          email: "",
          phone: "",
          password: "",
        })
      );
    } catch (error) {
      const validationErrors = {};
      if (error.inner) {
        error.inner.forEach((err) => {
          validationErrors[err.path] = err.message;
        });
      }
      setErrors(validationErrors);
    }
  };
  console.log(errors);

  return (
    <div className="form">
      <h1>Create Record</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          name="name"
          value={user.name}
          onChange={handleChange}
        />
        {errors && errors.name && (
          <>
            <br />
            <span style={{color:"red", fontSize:"10px"}}>{errors.name}</span>
          </>
        )}
        <br />
        <input
          type="email"
          placeholder="Email"
          name="email"
          value={user.email}
          onChange={handleChange}
        />
        {errors && errors.email && (
          <>
            <br />
            <span style={{color:"red", fontSize:"10px"}}>{errors.email}</span>
          </>
        )}
        <br />
        <input
          type="text"
          placeholder="Phone Number"
          name="phone"
          value={user.phone}
          onChange={handleChange}
        />
        {errors && errors.phone &&(
          <>
            <br />
            <span style={{color:"red", fontSize:"10px"}}>{errors.phone}</span>
          </>
        )}
        <br />
        <input
          type="password"
          placeholder="Password"
          name="password"
          value={user.password}
          onChange={handleChange}
        />
        {errors && errors.password &&(
          <>
            <br />
            <span style={{color:"red", fontSize:"10px"}}>{errors.password}</span>
          </>
        )}
        <br /> <br />
        <button>{user.id ? "Update" : "Save"}</button>
      </form>
    </div>
  );
};

export default Form;
