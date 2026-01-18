import React, { useContext } from "react";
import Swal from 'sweetalert2'
import { authContext } from "../provider/AuthProvider";
const AddVisa = () => {
  const {user} = useContext(authContext)
  console.log(user);
  const {email} = user;  
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const countryImage = form.countryImage.value;
    const countryName = form.countryName.value;
    const visaType = form.visaType.value;
    const processingTime = form.processingTime.value;
    const description = form.description.value;
    const ageRestriction = form.ageRestriction.value;
    const fee = form.fee.value;
    const validity = form.validity.value;
    const applicationMethod = form.applicationMethod.value;


    const visaData = {
      email,
      countryImage,
      countryName,
      visaType,
      processingTime,

      description,
      ageRestriction,
      fee,
      validity,
      applicationMethod,
    };

    console.log("Visa Data:", visaData);
    fetch('http://localhost:5000/visas', {
        method : "POST",
        headers : {
            'content-type' : 'application/json'
        },
        body : JSON.stringify(visaData)
    })
    .then(res => res.json())
    .then(data => {
        console.log(data);
         if (data.insertedId) {
    Swal.fire({
      icon: 'success',
      title: 'Visa Added!',
      text: 'Your visa has been successfully added 🎉',
      timer: 2000,
      showConfirmButton: false
    });

    form.reset();
    }

        
    })
  }
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-center">Add Visa</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Country Image */}
          <input
            type="text"
            name="countryImage"
            required
            placeholder="Country Image URL"
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Country Name */}
          <input
            type="text"
            name="countryName"
            placeholder="Country Name"
            required
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Visa Type */}
          <select
            name="visaType"
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Tourist visa">Tourist visa</option>
            <option value="Student visa">Student visa</option>
            <option value="Official visa">Official visa</option>
          </select>

          {/* Processing Time */}
          <input
            type="text"
            name="processingTime"
            placeholder="Processing Time (e.g. 7-10 days)"
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Required Documents */}
          <div className="space-y-2">
            <p className="font-medium">Required Documents</p>

            <label className="flex items-center gap-2">
              <input type="checkbox" name="passport" />
              Valid passport
            </label>

            <label className="flex items-center gap-2">
              <input type="checkbox" name="applicationForm" />
              Visa application form
            </label>

            <label className="flex items-center gap-2">
              <input type="checkbox" name="photo" />
              Recent passport-sized photograph
            </label>
          </div>

          {/* Description */}
          <textarea
            name="description"
            placeholder="Description"
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Age Restriction */}
          <input
            type="number"
            required
            name="ageRestriction"
            placeholder="Age Restriction"
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Fee */}
          <input
            type="number"
            name="fee"
            required
            placeholder="Fee"
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Validity */}
          <input
            type="text"
            name="validity"
            required
            placeholder="Validity (e.g. 90 days)"
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Application Method */}
          <input
            type="text"
            required
            name="applicationMethod"
            placeholder="Application Method (Online / Embassy)"
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Add Visa
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddVisa;
