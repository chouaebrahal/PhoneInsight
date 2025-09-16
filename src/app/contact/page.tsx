import Button from '@/components/button/Button';
import React from 'react'

const contact = () => {
  return (
    <main className="min-h-screen w-full  text-gray-800 flex items-center justify-center px-4 py-12">
      <section className="max-w-xl w-full bg-white bg-opacity-10 rounded-xl shadow-xl p-8 backdrop-blur-md">
        <h1 className="text-5xl font-bold mb-4 text-center">Contact Us</h1>
        <p className="text-lg mb-8 text-center opacity-90">We'd love to hear from you! Fill out the form below and we'll get back to you soon.</p>
        <form className="flex flex-col gap-6">
          <input type="text" name="name" placeholder="Your Name" className="px-4 py-3 rounded-lg bg-white bg-opacity-20 border-gray-300 border-1 text-gray-800 placeholder-gray-800 focus:border-none focus:outline-none focus:ring-2 focus:ring-purple-400 transition" required />
          <input type="email" name="email" placeholder="Your Email" className="px-4 py-3 rounded-lg bg-white bg-opacity-20 border-gray-300 border-1 text-gray-800 placeholder-gray-800 focus:border-none focus:outline-none focus:ring-2 focus:ring-purple-400 transition" required />
          <textarea name="message" rows={5} placeholder="Your Message" className="px-4 py-3 rounded-lg bg-white bg-opacity-20 border-gray-300 border-1 text-gray-800 placeholder-gray-800 focus:border-none focus:outline-none focus:ring-2 focus:ring-purple-400 transition resize-none" required />
          <Button>Send Message</Button>
        </form>
        <div className="mt-8 text-center opacity-70 text-sm">
          Or email us at <a href="mailto:info@nextjswpgraphql.com" className="underline hover:text-blue-300">info@nextjswpgraphql.com</a>
        </div>
      </section>
    </main>
  );
}

export default contact