import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

const CategoryCard = ({ category, onEdit, onDelete }) => {
  return (
    <div className="category-card">
      <div className="category-header">
        <h3 className="category-title">{category.name}</h3>
      </div>

      <p className="category-description">{category.description}</p>

      <div className="category-footer">
        <span className="category-date">
          {new Date(category.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
          })}
        </span>

        <div className="category-actions">
          <button onClick={() => onEdit(category)} className="icon-btn icon-btn-edit">
            <Edit2 size={16} />
          </button>
          <button onClick={() => onDelete(category.id)} className="icon-btn icon-btn-delete">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;