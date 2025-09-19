export default function About() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">About World of Books</h1>
        
        <div className="prose prose-lg">
          <p className="text-lg text-gray-700 mb-6">
            World of Books is your premier destination for discovering and purchasing books across all genres. 
            Founded in 2023, we're passionate about connecting readers with their next great read.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Our Mission</h2>
          <p className="text-gray-700 mb-6">
            Our mission is to make literature accessible to everyone, everywhere. We believe in the power of books 
            to educate, entertain, and inspire. Whether you're looking for the latest bestseller or a timeless classic, 
            we've got you covered.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">What We Offer</h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
            <li>Wide selection of books across all genres</li>
            <li>Competitive prices and regular promotions</li>
            <li>Detailed book information and customer reviews</li>
            <li>Fast and reliable shipping</li>
            <li>Excellent customer service</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4">Our Team</h2>
          <p className="text-gray-700 mb-6">
            Our team consists of book lovers and industry professionals dedicated to providing you with the best 
            possible shopping experience. From our curators who select the finest titles to our customer service 
            representatives who ensure your satisfaction, we're all here for you.
          </p>

          <div className="bg-blue-50 p-6 rounded-lg mt-8">
            <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
            <p className="text-gray-700 mb-4">
              Have questions or suggestions? We'd love to hear from you! Visit our 
              <a href="/contact" className="text-blue-600 hover:underline ml-1">contact page</a> 
              to get in touch with our team.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}