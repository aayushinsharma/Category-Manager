import React, { useState, useEffect } from 'react';
import { Plus, FolderOpen } from 'lucide-react';
import { storage } from '../../utils/storage';
import CategoryCard from './CategoryCard';
import CategoryModal from './CategoryModal';

const CategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = () => {
    const data = storage.getCategories();
    setCategories(data);
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleAdd = () => {
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      storage.deleteCategory(id);
      loadCategories();
      showSuccess('Category deleted successfully!');
    }
  };

  const handleSubmit = (categoryData) => {
    if (editingCategory) {
      storage.updateCategory(editingCategory.id, categoryData);
      showSuccess('Category updated successfully!');
    } else {
      storage.addCategory(categoryData);
      showSuccess('Category created successfully!');
    }
    setIsModalOpen(false);
    setEditingCategory(null);
    loadCategories();
  };

  return (
    <div>
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 className="dashboard-title">Category Management</h2>
          <p className="dashboard-subtitle">Manage your product categories</p>
        </div>
        <button onClick={handleAdd} className="btn btn-primary">
          <Plus size={20} />
          Add Category
        </button>
      </div>

      {successMessage && (
        <div className="alert alert-success">
          <strong>Success!</strong> {successMessage}
        </div>
      )}

      {categories.length === 0 ? (
        <div className="empty-state">
          <FolderOpen className="empty-icon" size={64} />
          <h3 className="empty-title">No categories yet</h3>
          <p className="empty-subtitle">Get started by creating your first category</p>
          <button onClick={handleAdd} className="btn btn-primary">
            <Plus size={20} />
            Create Category
          </button>
        </div>
      ) : (
        <div className="categories-grid">
          {categories.map(category => (
            <CategoryCard
              key={category.id}
              category={category}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <CategoryModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCategory(null);
        }}
        onSubmit={handleSubmit}
        category={editingCategory}
      />
    </div>
  );
};

export default CategoryList;