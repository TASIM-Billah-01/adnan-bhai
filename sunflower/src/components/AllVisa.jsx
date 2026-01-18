import { Link, useLoaderData } from "react-router-dom";

const AllVisa = () => {
    const data = useLoaderData();
    console.log(data);
    
 return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">All Visas</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data.map((visa) => (
          <div
            key={visa._id}
            className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow"
          >
            <img
              src={visa.countryImage}
              alt={visa.countryName}
              className="w-full h-40 lg:h-44 xl:h-56 object-cover"
            />
            <div className="p-4">
              <h2 className="font-bold text-lg mb-2">{visa.countryName}</h2>
              <p className="text-gray-600 mb-1">Visa: {visa.visaType}</p>
              <p className="text-gray-600 mb-1">
                Processing: {visa.processingTime} days
              </p>
              <p className="text-gray-600 mb-3">Fee: ${visa.fee}</p>
              <Link
                to={`/details/${visa._id}`}
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                See Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

};

export default AllVisa;