import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, Plus, Pencil, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";

interface Medicine {
  id: number;
  name: string;
  batch: string;
  qty: number;
  expiry: string;
  price: number;
}

const InventoryPage = () => {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [batch, setBatch] = useState("");
  const [qty, setQty] = useState("");
  const [expiry, setExpiry] = useState("");
  const [price, setPrice] = useState("");
  const [editItem, setEditItem] = useState<Medicine | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  // ✅ FETCH FIXED
  useEffect(() => {
    fetch("http://localhost:5000/api/medicines")
      .then(res => res.json())
      .then(data => {
        const mapped = data.map((m: any) => ({
          id: m.id,
          name: m.name,
          batch: m.description || "N/A",
          qty: m.quantity,
          expiry: m.expiry_date,
          price: m.price || 0
        }));
        setMedicines(mapped);
      });
  }, []);

  const filtered = medicines.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.batch.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ ADD
  const validateAndAdd = async () => {
    const token = localStorage.getItem("token");

    await fetch("http://localhost:5000/api/medicines", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token || ""
      },
      body: JSON.stringify({
        name,
        description: batch,
        quantity: parseInt(qty),
        expiry_date: expiry,
        price: parseFloat(price)
      })
    });

    window.location.reload();
  };

  // ✅ DELETE
  const handleDelete = async (id: number) => {
    await fetch(`http://localhost:5000/api/medicines/${id}`, {
      method: "DELETE"
    });

    setMedicines(prev => prev.filter(m => m.id !== id));
  };

  // ✅ ADD TO CART
  const addToCart = async (id: number) => {
    const token = localStorage.getItem("token");

    await fetch("http://localhost:5000/api/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token || ""
      },
      body: JSON.stringify({
        medicine_id: id,
        quantity: 1
      })
    });

    toast({ title: "Added to cart" });
  };

  const openEdit = (m: Medicine) => {
    setEditItem({ ...m });
    setEditOpen(true);
  };

  // ✅ UPDATE
  const saveEdit = async () => {
    if (!editItem) return;

    await fetch(`http://localhost:5000/api/medicines/${editItem.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: editItem.name,
        description: editItem.batch,
        quantity: editItem.qty,
        expiry_date: editItem.expiry,
        price: editItem.price
      })
    });

    setEditOpen(false);
    window.location.reload();
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Inventory Management</h1>
        <p className="text-sm text-muted-foreground">
          Add, track, and manage your medicine inventory.
        </p>
      </div>

      {/* ADD SECTION */}
      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border p-6">
          <h3 className="mb-4 font-semibold">Add Medicine</h3>

          <div className="space-y-4">
            <Input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
            <Input placeholder="Batch" value={batch} onChange={e => setBatch(e.target.value)} />

            <div className="grid grid-cols-3 gap-4">
              <Input type="number" placeholder="Qty" value={qty} onChange={e => setQty(e.target.value)} />
              <Input type="number" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
              <Input type="date" value={expiry} onChange={e => setExpiry(e.target.value)} />
            </div>

            <Button onClick={validateAndAdd}>
              <Plus className="mr-2 h-4 w-4" /> Add
            </Button>
          </div>
        </div>

        <div className="rounded-xl border p-6 flex items-center justify-center">
          <Upload />
        </div>
      </div>

      {/* TABLE */}
      <div className="rounded-xl border p-4">
        <Input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-4"
        />

        <table className="w-full text-sm">
          <tbody>
            {filtered.map(m => (
              <tr key={m.id} className="border-b">
                <td>{m.name}</td>
                <td>{m.batch}</td>
                <td>{m.qty}</td>
                <td>{m.expiry}</td>

                <td className="flex gap-2">
                  <Button onClick={() => addToCart(m.id)}>Cart</Button>
                  <Button onClick={() => openEdit(m)}><Pencil /></Button>
                  <Button onClick={() => handleDelete(m.id)}><Trash2 /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* EDIT MODAL */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          {editItem && (
            <>
              <Input
                value={editItem.name}
                onChange={e => setEditItem({ ...editItem, name: e.target.value })}
              />
              <Button onClick={saveEdit}>Save</Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default InventoryPage;