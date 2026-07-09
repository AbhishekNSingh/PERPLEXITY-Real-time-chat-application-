import { initializeSocketConnection } from "../service/chat.socket";
import { useDispatch } from "react-redux";
import { addMessages, setChats, setCurrentChatId, setIsLoading, setError, createNewChat, addNewMessage } from "../service/chat.slice";
import { getMessages, getChats, sendMessages, deleteChat } from "../service/chat.api";

export const useChat = () => {

    const dispatch = useDispatch();

    async function handleSendMessage({ message, chatId }) {
        dispatch(setIsLoading(true))
        const data = await sendMessages({ message, chatId })
        console.log(data)
        const { chat, aiMessage } = data
        if (!chatId) {
            dispatch(createNewChat({
                chatId: chat._id,
                title: chat.title,
            }))
        }
        dispatch(addNewMessage({
            chatId:chatId || chat._id,
            content: message,
            role: "user",
        }))
        dispatch(addNewMessage({
            chatId:chatId || chat._id,
            content: aiMessage.content,
            role: aiMessage.role,
        }))
        dispatch(setCurrentChatId(chat._id))
    }

    async function handleGetChats() {
        dispatch(setIsLoading(true))
        const data = await getChats()
        const { chats } = data
        dispatch(setChats(chats.reduce((acc, chat) => {
            acc[chat._id] = {
                id: chat._id,
                title: chat.title,
                messages: [],
                lastUpdated: chat.updatedAt,
            }
            return acc
        }, {})))
        dispatch(setIsLoading(false))
    }

    async function handleOpenChat(chatId,chats) {
        if(chats[chatId].messages.length === 0){

            const data = await getMessages(chatId)
            const { messages } = data
            const formattedMessages = messages.map(message => ({
                content: message.content,
                role: message.role,
            }))
            dispatch(addMessages({
                chatId,
                messages: formattedMessages
            }))
        }
        dispatch(setCurrentChatId(chatId))
    }

    return {
        initializeSocketConnection,
        handleSendMessage,
        handleGetChats,
        handleOpenChat
    }

}