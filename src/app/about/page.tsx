import Button from "@/components/button/Button";


const about = () => {
  return (
    <main className="min-h-screen w-full  text-gray-800 flex items-center justify-center px-4 py-12">
      <section className="max-w-2xl w-full bg-white bg-opacity-10 rounded-xl shadow-xl p-8 backdrop-blur-md">
        <h1 className="text-5xl text-blue-800 font-bold mb-4 text-center">About Us</h1>
        <p className="text-lg mb-6 text-center opacity-90">
          Welcome to <span className="font-semibold text-purple-300">NextJS WP GraphQL</span>!<br />
          We are passionate about building modern web experiences using Next.js and WordPress GraphQL. Our mission is to empower developers and businesses with fast, scalable, and beautiful web solutions.
        </p>
        <div className="flex flex-col gap-4 ">
          <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
            <h2 className="text-3xl font-bold mb-2 text-blue-800">Our Vision</h2>
            <p className="opacity-80">
              To bridge the gap between content management and modern frontend frameworks, enabling seamless integration and delightful user experiences.
            </p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg p-4 text-center">
            <h2 className="text-3xl font-bold mb-2 text-blue-800 ">Our Team</h2>
            <p className="opacity-80">
              We are a group of creative developers, designers, and strategists who love to innovate and collaborate. Our diverse backgrounds help us deliver unique solutions tailored to your needs.
            </p>
          </div>
        </div>  
        <div className="mt-8 text-center">
        <Button>Contact us</Button>
        </div>
      </section>
    </main>
  );
};

export default about;
