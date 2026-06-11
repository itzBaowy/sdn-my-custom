import jwt from 'jsonwebtoken';
export const tokenService = {
    createTokens(userId) {
        const accessToken = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "1h" });
        return { accessToken };
    },
    verifyAccessToken(accessToken, option) {
        const decode = jwt.verify(accessToken, process.env.JWT_SECRET, option);
        return decode;
    }
}