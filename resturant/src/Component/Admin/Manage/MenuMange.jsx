import {
  Avatar,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from "@mui/material";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { MenuContext } from "../../../Context/contexts.js";
import { getImage } from "../../../data/menu.js";
import RecordsTable from "../Panels/RecordsTable.jsx";

const emptyItem = { name: "", description: "", image: "", price: "" };

const fields = [
  { name: "name", label: "Name" },
  { name: "description", label: "Description" },
  { name: "image", label: "Image URL" },
  { name: "price", label: "Price", type: "number" },
];

export default function MenuManage() {
  const { menu, addItem, updateItem, deleteItem, resetMenu } =
    useContext(MenuContext);
  // null: closed, item without id: new item, item with id: editing
  const [form, setForm] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const price = Number(form.price);

    if (!(price > 0)) {
      toast.error("Price must be more than 0");
      return;
    }

    const item = { ...form, price };

    if (form.id) {
      updateItem(form.id, item);
      toast.success("Item updated");
    } else {
      addItem(item);
      toast.success("Item added");
    }

    setForm(null);
  };

  const handleDelete = (item) => {
    if (window.confirm(`Delete "${item.name}"?`)) {
      deleteItem(item.id);
      toast.success("Item deleted");
    }
  };

  const handleReset = () => {
    if (
      window.confirm("Restore the original menu? Your changes will be lost.")
    ) {
      resetMenu();
      toast.success("Menu restored");
    }
  };

  return (
    <>
      <Box sx={{ mb: 2, display: "flex", gap: 1 }}>
        <Button
          variant="contained"
          color="warning"
          onClick={() => setForm(emptyItem)}
        >
          Add item
        </Button>
        <Button onClick={handleReset}>Restore original menu</Button>
      </Box>

      <RecordsTable
        title="Manage menu"
        empty="The menu is empty"
        rows={menu}
        columns={[
          {
            label: "Image",
            render: (item) => (
              <Avatar
                src={getImage(item.image)}
                alt={item.name}
                variant="rounded"
                sx={{ width: 56, height: 56 }}
              />
            ),
          },
          { label: "Name", render: (item) => item.name },
          { label: "Description", render: (item) => item.description },
          { label: "Price", render: (item) => `$${item.price.toFixed(2)}` },
          {
            label: "Actions",
            render: (item) => (
              <Box sx={{ display: "flex" }}>
                <Button onClick={() => setForm(item)}>Edit</Button>
                <Button color="error" onClick={() => handleDelete(item)}>
                  Delete
                </Button>
              </Box>
            ),
          },
        ]}
      />

      <Dialog
        open={Boolean(form)}
        onClose={() => setForm(null)}
        fullWidth
        maxWidth="xs"
      >
        <form onSubmit={handleSubmit}>
          <DialogTitle>{form?.id ? "Edit item" : "Add item"}</DialogTitle>
          <DialogContent>
            {fields.map(({ name, label, type }) => (
              <TextField
                key={name}
                required
                fullWidth
                margin="dense"
                label={label}
                type={type || "text"}
                value={form?.[name] ?? ""}
                onChange={(e) => setForm({ ...form, [name]: e.target.value })}
                slotProps={{
                  htmlInput: type === "number" ? { min: 0, step: "0.01" } : {},
                }}
              />
            ))}
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              Built-in photos use a short name, such as menue2. For your own
              photo, paste its URL.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setForm(null)}>Cancel</Button>
            <Button type="submit" variant="contained" color="warning">
              Save
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
}
