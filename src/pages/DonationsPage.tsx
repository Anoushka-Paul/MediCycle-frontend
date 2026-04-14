import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";

const recipients = [
  { name: "Hope Foundation NGO", location: "Downtown" },
  { name: "Rural Health Clinic", location: "Greenville" },
  { name: "Govt. District Hospital", location: "Central" },
  { name: "MedAid International", location: "Westside" },
];

const DonationsPage = () => {
  const [donations, setDonations] = useState<any[]>([]);
  const [medicines, setMedicines] = useState<any[]>([]);
  const [selectedMed, setSelectedMed] = useState("");
  const [quantity, setQuantity] = useState("");

  // ✅ FETCH INVENTORY (for dropdown)
  useEffect(() => {
    fetch("http://localhost:5000/api/medicines")
      .then(res => res.json())
      .then(setMedicines);
  }, []);

  // ✅ FETCH DONATIONS
  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:5000/api/donations", {
      headers: { Authorization: token || "" }
    })
      .then(res => res.json())
      .then(setDonations);
  }, []);

  // ✅ DONATE
const handleDonate = async (recipient: string) => {
  if (!selectedMed || !quantity) {
    toast({ title: "Error", description: "Select medicine & quantity", variant: "destructive" });
    return;
  }

  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:5000/api/donations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token || ""
    },
    body: JSON.stringify({
      recipient,
      medicine_name: selectedMed,
      quantity: parseInt(quantity)
    })
  });

  const data = await res.json();

  if (res.ok) {
    toast({ title: "Donation Successful" });
    window.location.reload();
  } else {
    toast({ title: "Error", description: data.msg, variant: "destructive" });
  }
};

  return (
    <DashboardLayout>
      <h1 className="text-xl font-bold mb-4">Donations</h1>

      {/* ✅ DROPDOWN + QUANTITY */}
      <div className="flex gap-3 mb-6">
        <select
          className="border p-2 rounded"
          value={selectedMed}
          onChange={(e) => setSelectedMed(e.target.value)}
        >
          <option value="">Select medicine</option>
          {medicines.map((m: any) => (
            <option key={m.id} value={m.name}>
              {m.name} (Qty: {m.quantity})
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Quantity"
          className="border p-2 rounded"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </div>

      {/* RECIPIENTS */}
      <div className="grid gap-3">
        {recipients.map((r) => (
          <div key={r.name} className="border p-3 rounded flex justify-between">
            <span>{r.name}</span>

            <Button onClick={() => handleDonate(r.name)}>
              <Heart className="h-4 w-4 mr-1" /> Donate
            </Button>
          </div>
        ))}
      </div>

      {/* HISTORY */}
      <div className="mt-6 border p-4 rounded">
        <h3 className="font-semibold mb-2">Donation History</h3>

        {donations.map((d) => (
          <div key={d.id} className="border-b py-2 text-sm">
            {d.recipient} | {d.medicine_name} | Qty: {d.quantity} | {d.status}
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default DonationsPage;