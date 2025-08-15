import React from 'react';
import { GetServerSideProps, NextPage } from 'next';
import Head from 'next/head';

interface ProductDetailPageProps {
  productId: string;
}

const ProductDetailPage: NextPage<ProductDetailPageProps> = ({ productId }) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Product Detail | Enterprise App</title>
      </Head>
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold leading-tight text-gray-900">Product Detail</h1>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="border-4 border-dashed border-gray-200 rounded-lg h-96">
              <h2 className="text-xl font-semibold">Product ID: {productId}</h2>
              <p className="mt-4">Detailed information about the product will be displayed here.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params!;
  return {
    props: {
      productId: id,
    },
  };
};

export default ProductDetailPage;
