import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createQuotation } from "../../services/quotationService";
import type { Quotation, QuotationItem } from "../../types/quotation";

const QuotationForm = () => {
  const navigate = useNavigate();

  const [quotation, setQuotation] = useState<Quotation>({
    quoteDate: new Date().toISOString().substring(0, 10),
    expiryDate: "",
    clientId: 1,
    companyProfileId: 1,
    createdBy: 1,
    termNote:
      "50% Advance Along with Work Order\n30% At the Time of Production\n20% At the Time of Delivery",
    items: [],
  });

  const addItem = () => {
    setQuotation({
      ...quotation,
      items: [
        ...quotation.items,
        {
          description: "",
          language: "",
          quantity: 1,
          unitPrice: 0,
          lineTotal: 0,
        },
      ],
    });
  };

  const removeItem = (index: number) => {
    const updated = [...quotation.items];
    updated.splice(index, 1);
    setQuotation({ ...quotation, items: updated });
  };

  const updateItem = <K extends keyof QuotationItem>(
    index: number,
    field: K,
    value: QuotationItem[K],
  ) => {
    const updated = [...quotation.items];
    updated[index][field] = value;

    // Auto calculate line total
    updated[index].lineTotal =
      updated[index].quantity * updated[index].unitPrice;

    setQuotation({ ...quotation, items: updated });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      quoteDate: quotation.quoteDate,
      expiryDate: quotation.expiryDate || null,
      clientId: quotation.clientId,
      companyProfileId: quotation.companyProfileId,
      createdBy: quotation.createdBy,
      termNote: quotation.termNote,
      items: quotation.items,
    };

    console.log("Sending:", payload);

    await createQuotation(payload as any);
    navigate("/app/quotations");
  };

  const subTotal = quotation.items.reduce(
    (sum, item) => sum + item.lineTotal,
    0,
  );

  const cgst = +(subTotal * 0.09).toFixed(2);
  const sgst = +(subTotal * 0.09).toFixed(2);

  const grandTotal = +(subTotal + cgst + sgst).toFixed(2);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Create Quotation</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Details */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-1">Quote Date</label>
            <input
              type="date"
              value={quotation.quoteDate}
              onChange={(e) =>
                setQuotation({ ...quotation, quoteDate: e.target.value })
              }
              className="border p-2 rounded w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Expiry Date
            </label>
            <input
              type="date"
              value={quotation.expiryDate ?? ""}
              onChange={(e) =>
                setQuotation({ ...quotation, expiryDate: e.target.value })
              }
              className="border p-2 rounded w-full"
            />
          </div>
        </div>

        {/* Items Table */}
        <div>
          <button
            type="button"
            onClick={addItem}
            className="bg-green-600 text-white px-4 py-2 rounded mb-3"
          >
            Add Item
          </button>

          <table className="w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th>Description</th>
                <th>Language</th>
                <th>Qty</th>
                <th>Unit Price</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {quotation.items.map((item, index) => (
                <tr key={index} className="border-t">
                  <td>
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) =>
                        updateItem(index, "description", e.target.value)
                      }
                      className="border p-1 w-full"
                      required
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={item.language}
                      onChange={(e) =>
                        updateItem(index, "language", e.target.value)
                      }
                      className="border p-1 w-full"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(index, "quantity", Number(e.target.value))
                      }
                      className="border p-1 w-full"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={item.unitPrice}
                      onChange={(e) =>
                        updateItem(index, "unitPrice", Number(e.target.value))
                      }
                      className="border p-1 w-full"
                    />
                  </td>
                  <td>₹ {item.lineTotal}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="text-red-600"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="text-right space-y-1">
          <p>Subtotal: ₹ {subTotal}</p>
          <p>CGST (9%): ₹ {cgst}</p>
          <p>SGST (9%): ₹ {sgst}</p>
          <p className="font-bold">Grand Total: ₹ {grandTotal}</p>
        </div>

        <button className="bg-blue-600 text-white px-6 py-2 rounded">
          Save Quotation
        </button>
      </form>
    </div>
  );
};

export default QuotationForm;
