// import { Link } from 'react-router-dom';
// import { Images } from '../../constants-image';
// const Footer = () => {
//   return (
//     <footer className="footer-section">
//       <div className="container">
//         <div className="row">
//           {/* Footer Box 1 */}
//           <div className="footer-box1" data-aos="flip-right">
//             <figure>
//               <img
//                 src={Images.footerLogo}
//                 alt="footer-logo"
//                 className="img-fluid"
//               />
//             </figure>

//             <div className="footer-list">
//               <div className="icon-list-box1">
//                 <ul className="icon-list1">
//                   <li className="list-item position-reletive addres-list">
//                     <span>
//                       <i className="fa fa-phone position-absolute fa-icon"></i>
//                     </span>
//                     <span className="number">
//                       <a
//                         href="tel:+4733378901"
//                         className="text-decoration-none"
//                       >
//                         +613 8376 628
//                       </a>
//                     </span>
//                   </li>

//                   <li className="list-item position-reletive addres-list">
//                     <span>
//                       <i className="fa fa-envelope position-absolute fa-icon"></i>
//                     </span>
//                     <span className="number">
//                       <a
//                         href="mailto:webmaster@example.com"
//                         className="text-decoration-none"
//                       >
//                         Info@fiercefinancecom
//                       </a>
//                     </span>
//                   </li>

//                   <li className="list-item position-reletive addres-list">
//                     <span>
//                       <i className="fa fa-map-marker position-absolute fa-icon"></i>
//                     </span>
//                     <span className="number">
//                       21 King Street Melbourne, 3000, Australia
//                     </span>
//                   </li>
//                 </ul>
//               </div>
//             </div>
//           </div>

//           {/* Footer Box 2 */}
//           <div className="footer-box2" data-aos="flip-right">
//             <div className="footer-list2">
//               <div className="icon-list-box2">
//                 <ul className="icon-list2">
//                   <li className="list-item"><h5 className="footer-link">Forex Trading</h5></li>                                  
//                   <li><Link to="/accounts-overview" className="footer-link-p">Accounts Overview</Link></li>
//                   <li><Link to="/open-account" className="footer-link-p">Open an Account</Link></li>
//                   <li><Link to="/launch-web-trader" className="footer-link-p">Launch Web Trader</Link></li>
//                   <li><Link to="/cybersecurity-scams" className="footer-link-p">Cybersecurity and Scams</Link></li>
//                 </ul>
//               </div>
//             </div>
//           </div>

//           {/* Footer Box 3 */}
//           <div className="footer-box3" data-aos="flip-right">
//             <div className="footer-list3">
//               <div className="icon-list-box2">
//                 <ul className="icon-list2">
//                   <li className="list-item"><h5 className="footer-link">Trading Specifications</h5></li>                  
//                   <li><Link to="/spreads-commissions" className="footer-link-p">Spreads and Commissions</Link></li>                 
//                   <li><Link to="/range-of-products" className="footer-link-p">Range Of Products</Link></li>
//                   <li><Link to="/trading-hours" className="footer-link-p">Trading Hours</Link></li>
//                   <li><Link to="/funding" className="footer-link-p">Funding</Link></li>
//                   <li><Link to="/withdrawal" className="footer-link-p">Withdrawal</Link></li>
//                 </ul>
//               </div>
//             </div>
//           </div>

//           {/* Footer Box 4 */}
//           <div className="footer-box4" data-aos="flip-right">
//             <div className="footer-list">
//               <div className="icon-list-box2">
//                 <ul className="icon-list2 pl-0">
//                   <li className="list-item"><h5 className="footer-link">About FinEdgeFx</h5></li>                  
//                   <li><Link to="/help-center" className="footer-link-p">Help Center</Link></li>                 
//                   <li><Link to="/" className="footer-link-p">Why FinEdgeFx</Link></li>
//                   <li><Link to="/regulation" className="footer-link-p">  Regulation</Link></li>
//                   <li><Link to="/legal-documents" className="footer-link-p">  Legal Documents</Link></li>
//                   <li><Link to="/contact-us" className="footer-link-p">  Contact us</Link></li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Footer */}
//       <div className="main-footer w-100">
//         <div className="inner-footer">
//           <p>Copyright 2022, Fiercefinance.com All Rights Reserved.</p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import { Link } from "react-router-dom";
import { Images } from "../../constants-image";

const Footer = () => {
  return (
    <footer className="footer-modern">
      <div className="container py-5">

        <div className="row">

          {/* ================= LOGO & CONTACT ================= */}
          <div className="col-lg-4 col-md-6 mb-4">
            <img src={Images.footerLogo} alt="logo" className="mb-3" style={{ maxWidth: "180px" }} />
            <ul className="footer-links list-unstyled">
              <li>
                <a href="#">
                  FinEdgeFx mission is to create the best trading experience for retail and institutional clients alike, allowing traders to focus more on their trading. Built by traders for traders FinEdgeFx is dedicated to offering superior spreads, execution and service.
                </a>
              </li>
            </ul>
          </div>

          {/* ================= LINKS 1 ================= */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h6 className="footer-title">Forex Trading</h6>
            <ul className="footer-links list-unstyled">
              <li><Link to="/accounts-overview">Accounts Overview</Link></li>
              <li><Link to="/open-account">Open An Account</Link></li>
              <li><Link to="/launch-web-trader">Launch Web Trader</Link></li>
              <li><Link to="/cybersecurity-scams">Cybersecurity and Scams</Link></li>
            </ul>
          </div>

          {/* ================= LINKS 2 ================= */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="footer-title">Trading Specifications</h6>
            <ul className="footer-links list-unstyled">
              <li><Link to="/spreads-commissions">Spreads and Commissions</Link></li>
              <li><Link to="/range-of-products">Range of Products</Link></li>
              <li><Link to="/trading-hours">Trading Hours</Link></li>
              <li><Link to="/funding">Funding</Link></li>
              <li><Link to="/withdrawal">Withdrawal</Link></li>
            </ul>
          </div>

          {/* ================= LINKS 3 ================= */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="footer-title">About FinEdge</h6>
            <ul className="footer-links list-unstyled">
              <li><Link to="/help-center">Help Center</Link></li>
              <li><Link to="/">Why FinEdgeFx</Link></li>
              <li><Link to="/regulation">Regulation</Link></li>
              <li><Link to="/legal-documents">Legal Documents</Link></li>
              <li><Link to="/contact-us">Contact Us</Link></li>
            </ul>
          </div>

        </div>

        {/* ================= BOTTOM ================= */}
        <div className="footer-bottom text-center mt-4 pt-3">
          <p className="mb-0">
            © 2026 FinEdgeFx. All Rights Reserved.
          </p>
        </div>
      </div>

      {/* ================= STYLES ================= */}
      <style>{`
        .footer-modern {
          background: linear-gradient(135deg, #0b1b3b, #1f3c88);
          color: #fff;
        }

        .footer-title {
          font-weight: 600;
          margin-bottom: 15px;
          font-size: 16px;
        }

        .footer-links li {
          margin-bottom: 8px;
        }

        .footer-links a {
          color: #ccc;
          text-decoration: none;
          font-size: 14px;
          transition: all 0.3s ease;
        }

        .footer-links a:hover {
          color: #28c785;
          padding-left: 5px;
        }

        .footer-contact li {
          display: flex;
          align-items: center;
          margin-bottom: 10px;
          gap: 10px;
        }

        .footer-contact i {
          color: #28c785;
          width: 20px;
        }

        .footer-contact a {
          color: #ccc;
          text-decoration: none;
        }

        .footer-contact a:hover {
          color: #fff;
        }

        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          font-size: 13px;
          color: #bbb;
        }
      `}</style>
    </footer>
  );
};

export default Footer;