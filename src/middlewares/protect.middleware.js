import { tokenService } from "../services/token.service.js";
import { UnauthorizedException } from "../helpers/exception.helper.js";
import { User } from "../models/User.js";

export const protect = async (req, res, next) => {
    const authorization = req.headers.authorization;
    if (!authorization) {
        throw new UnauthorizedException("No authorization");
    }

    const [type, token] = authorization.split(" ");
    if (type !== "Bearer") {
        throw new UnauthorizedException("Token is not Bearer");
    }
    if (!token) {
        throw new UnauthorizedException("No token");
    }

    const { userId } = tokenService.verifyAccessToken(token);

    const userExist = await User.findById(userId);
    if (!userExist) {
        throw new UnauthorizedException("User not exist");
    }

    req.user = userExist

    next();
};