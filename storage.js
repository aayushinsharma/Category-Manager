// LocalStorage utility functions
export const storage = {
  // Users
  getUsers: () => {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [
      { 
        id: 1, 
        email: 'admin@example.com', 
        password: 'admin123', 
        name: ' Admin User' 
      }
    ];
  },
  
  saveUsers: (users) => {
    localStorage.setItem('users', JSON.stringify(users));
  },
  
  addUser: (user) => {
    const users = storage.getUsers();
    const newUser = {
      id: Date.now(),
      ...user,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    storage.saveUsers(users);
    return newUser;
  },
  
  findUser: (email, password) => {
    const users = storage.getUsers();
    return users.find(u => u.email === email && u.password === password);
  },
  
  // Auth
  setCurrentUser: (user) => {
    localStorage.setItem('currentUser', JSON.stringify(user));
  },
  
  getCurrentUser: () => {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  },
  
  clearCurrentUser: () => {
    localStorage.removeItem('currentUser');
  },
  
  // Categories
  getCategories: () => {
    const categories = localStorage.getItem('categories');
    return categories ? JSON.parse(categories) : [
      {
        id: 1,
        name: 'Electronics',
        description: 'Electronic devices and accessories',
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        name: 'Clothing',
        description: 'Fashion and apparel items',
        createdAt: new Date().toISOString()
      },
      {
        id: 3,
        name: 'Books',
        description: 'Books and educational materials',
        createdAt: new Date().toISOString()
      }
    ];
  },
  
  saveCategories: (categories) => {
    localStorage.setItem('categories', JSON.stringify(categories));
  },
  
  addCategory: (category) => {
    const categories = storage.getCategories();
    const newCategory = {
      id: Date.now(),
      ...category,
      createdAt: new Date().toISOString()
    };
    categories.unshift(newCategory);
    storage.saveCategories(categories);
    return newCategory;
  },
  
  updateCategory: (id, updatedData) => {
    const categories = storage.getCategories();
    const index = categories.findIndex(c => c.id === id);
    if (index !== -1) {
      categories[index] = {
        ...categories[index],
        ...updatedData,
        updatedAt: new Date().toISOString()
      };
      storage.saveCategories(categories);
      return categories[index];
    }
    return null;
  },
  
  deleteCategory: (id) => {
    const categories = storage.getCategories();
    const filtered = categories.filter(c => c.id !== id);
    storage.saveCategories(filtered);
    return filtered;
  }
};