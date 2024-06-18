export function scrollChatBoxToBottom() {
  const chatBox = document.getElementById("chat-box");
  const chatStack = document.getElementById("chat-stack");
  if (chatBox && chatStack)
    chatBox.scrollTo({  left: 0, top: chatStack.offsetHeight });
}

export default scrollChatBoxToBottom;
