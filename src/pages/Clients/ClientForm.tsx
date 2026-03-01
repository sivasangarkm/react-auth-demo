import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const ClientForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [form, setForm] = useState({
    companyName: "",
    addressLine1: "",
    addressLine2: "",
    addressLine3: "",
    area: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
    contactPerson: "",
    mobileNumber: "",
    alternateMobile: "",
    email: "",
    website: "",
    gstNumber: "",
    panNumber: "",
    cgst: 9,
    sgst: 9,
  });

  useEffect(() => {
    if (!id) return;

    axios
      .get(`https://localhost:7208/api/clients/${id}`)
      .then((res) => setForm(res.data))
      .catch(() => alert("Failed to load client"));
  }, [id]);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async () => {
    try {
      if (isEdit) {
        await axios.put(`https://localhost:7208/api/clients/${id}`, form);
      } else {
        await axios.post(`https://localhost:7208/api/clients`, form);
      }

      navigate("/app/clients");
    } catch {
      alert("Failed to save client");
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6">
        {isEdit ? "Edit Client" : "Add New Client"}
      </h2>

      {/* Basic Info */}
      <div className="grid grid-cols-2 gap-4">
        <input
          name="companyName"
          placeholder="Company Name"
          value={form.companyName}
          onChange={handleChange}
          className="input"
        />
        <input
          name="contactPerson"
          placeholder="Contact Person"
          value={form.contactPerson}
          onChange={handleChange}
          className="input"
        />
        <input
          name="mobileNumber"
          placeholder="Mobile Number"
          value={form.mobileNumber}
          onChange={handleChange}
          className="input"
        />
        <input
          name="alternateMobile"
          placeholder="Alternate Mobile"
          value={form.alternateMobile}
          onChange={handleChange}
          className="input"
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="input"
        />
        <input
          name="website"
          placeholder="Website"
          value={form.website}
          onChange={handleChange}
          className="input"
        />
      </div>

      <hr className="my-6" />

      {/* Address */}
      <div className="grid grid-cols-2 gap-4">
        <input
          name="addressLine1"
          placeholder="Address Line 1"
          value={form.addressLine1}
          onChange={handleChange}
          className="input"
        />
        <input
          name="addressLine2"
          placeholder="Address Line 2"
          value={form.addressLine2}
          onChange={handleChange}
          className="input"
        />
        <input
          name="addressLine3"
          placeholder="Address Line 3"
          value={form.addressLine3}
          onChange={handleChange}
          className="input"
        />
        <input
          name="area"
          placeholder="Area"
          value={form.area}
          onChange={handleChange}
          className="input"
        />
        <input
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
          className="input"
        />
        <input
          name="state"
          placeholder="State"
          value={form.state}
          onChange={handleChange}
          className="input"
        />
        <input
          name="pincode"
          placeholder="Pincode"
          value={form.pincode}
          onChange={handleChange}
          className="input"
        />
        <input
          name="country"
          placeholder="Country"
          value={form.country}
          onChange={handleChange}
          className="input"
        />
      </div>

      <hr className="my-6" />

      {/* Tax Info */}
      <div className="grid grid-cols-2 gap-4">
        <input
          name="gstNumber"
          placeholder="GST Number"
          value={form.gstNumber}
          onChange={handleChange}
          className="input"
        />
        <input
          name="panNumber"
          placeholder="PAN Number"
          value={form.panNumber}
          onChange={handleChange}
          className="input"
        />
        <input
          name="cgst"
          type="number"
          placeholder="CGST %"
          value={form.cgst}
          onChange={handleChange}
          className="input"
        />
        <input
          name="sgst"
          type="number"
          placeholder="SGST %"
          value={form.sgst}
          onChange={handleChange}
          className="input"
        />
      </div>

      <div className="mt-8 flex justify-end gap-4">
        <button
          onClick={() => navigate("/app/clients")}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>

        <button
          onClick={handleSubmit}
          className="bg-indigo-600 text-white px-6 py-2 rounded"
        >
          {isEdit ? "Update Client" : "Create Client"}
        </button>
      </div>
    </div>
  );
};

export default ClientForm;
