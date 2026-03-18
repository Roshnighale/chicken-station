// client/src/pages/AdminFoodsPage.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const defaultForm = {
  name: '',
  description: '',
  price: 0,
  category: '',
  image: '',
  isPopular: false,
  isFeatured: false,
};

const CATEGORIES = ['burger', 'fried-chicken', 'wings', 'combo', 'sides', 'drinks', 'salad', 'wrap'];

const AdminFoodsPage = () => {
  const { user, getAuthHeader } = useAuth();
  const [foods, setFoods] = useState([]);
  const [form, setForm] = useState(defaultForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUploadImage = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const fetchFoods = async () => {
    try {
      const res = await fetch('/api/foods');
      const data = await res.json();
      setFoods(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      isPopular: Boolean(form.isPopular),
      isFeatured: Boolean(form.isFeatured),
    };

    try {
      setLoading(true);
      const url = editingId ? `/api/foods/${editingId}` : '/api/foods';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: getAuthHeader(),
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed');

      toast.success(editingId ? 'Food updated' : 'Food added');
      setForm(defaultForm);
      setEditingId(null);
      fetchFoods();
    } catch (err) {
      toast.error(err.message || 'Could not save food');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setForm({
      name: item.name || '',
      description: item.description || '',
      price: item.price || 0,
      category: item.category || '',
      image: item.image || '',
      isPopular: item.isPopular || false,
      isFeatured: item.isFeatured || false,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this food item?')) return;
    try {
      const res = await fetch(`/api/foods/${id}`, {
        method: 'DELETE',
        headers: getAuthHeader(),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Delete failed');
      toast.success('Food deleted');
      fetchFoods();
    } catch (err) {
      toast.error(err.message || 'Delete failed');
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div style={{ padding: 24 }}>
        <p>Admin access required. <Link to="/admin/login">Login</Link>.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <div style={{ marginBottom: 20 }}>
        <h2>Admin Food Manager</h2>
        <p style={{ color: '#555' }}>Add, edit, or delete menu items.</p>
      </div>

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <form onSubmit={handleSubmit} style={{ flex: '1 1 320px', border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
          <h3>{editingId ? 'Edit Food Item' : 'Add New Food'}</h3>
          <div style={{ marginBottom: 8 }}>
            <input name="name" required placeholder="Name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} style={{ width: '100%', padding: 8, marginBottom: 8 }} />
            <textarea name="description" required placeholder="Description" value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} style={{ width: '100%', padding: 8, marginBottom: 8, minHeight: 60 }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
            <input name="price" type="number" required placeholder="Price" value={form.price} onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))} style={{ padding: 8 }} />
            <select name="category" required value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))} style={{ padding: 8 }}>
              <option value="">Select category</option>
              {CATEGORIES.map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
            </select>
          </div>
          <input name="image" placeholder="Image URL or upload" value={form.image} onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))} style={{ width: '100%', padding: 8, marginBottom: 8 }} />
          <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e.target.files?.[0])} style={{ width: '100%', padding: 8, marginBottom: 8 }} />
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
            <label><input type="checkbox" checked={form.isPopular} onChange={(e) => setForm((p) => ({ ...p, isPopular: e.target.checked }))} /> Popular</label>
            <label><input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm((p) => ({ ...p, isFeatured: e.target.checked }))} /> Featured</label>
          </div>
          <button type="submit" disabled={loading} style={{ background: '#e4002b', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 12px', cursor: 'pointer' }}>
            {loading ? 'Saving...' : editingId ? 'Update Item' : 'Create Item'}
          </button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(defaultForm); }} style={{ marginLeft: 8, background: '#ccc', border: 'none', borderRadius: 6, padding: '8px 12px', cursor: 'pointer' }}>Cancel</button>}
        </form>

        <div style={{ flex: '1 1 380px', minWidth: 320 }}>
          <h3>Existing Foods</h3>
          <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 8 }}>
            {foods.length === 0 && <p style={{ margin: 0 }}>No foods found.</p>}
            {foods.map((food) => (
              <div key={food._id} style={{ borderBottom: '1px solid #eee', padding: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <strong>{food.name}</strong> <span style={{ color: '#777' }}>Rs {food.price}</span><br />
                  <small style={{ color: '#555' }}>{food.category || 'uncategorized'}</small>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={() => handleEdit(food)} style={{ border: '1px solid #ccc', background: '#fff', borderRadius: 4, padding: '4px 8px' }}>Edit</button>
                  <button onClick={() => handleDelete(food._id)} style={{ border: '1px solid #ef4444', color: '#ef4444', background: '#fff', borderRadius: 4, padding: '4px 8px' }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminFoodsPage;
