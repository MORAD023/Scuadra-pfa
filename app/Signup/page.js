import React from 'react';
import { Mail, Lock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const LoginPage = () => {
  return (
    <div className="flex min-h-screen bg-white font-sans text-slate-900">


      <div className="flex w-full flex-col items-center justify-center px-8 md:w-1/2 lg:px-24">
        <div className="w-full max-w-md text-center">
          <h1 className="text-5xl font-bold tracking-tight text-blue-600">
            Create Your <br /> Account
          </h1>
          <p className="mt-4 text-gray-500">Start building your idea today.</p>



          <div className="mt-10 flex rounded-lg border border-blue-600 p-1">
            <button className="w-1/2 rounded-md bg-blue-600 py-2 text-sm font-semibold text-white"> <Link href="/">
              Log in </Link>
            </button>
            <button className="w-1/2 py-2 text-sm font-semibold text-blue-600"> <Link href="/Signup">
              Sign up </Link>
            </button>
          </div>


          <form className="mt-10 text-left">
            <div className="space-y-6">

              <div>
                <label className="mb-2 block text-sm font-semibold text-blue-600">Email</label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="block w-full rounded-lg border border-gray-300 py-3 pl-10 pr-3 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>



              <div>
                <label className="mb-2 block text-sm font-semibold text-blue-600">Password</label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="password"
                    placeholder="Enter your password"
                    className="block w-full rounded-lg border border-gray-300 py-3 pl-10 pr-3 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div className="mt-2 text-right">
                  <a className="text-xs text-blue-400 hover:underline">  Already have an account? </a>
                </div>
              </div>
            </div>

            <button
              className="mt-8 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"> <Link href="/Home">
                Sign In </Link>
            </button>
          </form>



          <div className="relative mt-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-gray-400">Or continue with</span>
            </div>
          </div>



          <div className="mt-6 flex justify-center space-x-4">
            <SocialButton provider="google" />
            <SocialButton provider="apple" />
            <SocialButton provider="facebook" />
          </div>
        </div>
      </div>



      <div className="relative hidden w-1/2 md:block">


        <div className="absolute inset-0 z-10 bg-blue-600/80 mix-blend-multiply"></div>
        <Image
          src="/businesspeople.jpg"
          alt="Team working"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  );
};

// Helper component for social icons
const SocialButton = ({ provider }) => (
  <button
    type="button"
    className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 transition hover:bg-gray-200"
  >
    <Image
      src={`/icons/${provider}.svg`}
      alt={`${provider} icon`}
      width={24}
      height={24}
      className="h-6 w-6 object-contain"
    />
  </button>
);

export default LoginPage;