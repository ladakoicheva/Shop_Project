import styles from './Chat.module.css'
import { useAppSelector } from '../../../redux/type'
import useUserChatLogical from './useUserChatLogical'
import { useState } from 'react'
import FileBtn from '../../AdminPage/FileBtn'


export default function ChatModal() {
  const { isOpen} = useAppSelector((s) => s.support)
  const [file, setFile] = useState<{ imgFile: File, url: string } | null>(null)
  const {
      ref,
      memoMessages,
      isLoadingNeeded,
      messageToSend,
      updateValue,
      sendMessage,
      messages
    } = useUserChatLogical();
  
 

  if (!isOpen) return null;
 
  return (

    <div className={styles.modal}>

      <header className={styles.header}>Admin</header>
      <div  className={styles.chat}>
        
        <ul ref = {ref}  className={styles.messages}>
          {memoMessages}
              {! isLoadingNeeded  && <div>An admin will reply soon...</div>}
        </ul>

        {/* {adminAnswerLoading && <div>Админ скоро ответит вам...</div>} */}
        
        <div className={styles.inputRow}>
          <input
            value={messageToSend}
            className={styles.input}
            type="text"
            placeholder="Message..."
            onChange={(e) => updateValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') sendMessage(file?.imgFile ?? null);
            }}
          />
          <button
            type="button"
            className={styles.sendButton}
            onClick={() => sendMessage(file?.imgFile ?? null)}
          >
            Send
          </button>
          <FileBtn getFile={setFile} messages={messages} />
        </div>
        
      </div>
     
      
    </div>
  )
}
