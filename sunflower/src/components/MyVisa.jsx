import { useContext, useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { authContext } from "../provider/AuthProvider";
import ModalUpdate from "./ModalUpdate";

const MyVisa = () => {
  const [myData, setMyData] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedVisa, setSelectedVisa] = useState(null);

  const { user } = useContext(authContext);
  const data = useLoaderData(); // all visa master data
  console.log("all visa data:", data, typeof data);
  console.log("mty data:", myData);

  useEffect(() => {
    if (!user || !data) return;

    fetch(`http://localhost:5000/myVisa`)
      .then(res => res.json())
      .then(result => {
        console.log("all my visas from server:", result);

        // Filter the visas applied by the current user
        const userVisas = result.filter(visa => visa.email === user.email);

        // Merge user application with visa master data
        const merged = userVisas.map(app => {
          const visaDetail = data.find(v => v._id === app.VISA) || {};
          return { ...app, ...visaDetail };
        });

        setMyData(merged);
      })
      .catch(err => console.error(err));
  }, [data, user]);

  console.log("selectedVisa:", selectedVisa);
  console.log("myData:", myData);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">My Visas</h2>

      {myData.length === 0 ? (
        <p className="text-center text-gray-500">No visas found</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myData.map(visa => (
            <div
              key={visa._id}
              className="border rounded-xl shadow-md p-4 bg-white"
            >
              {/* Image */}
              <img
                src={visa.countryImage}
                alt={visa.countryName}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />

              {/* Visa Info */}
              <h3 className="text-xl font-semibold mb-2">
                {visa.countryName}
              </h3>
              <p><span className="font-semibold">Visa Type:</span> {visa.visaType}</p>
              <p><span className="font-semibold">Processing Time:</span> {visa.processingTime}</p>
              <p><span className="font-semibold">Fee:</span> ${visa.fee}</p>
              <p><span className="font-semibold">Validity:</span> {visa.validity}</p>
              <p><span className="font-semibold">Application Method:</span> {visa.applicationMethod}</p>

              <hr className="my-2"/>

              {/* Applicant Info */}
              <p><span className="font-semibold">Applicant:</span> {visa.Fname} {visa.Lname}</p>
              <p><span className="font-semibold">Email:</span> {visa.email}</p>
              <p><span className="font-semibold">Applied Date:</span> {visa.dates}</p>

              {/* Buttons */}
              <div className="flex justify-between mt-4">
                <button
                  onClick={() => {
                    setSelectedVisa(visa);
                    setOpen(true);
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Update
                </button>
<button
  onClick={() => {

fetch(`http://localhost:5000/myVisa/${visa._id}`, {
  method: "DELETE"
})
.then(res => res.json())
.then(data => {
  console.log("Delete response:", data);
  if(data.deletedCount > 0){
    setMyData(prev => prev.filter(v => v._id !== visa._id));
  } else {
    alert("Visa not found or already deleted");
  }
})

  }}
  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
>
  Delete
</button>

              </div>
            </div>
          ))}

          {/* Modal */}
          {selectedVisa && (
            <ModalUpdate 
              id={selectedVisa._id} 
              open={open} 
              onClose={() => setOpen(false)} 
            />
          )}
        </div>
      )}
    </div>
  );
};

export default MyVisa;
