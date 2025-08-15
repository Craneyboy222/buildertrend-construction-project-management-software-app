import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';

const ProductsPage: NextPage = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Products | Enterprise App</title>
      </Head>
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold leading-tight text-gray-900">Products</h1>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="border-4 border-dashed border-gray-200 rounded-lg h-96">
              <h2 className="text-xl font-semibold">Product List</h2>
              <p className="mt-4">List of products will be displayed here.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductsPage;
