import { Router } from "express";
import {
  createUser,
  deleteUser,
  getProfileUser,
  getUsers,
} from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { adminMiddleware } from "../middlewares/admin.middleware";

const route = Router();

route.use(authMiddleware);
route.get("/profile", getProfileUser);

route.use(adminMiddleware);
route.post("/", createUser);
route.delete("/:userId", deleteUser);
route.get("/", getUsers);

export default route;
