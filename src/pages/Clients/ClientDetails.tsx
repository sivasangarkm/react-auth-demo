import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const ClientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [client, setClient] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    axios
      .get(`https://localhost:7208/api/clients/${id}`)
      .then((res) => setClient(res.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="p-8">Loading...</p>;
  if (!client) return <p className="p-8">Client not found.</p>;

  return (
    <div className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">{client.companyName}</h2>

        <button
          onClick={() => navigate(`/app/clients/edit/${client.id}`)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Edit
        </button>
      </div>

      {/* Basic Info */}
      <h3 className="text-lg font-semibold mb-3 border-b pb-2">
        Basic Information
      </h3>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <p>
          <strong>Contact Person:</strong> {client.contactPerson}
        </p>
        <p>
          <strong>Email:</strong> {client.email}
        </p>
        <p>
          <strong>Mobile:</strong> {client.mobileNumber}
        </p>
        <p>
          <strong>Alternate Mobile:</strong> {client.alternateMobile}
        </p>
        <p>
          <strong>Website:</strong> {client.website}
        </p>
      </div>

      {/* Address */}
      <h3 className="text-lg font-semibold mb-3 border-b pb-2">Address</h3>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <p>
          <strong>Address Line 1:</strong> {client.addressLine1}
        </p>
        <p>
          <strong>Address Line 2:</strong> {client.addressLine2}
        </p>
        <p>
          <strong>Address Line 3:</strong> {client.addressLine3}
        </p>
        <p>
          <strong>Area:</strong> {client.area}
        </p>
        <p>
          <strong>City:</strong> {client.city}
        </p>
        <p>
          <strong>State:</strong> {client.state}
        </p>
        <p>
          <strong>Pincode:</strong> {client.pincode}
        </p>
        <p>
          <strong>Country:</strong> {client.country}
        </p>
      </div>

      {/* Tax Info */}
      <h3 className="text-lg font-semibold mb-3 border-b pb-2">
        Tax Information
      </h3>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <p>
          <strong>GST Number:</strong> {client.gstNumber}
        </p>
        <p>
          <strong>PAN Number:</strong> {client.panNumber}
        </p>
        <p>
          <strong>CGST:</strong> {client.cgst}%
        </p>
        <p>
          <strong>SGST:</strong> {client.sgst}%
        </p>
      </div>

      <div className="mt-6">
        <button
          onClick={() => navigate("/app/clients")}
          className="bg-gray-500 text-white px-4 py-2 rounded-lg"
        >
          Back to Clients
        </button>
      </div>
    </div>
  );
};

export default ClientDetails;
