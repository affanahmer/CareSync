import React, { useState, useEffect, useRef } from 'react';
import api from '../../utils/axios';
import { useAuth } from '../../context/AuthContext';
import { io } from 'socket.io-client';
import { Send, User as UserIcon } from 'lucide-react';
import { Input } from '../../components/ui/Input';

const MessagesPage = () => {
  const { user } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  
  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Connect Socket for Chat
    socketRef.current = io('http://localhost:5000');
    socketRef.current.emit('join-chat', user._id);

    socketRef.current.on('receive-message', (msg) => {
      // If the message is for the currently opened chat OR from the currently opened chat
      setMessages(prev => [...prev, msg]);
    });

    // Fetch contacts
    api.get('/messages/contacts').then(res => setContacts(res.data));

    return () => {
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, [user._id]);

  useEffect(() => {
    if (selectedContact) {
      setLoading(true);
      api.get(`/messages/${selectedContact._id}`).then(res => {
        setMessages(res.data);
        setLoading(false);
      });
    }
  }, [selectedContact]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedContact) return;

    socketRef.current.emit('send-message', {
      senderId: user._id,
      receiverId: selectedContact._id,
      content: newMessage
    });
    
    setNewMessage('');
  };

  return (
    <div className="h-[calc(100vh-120px)] max-w-6xl mx-auto flex bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Sidebar Contacts */}
      <div className="w-1/3 border-r border-gray-200 bg-gray-50 flex flex-col">
        <div className="p-4 border-b border-gray-200 bg-white">
          <h2 className="text-lg font-bold text-gray-900">Staff Directory</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {contacts.map(contact => (
            <div 
              key={contact._id}
              onClick={() => setSelectedContact(contact)}
              className={`p-4 border-b border-gray-100 flex items-center cursor-pointer hover:bg-gray-100 transition-colors ${selectedContact?._id === contact._id ? 'bg-primary-50 border-l-4 border-primary-600' : ''}`}
            >
              <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold mr-3">
                {contact.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{contact.name}</p>
                <p className="text-xs text-gray-500 capitalize">{contact.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {selectedContact ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 flex items-center">
              <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold mr-3">
                {selectedContact.name.charAt(0).toUpperCase()}
              </div>
              <h2 className="font-bold text-gray-900">{selectedContact.name}</h2>
            </div>
            
            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-4">
              {loading ? (
                <div className="text-center text-gray-500">Loading messages...</div>
              ) : messages.length === 0 ? (
                <div className="text-center text-gray-400 mt-10">Say hello to {selectedContact.name}!</div>
              ) : (
                messages.map((msg, i) => {
                  const isMine = msg.sender === user._id;
                  return (
                    <div key={i} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] p-3 rounded-2xl ${isMine ? 'bg-primary-600 text-white rounded-br-none' : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'}`}>
                        <p className="text-sm">{msg.content}</p>
                        <p className={`text-[10px] mt-1 ${isMine ? 'text-primary-100' : 'text-gray-400'}`}>
                          {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <form onSubmit={handleSend} className="flex space-x-2">
                <Input 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-gray-50 border-gray-200 focus:bg-white"
                />
                <button 
                  type="submit" 
                  disabled={!newMessage.trim()}
                  className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="h-5 w-5" />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
            <UserIcon className="h-16 w-16 mb-4 text-gray-200" />
            <p>Select a contact to start messaging</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessagesPage;
