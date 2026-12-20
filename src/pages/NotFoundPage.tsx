import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div>
      <Link to='/'>Volver al inicio</Link>
    </div>
  );
};

export default NotFoundPage;