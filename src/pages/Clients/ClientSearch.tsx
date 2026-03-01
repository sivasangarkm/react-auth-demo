import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

interface Client {
  id: number;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  gstNumber?: string;
}

const ClientSearch = () => {
  const navigate = useNavigate();

  const [clients, setClients] = useState<Client[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchClients = async (searchValue = search) => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get("https://localhost:7208/api/clients", {
        params: { search: searchValue },
      });

      setClients(res.data);
    } catch (err) {
      setError("Failed to load clients.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  return (
    <div className="max-w-6xl mx-auto bg-white p-8 rounded-xl shadow-lg">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Clients</h2>

        <button
          onClick={() => navigate("/app/clients/new")}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
        >
          + Add Client
        </button>
      </div>

      {/* Search */}
      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by company name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input flex-1"
        />

        <button
          onClick={() => fetchClients()}
          className="bg-gray-600 text-white px-4 py-2 rounded-lg"
        >
          Search
        </button>
      </div>

      {/* Loading / Error */}
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* Table */}
      {!loading && clients.length > 0 && (
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Company</th>
              <th className="p-3 text-left">Contact</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Phone</th>
              <th className="p-3 text-left">Location</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {clients.map((c) => (
              <tr key={c.id} className="border-t">
                <td className="p-3">{c.companyName}</td>
                <td className="p-3">{c.contactPerson}</td>
                <td className="p-3">{c.email}</td>
                <td className="p-3">{c.phone}</td>
                <td className="p-3">
                  {c.city}, {c.state}
                </td>

                <td className="p-3 text-center space-x-2">
                  <button
                    onClick={() => navigate(`/app/clients/${c.id}`)}
                    className="bg-gray-700 text-white px-3 py-1 rounded"
                  >
                    View
                  </button>

                  <button
                    onClick={() => navigate(`/app/clients/edit/${c.id}`)}
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={async () => {
                      if (
                        !window.confirm(
                          "Are you sure you want to delete this client?",
                        )
                      )
                        return;

                      await axios.delete(
                        `https://localhost:7208/api/clients/${c.id}`,
                      );

                      fetchClients();
                    }}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {!loading && clients.length === 0 && <p>No clients found.</p>}
    </div>
  );
};

export default ClientSearch;
