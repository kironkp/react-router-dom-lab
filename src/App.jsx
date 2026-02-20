import { useState } from 'react'
import { Route, Routes } from 'react-router'
import './App.css'

import MailboxDetails from './components/MailboxDetails/MailboxDetails'
import MailboxForm from './components/MailboxForm/MailboxForm'
import MailboxList from './components/MailboxList/MailboxList'
import NavBar from './components/NavBar/NavBar'

const initialState = [
  { _id: 1, boxSize: 'Small', boxOwner: 'Jerry' },
  { _id: 2, boxSize: 'Large', boxOwner: 'Owen' },
  { _id: 3, boxSize: 'Medium', boxOwner: 'Martha' },
];

const App = () => {
  const [mailboxes, setMailbox] = useState(initialState)

  const addMailbox = (newMailboxData) => {
    const maxId = mailboxes.reduce((max, m) => Math.max(max, m._id), 0);
    newMailboxData._id = maxId + 1;
    setMailbox([...mailboxes, newMailboxData]);
  }

  return <>
    <NavBar />
    <Routes>
      <Route 
        path="/" 
        element={<h2>Home Page</h2>} 
      />
      <Route 
        path="/mailboxes" 
        element={<MailboxList 
        mailboxes={mailboxes} /> } 
      />
      <Route 
        path="/new-mailbox" 
        element={<MailboxForm  addMailbox={addMailbox}/>} 
      />
      <Route 
        path='/mailboxes/:mailboxId' 
        element={<MailboxDetails 
        mailboxes={mailboxes} /> } 
      />
      <Route 
        path="*" 
        element={<h2>Nothing Here</h2>} 
      />
    </Routes>
    
  </>;
};

export default App;
