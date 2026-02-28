import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

interface Client {
  id?: number;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  gstNumber: string;
}

const ClientForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<Client>({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    gstNumber: "",
  });

  useEffect(() => {
    if (id) {
      axios
        .get(`https://localhost:7208/api/clients/${id}`)
        .then((res) => setFormData(res.data));
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (id) {
      await axios.put(`https://localhost:7208/api/clients/${id}`, formData);
    } else {
      await axios.post("https://localhost:7208/api/clients", formData);
    }

    navigate("/app/clients");
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6">
        {id ? "Edit Client" : "New Client"}
      </h2>

      <form onSubmit={handleSubmit} className="grid gap-4">
        <input
          name="companyName"
          placeholder="Company Name"
          value={formData.companyName}
          onChange={handleChange}
          className="input"
        />

        <input
          name="contactPerson"
          placeholder="Contact Person"
          value={formData.contactPerson}
          onChange={handleChange}
          className="input"
        />

        <input
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="input"
        />

        <input
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          className="input"
        />

        <input
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
          className="input"
        />

        <input
          name="state"
          placeholder="State"
          value={formData.state}
          onChange={handleChange}
          className="input"
        />

        <input
          name="gstNumber"
          placeholder="GST Number"
          value={formData.gstNumber}
          onChange={handleChange}
          className="input"
        />

        <div className="flex gap-4 mt-4">
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg"
          >
            Save
          </button>

          <button
            type="button"
            onClick={() => navigate("/app/clients")}
            className="bg-gray-500 text-white px-6 py-2 rounded-lg"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ClientForm;
