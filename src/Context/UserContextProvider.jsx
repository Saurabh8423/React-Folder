import { createContext, useEffect, useState } from "react";

export const UserContext = createContext();

const UserContextProvider = ({ children  }) => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [users, setUsers] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (user.id) {
      const updatedusers = users.map((item) =>
        item.id === user.id ? { ...user } : item
      );
      setUsers(updatedusers);
    } else {
      setUsers([...users, { ...user, id: crypto.randomUUID() }]);
    }
    setUser({
      name: "",
      email: "",
      phone: "",
      password: "",
    });
  };

  const handleDelete = (id) => {
    const updatedusers = users.filter((item) => {
      return id !== item.id;
    });
    setUsers(updatedusers);
  };

  const handleEdit = (item) => {
    setUser(item);
    console.log(item);
  };

   useEffect(() => {
    console.log(users);
  }, [users]);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        users,
        setUsers,
        handleChange,
        handleSubmit,
        handleDelete,
        handleEdit,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
export default UserContextProvider;
