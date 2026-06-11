import bcrypt from "bcrypt";
import { tokenService } from "./token.service.js";
import { BadRequestException, UnauthorizedException } from "../common/helpers/exception.helper.js";
import { User } from "../models/User.js";
import mongoose from "mongoose";

export const authService = {
    async register(req) {
        const { username, password } = req.body;
        const userExist = await User.findOne({ username: username });
        if (userExist) {
            throw new BadRequestException("User already exists");
        }
        const salt = bcrypt.genSaltSync(10);
        const hashPassword = bcrypt.hashSync(password, salt);
        const newUser = await User.create({ username: username, password: hashPassword });
        return newUser;
    },
    async login(req) {
        const { username, password } = req.body;
        const userExist = await User.findOne({ username: username });

        if (!userExist) {
            throw new UnauthorizedException("Incorrect username or password");
        }

        // kiểm tra password
        const isMatch = bcrypt.compareSync(password, userExist.password);
        if (!isMatch) {
            throw new UnauthorizedException("Incorrect username or password");
        }

        const tokens = tokenService.createTokens(userExist.id);

        return tokens;
    },
};