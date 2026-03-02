import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getQuotationById } from "../../services/quotationService";
import type { Quotation } from "../../types/quotation";

const QuotationDetails = () => {
  const { id } = useParams();
  const [quotation, setQuotation] = useState<Quotation | null>(null);

  useEffect(() => {
    if (id) {
      getQuotationById(Number(id)).then(setQuotation);
    }
  }, [id]);

  if (!quotation) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">
        Quotation #{quotation.quoteNumber}
      </h2>

      <p>
        <strong>Date:</strong> {quotation.quoteDate}
      </p>
      <p>
        <strong>Status:</strong> {quotation.status}
      </p>

      <table className="mt-4 w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th>Description</th>
            <th>Language</th>
            <th>Qty</th>
            <th>Unit Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {quotation.items.map((item, index) => (
            <tr key={index} className="border-t">
              <td>{item.description}</td>
              <td>{item.language}</td>
              <td>{item.quantity}</td>
              <td>{item.unitPrice}</td>
              <td>{item.lineTotal}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4 text-right">
        <p>
          <strong>Grand Total:</strong> ₹ {quotation.grandTotal}
        </p>
      </div>
    </div>
  );
};

export default QuotationDetails;
