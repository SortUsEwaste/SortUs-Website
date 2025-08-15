import React, { useState } from 'react';

const PickupRequestForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    location: '',
    itemType: '',
    condition: '',
    quantity: '',
    weight: '',
    description: '',
    pickupDay: '',
    pickupTime: '',
    agree: false,
  });

  const [showTerms, setShowTerms] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const target = e.target;
    const name = target.name;

    if (target instanceof HTMLInputElement && target.type === 'file') {
      const file = target.files?.[0] || null;
      setFormData((prev) => ({
        ...prev,
        [name]: file,
      }));
    } else if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      const isChecked = target.checked;
      setFormData((prev) => ({
        ...prev,
        [name]: isChecked,
      }));
    } else {
      const value = target.value;
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      ...formData,
      date: `${formData.pickupDay} ${formData.pickupTime}`,
    };
    console.log(data);
    alert('Form submitted!');
  };

  const quantity = parseInt(formData.quantity) || 0;
  const quantityBonus = quantity > 0 ? quantity * 5 : 0;
  const frequencyBonus = 20;
  const greenPoints = 50 + quantityBonus + frequencyBonus;
  const cashValue = 25 + quantityBonus + frequencyBonus;

  return (
    <div className="w-full relative min-h-screen bg-[#e6f4ea] font-sans pb-20 px-6">
      <div className="relative z-10 flex flex-col lg:flex-row gap-x-12 gap-y-8 px-8 pt-20 items-start">
        <form
          onSubmit={handleSubmit}
          className="p-8 bg-white border border-gray-300 rounded-lg shadow-md w-full max-w-[800px]"
        >
          {/* Heading */}
          <div className="bg-white rounded-lg shadow-md p-4 mb-6">
            <h2 className="text-xl font-bold text-gray-800">Submit E-Waste</h2>
            <p className="text-sm text-gray-500">
              Upload details about your electronic waste and earn Green Points for responsible recycling.
            </p>
          </div>

          {/* Inputs */}
          {[{ name: 'fullName', label: 'Full Name', placeholder: 'Enter your name.' }, { name: 'quantity', label: 'Number of Items', placeholder: 'Enter quantity' }, { name: 'description', label: 'Description - Optional', placeholder: 'Add any notes' }].map(
            ({ name, label, placeholder }) => (
              <div className="mb-4" key={name}>
                <label htmlFor={name} className="block text-sm font-medium">{label}</label>
                <input
                  id={name}
                  name={name}
                  value={(formData as any)[name]}
                  onChange={handleChange}
                  className="w-full mt-1 border border-gray-300 rounded px-3 py-2"
                  placeholder={placeholder}
                  type="text"
                />
              </div>
            )
          )}

          {/* Dropdowns */}
          {/* Location */}
          <div className="mb-4">
            <label className="block text-sm font-medium">Location</label>
            <select
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full mt-1 border border-gray-300 rounded px-3 py-2 bg-white"
              required
            >
              <option value="">Select Location</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Pune">Pune</option>
            </select>
          </div>

          {/* Item Type */}
          <div className="mb-4">
            <label className="block text-sm font-medium">Item Type</label>
            <select
              name="itemType"
              value={formData.itemType}
              onChange={handleChange}
              className="w-full mt-1 border border-gray-300 rounded px-3 py-2 bg-white"
              required
            >
              <option value="">Select Item Type</option>
              <option value="Plastic">Plastic</option>
              <option value="E-Waste">E-Waste</option>
              <option value="Glass">Glass</option>
              <option value="Paper">Paper</option>
              <option value="Metal">Metal</option>
            </select>
          </div>

          {/* Weight Selection */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Weight *</label>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Weight less than 5 kg', value: 'less_than_5' },
                { label: 'Weight between 5 to 20 kg', value: 'between_5_20' },
                { label: 'Weight more than 20 kg', value: 'more_than_20' },
                { label: 'Bulk items (Business)', value: 'bulk_business' },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={`px-4 py-2 rounded-full border transition ${formData.weight === option.value
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700'
                    }`}
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      weight: option.value,
                    }))
                  }
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Condition */}
          <fieldset className="mb-4">
            <legend className="text-sm font-medium mb-2">Condition</legend>
            {[
              { value: 'Working', label: 'Device is fully functional' },
              { value: 'Not Working', label: 'The waste is not working and cannot be repaired' },
            ].map((opt) => (
              <label className="flex gap-2 mb-1" key={opt.value}>
                <input type="radio" name="condition" value={opt.value} onChange={handleChange} />
                <span>
                  <strong>{opt.value}</strong>
                  <div className="text-xs text-gray-400">{opt.label}</div>
                </span>
              </label>
            ))}
          </fieldset>

          {/* Image Upload */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Image Upload</label>
            <label className="flex justify-center items-center h-28 bg-gray-100 border-2 border-dashed rounded cursor-pointer">
              <img
                src="https://cdn-icons-png.freepik.com/256/15484/15484654.png?semt=ais_hybrid"
                alt="upload"
                className="w-10 h-10"
              />
              <input type="file" name="imageUpload" className="hidden" />
            </label>
            <p className="text-center text-xs text-gray-400 mt-1">or drag and drop</p>
          </div>

          {/* Pickup Day */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Select Pickup Day</label>
            <div className="flex gap-2">
              {['Wednesday', 'Friday'].map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, pickupDay: day }))}
                  className={`px-4 py-2 rounded-full border transition ${formData.pickupDay === day ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700'
                    }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Pickup Time */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Select Pickup Time</label>
            <div className="flex gap-2 flex-wrap">
              {['10am-1pm', '1pm-4pm', '4pm-7pm'].map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, pickupTime: slot }))}
                  className={`px-4 py-2 rounded-full border transition ${formData.pickupTime === slot ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700'
                    }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Terms & Conditions */}
          <label className="flex items-start gap-2 text-sm font-medium mb-4">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
              className="mt-1"
              required
            />
            <span>
              I accept the terms
              <span
                onClick={() => setShowTerms(true)}
                className="text-green-600 underline ml-1 cursor-pointer"
              >
                Read our T&Cs
              </span>
            </span>
          </label>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#5ba150] text-white py-2 rounded hover:bg-[#4a8943] transition"
          >
            Submit for Pickup
          </button>
        </form>

        {/* Right Panel and Points/Notice — skipped for brevity in this code snippet */}

        {/* Terms & Conditions Modal */}
        {showTerms && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full max-h-[80vh] overflow-y-auto">
              <h2 className="text-xl font-bold mb-4">Terms & Conditions</h2>
              <ol className="list-decimal text-sm space-y-2 pl-5">
                <li>
                  <strong>User Agreement:</strong> By submitting a request, you agree to SortUs's Terms of Use and Privacy Policy.
                </li>
                <li>
                  <strong>Data Privacy:</strong> Your personal data will be securely stored and used only for pickup purposes.
                </li>
                <li>
                  <strong>Pickup Eligibility:</strong> You must ensure the items are safe to handle and accessible at the selected time.
                </li>
                <li>
                  <strong>Inspection:</strong> Points are awarded only after a successful inspection by SortUs staff.
                </li>
                <li>
                  <strong>Abuse Policy:</strong> Misuse of this platform may lead to suspension or blacklisting.
                </li>
              </ol>
              <div className="text-right mt-4">
                <button
                  onClick={() => setShowTerms(false)}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PickupRequestForm;
