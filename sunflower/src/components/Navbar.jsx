import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { authContext } from "../provider/AuthProvider";
import { ImStatsBars2 } from "react-icons/im";


const Navbar = () => {
  const { user, logOutUser } = useContext(authContext);

  const onlineClass = ({ isActive }) =>
    isActive
      ? "bg-blue-600 text-white px-3 py-1 rounded mx-1 transition inline-block"
      : "text-gray-600 hover:text-blue-600 px-3 py-1 mx-1 transition ";

  return (
    <div className="bg-white shadow-md sticky top-0 z-50 border-b">
        {/* Laptop version */}
      <section className="hidden  max-w-7xl mx-auto px-4 py-3 sm:flex sm:justify-between sm:items-center">
        <h2 className="font-bold text-2xl text-blue-700 tracking-wide cursor-pointer">VisaNavigator</h2>

        <div className="flex  items-center text-sm lg:text-base xl:text-lg">
          <NavLink to="/" className={onlineClass}>Home</NavLink>
          <NavLink to="/all-visas" className={onlineClass}>All Visas</NavLink>
          {user && (
            <>
              <NavLink to="/add-visa" className={onlineClass}>Add Visa</NavLink>
              <NavLink to="/my-visas" className={onlineClass}>My Visas</NavLink>
              <NavLink to="/applications" className={onlineClass}>Applications</NavLink>
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <div className="relative group">
                <img src={user.photoURL} alt={user.displayName} className="w-9 h-9 rounded-full border-2 border-blue-500 cursor-pointer" />
                <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 hidden group-hover:block bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">{user.displayName}</span>
              </div>
              <button onClick={logOutUser} className="bg-red-500 text-white px-3 py-1.5 rounded hover:bg-red-600 transition">Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={onlineClass}>Login</NavLink>
              <NavLink to="/register" className="bg-green-600 text-white px-4 py-1.5 rounded hover:bg-green-700 transition mx-1">Register</NavLink>
            </>
          )}
        </div>
      </section>


      
{/* Mobile Navbar Section */}
<div className="sm:hidden">
  <section className="flex items-center justify-between p-4">

    <h2 className="font-bold text-xl text-blue-700 tracking-wide cursor-pointer">
      VisaNavigator
    </h2>

    <div>
      <input type="checkbox" id="bars" className="peer hidden"/>

      <label htmlFor="bars">
        <ImStatsBars2 className="text-2xl cursor-pointer" />
      </label>




      <nav className="bg-white hidden peer-checked:flex justify-between w-full text-left absolute left-0 shadow-xl p-4 mt-3 z-50">



        {/* `1` */}
        <div className="flex flex-col w-1/2">


        <NavLink to="/" className={onlineClass}>
          Home
        </NavLink>

        <NavLink to="/all-visas" className={onlineClass}>
          All Visas
        </NavLink>

        <NavLink to="/login" className={onlineClass }>
          Login
        </NavLink>

        <NavLink
          to="/register" className={onlineClass}>
          Register
        </NavLink>
        </div>

            {/* `2` */}
            <div className="flex flex-col w-1/2">
            {
                user ? (
                    <>
                    <NavLink to="/add-visa" className={onlineClass}>Add Visa</NavLink>
                    <NavLink to="/my-visas" className={onlineClass}>My Visas</NavLink>
                    <NavLink to="/applications" className={onlineClass}>Applications</NavLink>  
                    <div className="flex gap-2 px-2 mt-1">
                        <img src={user.photoURL} alt={user.displayName} className="w-8 h-8 rounded-full border-2 border-blue-500 cursor-pointer" />      
                        <button onClick={logOutUser} className="bg-red-500 text-white text-sm px-2  rounded hover:bg-red-600 transition">Logout</button>
                    </div>
            
                    </>
                ) : ''
            }
            </div>
      </nav>
   </div>


    

  </section>
</div>


    </div>
  );
};

export default Navbar;
