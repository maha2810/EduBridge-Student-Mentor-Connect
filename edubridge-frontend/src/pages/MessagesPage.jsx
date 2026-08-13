import React, { useEffect, useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import { Sidebar } from '../components/Sidebar';
import { Send, MessageSquare, User, RefreshCw } from 'lucide-react';

export const MessagesPage = () => {
  const { user } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loadingContacts, setLoadingContacts] = useState(true);
  const [sending, setSending] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchConnectedContacts();
  }, [user]);

  useEffect(() => {
    if (selectedContact && user) {
      fetchConversation(selectedContact.id);
      const interval = setInterval(() => {
        fetchConversation(selectedContact.id, true);
      }, 4000); // Polling for simple viva presentation
      return () => clearInterval(interval);
    }
  }, [selectedContact, user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchConnectedContacts = async () => {
    if (!user) return;
    try {
      setLoadingContacts(true);
      const res = await API.get(`/requests/connected/${user.id}`);
      setContacts(res.data);
      if (res.data.length > 0 && !selectedContact) {
        setSelectedContact(res.data[0]);
      }
    } catch (err) {
      console.error('Error loading contacts', err);
    } finally {
      setLoadingContacts(false);
    }
  };

  const fetchConversation = async (contactId, silent = false) => {
    if (!user) return;
    try {
      const res = await API.get(`/messages/conversation?user1=${user.id}&user2=${contactId}`);
      setMessages(res.data);
    } catch (err) {
      console.error('Error fetching conversation', err);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedContact) return;

    setSending(true);
    try {
      await API.post('/messages', {
        senderId: user.id,
        receiverId: selectedContact.id,
        content: newMessage
      });
      setNewMessage('');
      fetchConversation(selectedContact.id);
    } catch (err) {
      alert('Failed to send message.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a' }}>
              Messages & Chat 💬
            </h1>
            <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
              Direct 1-on-1 chat with your connected mentors and mentees.
            </p>
          </div>
        </div>

        {contacts.length === 0 && !loadingContacts ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <MessageSquare size={40} color="#94a3b8" style={{ marginBottom: '1rem' }} />
            <h3>No connected contacts for messaging yet.</h3>
            <p style={{ color: '#64748b', marginTop: '0.5rem' }}>
              {user?.role === 'STUDENT'
                ? 'Send a mentorship request to a mentor and wait for their acceptance to start chatting!'
                : 'Accept incoming student mentorship requests to open chat channels!'}
            </p>
          </div>
        ) : (
          <div className="chat-container">
            {/* Left Contact List */}
            <div className="chat-sidebar">
              <div className="chat-sidebar-header">
                Connected Partners ({contacts.length})
              </div>
              <div className="contact-list">
                {contacts.map(c => (
                  <div
                    key={c.id}
                    className={`contact-item ${selectedContact?.id === c.id ? 'active' : ''}`}
                    onClick={() => setSelectedContact(c)}
                  >
                    <div className="user-avatar">{c.name.charAt(0).toUpperCase()}</div>
                    <div style={{ overflow: 'hidden' }}>
                      <div style={{ fontWeight: '700', fontSize: '0.92rem', color: '#0f172a' }}>{c.name}</div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {c.role}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Chat Area */}
            {selectedContact ? (
              <div className="chat-main">
                <div className="chat-header">
                  <div className="user-avatar">{selectedContact.name.charAt(0).toUpperCase()}</div>
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '1rem' }}>{selectedContact.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '600' }}>
                      {selectedContact.email} • <span className={`role-pill ${selectedContact.role.toLowerCase()}`}>{selectedContact.role}</span>
                    </div>
                  </div>
                </div>

                <div className="chat-messages">
                  {messages.length === 0 ? (
                    <div style={{ textAlign: 'center', margin: 'auto', color: '#94a3b8' }}>
                      Say hello to start the conversation!
                    </div>
                  ) : (
                    messages.map(msg => {
                      const isMe = msg.sender?.id === user.id;
                      return (
                        <div
                          key={msg.id}
                          className={`message-bubble ${isMe ? 'sent' : 'received'}`}
                        >
                          <div>{msg.content}</div>
                          <div className="message-time">
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                      );
                    })
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <form onSubmit={handleSendMessage} className="chat-input-area">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Type your message here..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary" disabled={sending}>
                    <Send size={18} />
                    <span>Send</span>
                  </button>
                </form>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
                Select a contact from the list to start messaging.
              </div>
            )}
          </div>
        )}

      </main>
    </div>
  );
};
