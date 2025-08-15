import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';

const OrdersPage: NextPage = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Orders | Enterprise App</title>
      </Head>
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold leading-tight text-gray-900">Orders</h1>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="border-4 border-dashed border-gray-200 rounded-lg h-96">
              <h2 className="text-xl font-semibold">Order List</h2>
              <p className="mt-4">List of orders will be displayed here.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default OrdersPage;
