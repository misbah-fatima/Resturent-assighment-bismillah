import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark border-top border-warning border-opacity-25 py-4">
      <div className="container text-center text-light-50">

        {/* Social icons removed */}
        <div className="d-flex justify-content-center gap-4 mb-4">
          <span className="text-light-50">Social links removed</span>
        </div>

        <p>&copy; {new Date().getFullYear()} Bismillah Restaurant. All Rights Reserved.</p>
        <p>Society Phase 1, Jamshoro</p>
      </div>
    </footer>
  );
};

export default Footer;
