import { IUser } from "../../modules/user/types/user.types";

declare global {
    namespace Express {
        interface Request {
            user?: IUser & { _id: string };
        }
    }
}

export { };
