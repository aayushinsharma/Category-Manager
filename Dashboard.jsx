import React from 'react';
import Navbar from './Navbar';
import CategoryList from '../Category/CategoryList';

const Dashboard = () => {
  return (
    <div>
      <Navbar />
      <main className="dashboard">
        <div className="container">
          <CategoryList />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;