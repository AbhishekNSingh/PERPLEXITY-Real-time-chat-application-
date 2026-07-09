import { generateResponse, generateChatTitle } from "../services/ai.service.js";
import chatModel from "../models/chat.model.js";
import messagemodel from "../models/message.model.js";

export async function sendMessage(req, res) {
    const { message, chatId } = req.body;



    let chat = null, title = null;

    if (!chatId) {

        title = await generateChatTitle(message);

        chat = await chatModel.create({
            user: req.user.id,
            title: title
        });
    } else {
        chat = await chatModel.findOne({ _id: chatId, user: req.user.id });
        if (!chat) {
            return res.status(404).json({ message: "Chat not found" });
        }
    }

    const usermessage = await messagemodel.create({
        chat: chatId || chat._id,
        content: message,
        role: 'user'
    })

    const messages = await messagemodel.find({ chat: chatId || chat._id })

    const result = await generateResponse(messages);



    const aimessage = await messagemodel.create({
        chat: chatId || chat._id,
        content: result,
        role: "ai"
    });

    console.log(title)

    return res.status(201).json({
        title,
        chat,
        aiMessage: aimessage,
        userMessage: usermessage
    });

}

export async function getChats(req, res) {
    const user = req.user;

    const chats = await chatModel.find({ user: user.id });
    return res.status(200).json({
        message: "Chats fetched successfully",
        chats
    });

}

export async function getMessages(req, res) {
    const { chatId } = req.params;

    const chat = await chatModel.findOne({
        _id: chatId,
        user: req.user.id
    })

    if (!chat) {
        return res.status(404).json({
            message: "Chat not found"
        })
    }

    const messages = await messagemodel.find({ chat: chatId });

    return res.status(200).json({
        message: "Messages fetched successfully",
        messages
    })
}

export async function deleteChat(req, res) {
    const { chatId } = req.params;

    const chat = await chatModel.findOneAndDelete({
        _id: chatId,
        user: req.user.id
    });

    await messagemodel.deleteMany({ chat: chatId });

    if (!chat) {
        return res.status(404).json({
            message: "Chat not found"
        })
    }

    return res.status(200).json({
        message: "Chat deleted successfully"
    })
}