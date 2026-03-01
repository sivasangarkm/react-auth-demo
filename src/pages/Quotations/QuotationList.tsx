import { useEffect, useState } from "react";
import { getQuotations } from "../../services/quotationService";
import { useNavigate } from "react-router-dom";

const QuotationList = () => {
  const [quotations, setQuotations] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await getQuotations();
    setQuotations(data);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Quotations</h2>

      <button
        onClick={() => navigate("/app/quotations/create")}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
      >
        Create Quotation
      </button>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th>Quote No</th>
            <th>Date</th>
            <th>Status</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {quotations.map((q) => (
            <tr key={q.id} className="border-t">
              <td>{q.quoteNumber}</td>
              <td>{q.quoteDate.substring(0, 10)}</td>
              <td>{q.status}</td>
              <td>₹ {q.grandTotal}</td>
              <td>
                <button
                  onClick={() => navigate(`/app/quotations/${q.id}`)}
                  className="text-blue-600"
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default QuotationList;
