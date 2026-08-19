import jwt from 'jsonwebtoken';

const generateToken = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET || 'your_jwt_secret_here', {
    expiresIn: '30d',
  });

  return token;
};

export default generateToken;
