const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 p-8 mt-16">
      <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold mb-4">HELP</h3>
          <ul>
            <li className="mb-2"><a href="#" className="hover:underline">My Shoppers Account</a></li>
            <li className="mb-2"><a href="#" className="hover:underline">Shipping</a></li>
            <li className="mb-2"><a href="#" className="hover:underline">Payment and Invoices</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-4">FOLLOW US</h3>
          <ul>
            <li className="mb-2"><a href="#" className="hover:underline">Newsletter</a></li>
            <li className="mb-2"><a href="#" className="hover:underline">Instagram</a></li>
            <li className="mb-2"><a href="#" className="hover:underline">Facebook</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-4">COMPANY</h3>
          <ul>
            <li className="mb-2"><a href="#" className="hover:underline">About us</a></li>
            <li className="mb-2"><a href="#" className="hover:underline">Offices</a></li>
            <li className="mb-2"><a href="#" className="hover:underline">Stores</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-4">POLICIES</h3>
          <ul>
            <li className="mb-2"><a href="#" className="hover:underline">Privacy Policy</a></li>
            <li className="mb-2"><a href="#" className="hover:underline">Purchase conditions</a></li>
            <li className="mb-2"><a href="#" className="hover:underline">Cookie settings</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;