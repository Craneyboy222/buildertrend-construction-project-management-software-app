import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';

const HomePage: NextPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <Head>
        <title>Enterprise App</title>
        <meta name="description" content="Welcome to the Enterprise Application" />
      </Head>
      <main className="w-full max-w-5xl px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8">Welcome to the Enterprise Application</h1>
        <Link href="/login">
          <a className="text-blue-500 underline">Login</a>
        </Link>
      </main>
    </div>
  );
};

export default HomePage;
