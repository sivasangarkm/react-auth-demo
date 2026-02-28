import { useEffect, useRef, useState } from "react";
import axios from "axios";

interface CompanyProfile {
  companyName: string;
  addressLine1: string;
  addressLine2: string;
  addressLine3: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  mobileNumber: string;
  alternateMobile: string;
  email: string;
  website: string;
  gstNumber: string;
  panNumber: string;
  cgst: number;
  sgst: number;
  bankName: string;
  branch: string;
  accountType: string;
  accountNumber: string;
  ifscCode: string;
  micrCode: string;
}

const Profile = () => {
  const companyRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<CompanyProfile>({
    companyName: "",
    addressLine1: "",
    addressLine2: "",
    addressLine3: "",
    area: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
    mobileNumber: "",
    alternateMobile: "",
    email: "",
    website: "",
    gstNumber: "",
    panNumber: "",
    cgst: 9,
    sgst: 9,
    bankName: "",
    branch: "",
    accountType: "Current",
    accountNumber: "",
    ifscCode: "",
    micrCode: "",
  });

  // Autofocus
  useEffect(() => {
    companyRef.current?.focus();
  }, []);

  // Fetch profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("https://localhost:7208/api/profile");

        // Merge safely to avoid undefined issues
        setFormData((prev) => ({
          ...prev,
          ...res.data,
        }));
      } catch {
        console.log("No profile found yet");
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "cgst" || name === "sgst" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await axios.post("https://localhost:7208/api/profile", formData);
      alert("Profile saved successfully!");
    } catch {
      alert("Error saving profile");
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold mb-8">Company Profile</h2>

        <form className="space-y-10" onSubmit={handleSubmit}>
          {/* BASIC INFO */}
          <section>
            <h3 className="text-xl font-semibold mb-6 border-b pb-2">
              🏢 Basic Company Info
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="label">Company Name *</label>
                <input
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="input"
                  ref={companyRef}
                />
              </div>

              <input
                name="addressLine1"
                value={formData.addressLine1}
                onChange={handleChange}
                className="input"
                placeholder="Address Line 1"
              />
              <input
                name="addressLine2"
                value={formData.addressLine2}
                onChange={handleChange}
                className="input"
                placeholder="Address Line 2"
              />
              <input
                name="addressLine3"
                value={formData.addressLine3}
                onChange={handleChange}
                className="input"
                placeholder="Address Line 3"
              />
              <input
                name="area"
                value={formData.area}
                onChange={handleChange}
                className="input"
                placeholder="Area"
              />
              <input
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="input"
                placeholder="City"
              />
              <input
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="input"
                placeholder="State"
              />
              <input
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                className="input"
                placeholder="Pincode"
              />
              <input
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="input"
                placeholder="Country"
              />
            </div>
          </section>

          {/* CONTACT */}
          <section>
            <h3 className="text-xl font-semibold mb-6 border-b pb-2">
              📞 Contact Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                className="input"
                placeholder="Mobile Number"
              />
              <input
                name="alternateMobile"
                value={formData.alternateMobile}
                onChange={handleChange}
                className="input"
                placeholder="Alternate Mobile"
              />
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input"
                placeholder="Email"
              />
              <input
                name="website"
                value={formData.website}
                onChange={handleChange}
                className="input"
                placeholder="Website"
              />
            </div>
          </section>

          {/* TAX */}
          <section>
            <h3 className="text-xl font-semibold mb-6 border-b pb-2">
              🧾 Tax & Legal Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                name="gstNumber"
                value={formData.gstNumber}
                onChange={handleChange}
                className="input"
                placeholder="GST Number"
              />
              <input
                name="panNumber"
                value={formData.panNumber}
                onChange={handleChange}
                className="input"
                placeholder="PAN Number"
              />
              <input
                type="number"
                name="cgst"
                value={formData.cgst}
                onChange={handleChange}
                className="input"
              />
              <input
                type="number"
                name="sgst"
                value={formData.sgst}
                onChange={handleChange}
                className="input"
              />
            </div>
          </section>

          {/* BANK */}
          <section>
            <h3 className="text-xl font-semibold mb-6 border-b pb-2">
              🏦 Bank Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                name="bankName"
                value={formData.bankName}
                onChange={handleChange}
                className="input"
                placeholder="Bank Name"
              />
              <input
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                className="input"
                placeholder="Branch"
              />

              <select
                name="accountType"
                value={formData.accountType}
                onChange={handleChange}
                className="input"
              >
                <option>Current</option>
                <option>Savings</option>
              </select>

              <input
                name="accountNumber"
                value={formData.accountNumber}
                onChange={handleChange}
                className="input"
                placeholder="Account Number"
              />
              <input
                name="ifscCode"
                value={formData.ifscCode}
                onChange={handleChange}
                className="input"
                placeholder="IFSC Code"
              />
              <input
                name="micrCode"
                value={formData.micrCode}
                onChange={handleChange}
                className="input"
                placeholder="MICR Code"
              />
            </div>
          </section>

          <div className="sticky bottom-0 bg-white pt-4 pb-2 border-t">
            <button
              type="submit"
              className="bg-indigo-600 text-white px-8 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
