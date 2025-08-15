import { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { validateLoginInput, validateRegisterInput } from '../../utils/validators';
import { getUserByEmail, createUser } from '../../services/userService';

const secret = process.env.JWT_SECRET || 'your_jwt_secret';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    switch (req.method) {
      case 'POST':
        if (req.url.includes('/login')) {
          return login(req, res);
        }
        if (req.url.includes('/register')) {
          return register(req, res);
        }
        break;
      default:
        res.setHeader('Allow', ['POST']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    console.error('Error in auth handler:', error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
}

async function login(req: NextApiRequest, res: NextApiResponse) {
  const { email, password } = req.body;
  const { errors, valid } = validateLoginInput(email, password);

  if (!valid) {
    return res.status(400).json({ success: false, errors });
  }

  const user = await getUserByEmail(email);

  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    return res.status(401).json({ success: false, message: 'Incorrect password' });
  }

  const token = jwt.sign({ id: user.id, email: user.email }, secret, { expiresIn: '1h' });

  return res.status(200).json({ success: true, token });
}

async function register(req: NextApiRequest, res: NextApiResponse) {
  const { name, email, password } = req.body;
  const { errors, valid } = validateRegisterInput(name, email, password);

  if (!valid) {
    return res.status(400).json({ success: false, errors });
  }

  const userExists = await getUserByEmail(email);

  if (userExists) {
    return res.status(409).json({ success: false, message: 'Email already in use' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await createUser({ name, email, password: hashedPassword });

  return res.status(201).json({ success: true, user });
}