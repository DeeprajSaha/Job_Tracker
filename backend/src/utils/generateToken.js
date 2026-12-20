import jwt from 'jsonwebtoken';
import config from '../config/config.js';

export const createAccessToken = ({ userId }) => {
    const accessToken = jwt.sign({ userId }, config.ACCESS_TOKEN_SECRET, { expiresIn: '15m' });
    return accessToken;
};

export const createRefreshToken = ({ userId }) => {
    const refreshToken = jwt.sign({ userId }, config.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });
    return refreshToken;
};

export const verifyAccessToken = (token) => {
    const accessToken = config.ACCESS_TOKEN_SECRET;

    const decoded = jwt.verify(token, accessToken);

    return decoded;
};

export const verifyRefreshToken = (token) => {
    const refreshToken = config.REFRESH_TOKEN_SECRET;

    const decoded = jwt.verify(token, refreshToken);

    return decoded;
};

export const readRefreshToken = (token) => {
    return jwt.verify(token, config.REFRESH_TOKEN_SECRET);
};
