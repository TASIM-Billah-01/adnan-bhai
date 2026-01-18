import { useState } from "react";
import { useLoaderData } from "react-router-dom";
import Modal from "./Modal";

const Details = () => {
  const visa = useLoaderData();
  console.log(visa);

  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-lg mt-6">
      {/* Title */}
      <h1 className="text-3xl font-bold mb-4 text-center">{visa.countryName}</h1>

      {/* Country Image */}
      <img
        src={visa.countryImage}
        alt={visa.countryName}
        className="w-full h-64 sm:h-80 md:h-96 object-cover rounded mb-6"
      />

      {/* Visa Information */}
      <div className="space-y-2 text-gray-700">
        <p>
          <span className="font-semibold">Visa Type:</span> {visa.visaType}
        </p>
        <p>
          <span className="font-semibold">Processing Time:</span> {visa.processingTime} days
        </p>
        <p>
          <span className="font-semibold">Fee:</span> ${visa.fee}
        </p>
        <p>
          <span className="font-semibold">Validity:</span> {visa.validity} days
        </p>
        <p>
          <span className="font-semibold">Age Restriction:</span> {visa.ageRestriction}+
        </p>
        <p>
          <span className="font-semibold">Application Method:</span> {visa.applicationMethod}
        </p>
        <p>
          <span className="font-semibold">Description:</span> {visa.description}
        </p>
      </div>

      {/* Apply Button */}
      <div className="mt-6 flex justify-center">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-1.5 px-3 rounded-lg shadow-lg">
          Apply for the Visa
        </button>
      </div>
      <Modal visa={visa} isOpen={isOpen} fee={visa.fee} onClose = {() => setIsOpen(false)}></Modal>
    </div>
  );
};

export default Details;
