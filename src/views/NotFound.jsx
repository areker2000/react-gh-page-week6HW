import { useNavigate } from 'react-router';

const NotFound = () => {
  const navigate = useNavigate();
  setTimeout(() => {
    navigate('/');
  }, 2000);

  return (
    <>
      <div className="h1 mt-5 mx-3">404 NotFound</div>
      <div className="h3 mt-5 mx-3">Go back to HomePage in 2 seconds</div>
    </>
  );
};

export default NotFound;
