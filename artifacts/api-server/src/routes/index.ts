import { Router, type IRouter } from "express";
import healthRouter from "./health";
import chatRouter from "./chat";
import quoteRouter from "./quote";

const router: IRouter = Router();

router.use(healthRouter);
router.use(chatRouter);
router.use(quoteRouter);

export default router;
