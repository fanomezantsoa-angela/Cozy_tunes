import { Link } from 'react-router-dom';
import './navlink.css';
const Navlink = ({ to, children }) => {
  return (
    <div className='link_header'>
      <Link to={to} className="navlink">
        {children}
      </Link>
    </div>
  );
};

export default Navlink;