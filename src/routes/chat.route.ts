import express from "express"
import { createNewChat, fetchAllChats, getMessageByChat, sendMessage } from "../controller/chat.js";
import { isAuth } from "../middlewares/isAuth.js";
import { upload } from "../middlewares/multer.js";


const router = express.Router();

router.post("/chat/new",isAuth,createNewChat);
router.get("/chat/all",isAuth,fetchAllChats);
router.post("/message",isAuth, upload.single("image"),sendMessage);
router.get("/message/:chatId", isAuth, getMessageByChat)


export default router;