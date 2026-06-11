import { responseError } from "./function.helper.js";
import jwt from "jsonwebtoken";
import { statusCodes } from "./status-code.helper.js";


export const appErorr = (err, req, res, next) => {
    console.log(`Error from middleware: `, err);

    if (err instanceof jwt.JsonWebTokenError) {
        err.code = statusCodes.UNAUTHORIZED;
        err.message = "Invalid Token";
    }
    if (err instanceof jwt.TokenExpiredError) {
        err.code = statusCodes.FORBIDDEN;
        err.message = "Token Expired";
    }
    
    const response = responseError(err?.message, err.code);

    res.status(response.statusCode).json(response);
};
