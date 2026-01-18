import { useEffect } from "react";

const ModalUpdate = ({open, onClose,id}) => {
    console.log(id);
    
    if (!open) return null;
    
    const handleSubmit = e => {
        e.preventDefault()
  const form = e.target; // Get the form element

         const country = form.country.value;
    const country_image = form.country_image.value;
    const visa_type = form.visa_type.value;
    const processing_time = form.processing_time.value;
    const fee = form.fee.value;
    const validity = form.validity.value;
    const application_method = form.application_method.value
        const newVisa = {
        country,
        country_image,
        visa_type,
        processing_time,
        fee,
        validity,
        application_method
    };
console.log(newVisa)

        fetch(`http://localhost:5000/visas/${id}`, {
            method : "PUT",
            headers : {
                'content-type' : 'application/json'
            },
            body : JSON.stringify(newVisa)
        })
        .then(res => res.json())
        .then(data => {
            console.log(data)
        })
        onClose()

    }
    return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Update Visa</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
            <div>
    <label className="block mb-1 font-semibold">Country</label>


          <input
            type="text"
            name="country"
            placeholder="Country"
            
            className="w-full border p-2 rounded"
            />
            </div>
          <div>
    <label className="block mb-1 font-semibold">Country Image URL</label>

          <input
            type="text"
            name="country_image"
            placeholder="Country Image URL"
            className="w-full border p-2 rounded"
            />
            </div>

<div>
    <label className="block mb-1 font-semibold">Visa Type</label>

          <input
            type="text"
            name="visa_type"
            placeholder="Visa Type"
            className="w-full border p-2 rounded"
            />
            </div>
<div >
    <label className="block mb-1 font-semibold">Processing Time</label>

          <input
            type="text"
            name="processing_time"
            placeholder="Processing Time"
            className="w-full border p-2 rounded"
            />
            </div>
<div>
    <label className="block mb-1 font-semibold">Fee</label>

          <input
            type="number"
            name="fee"
            placeholder="Fee"
            className="w-full border p-2 rounded"
            />
            </div>

           <div>
    <label className="block mb-1 font-semibold">Validity</label>
    <input
      type="text"
      name="validity"
      placeholder="Validity"
      className="w-full border p-2 rounded"
    />
  </div>
<div>
 <label className="block mb-1 font-semibold">Application Method</label>
    <input
      type="text"
      name="application_method"
      placeholder="Application Method"
      className="w-full border p-2 rounded"
    />
  </div>

          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Update
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default ModalUpdate;