import { useState } from 'react'
import { useNavigate } from 'react-router'

const initialState = {
  id: 0,
  boxOwner: '',
  boxSize: '',
};

const MailboxForm = (props) => {
    const [formData, setFormData] = useState(initialState);
    const navigate =useNavigate()

    const handleSubmit = (e) => {
    e.preventDefault();
    props.addMailbox(formData)
    setFormData(initialState)
    navigate('/mailboxes')
  };

    const handleChange = ({ target }) => {
        setFormData({ ...formData, [target.name]: target.value });
    };

    return (
        <main>
            <h2>New Mailbox</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor='id'>id#</label>
                <input
                    type="number"
                    id="id"
                    name="id"
                    value={formData._id}
                    onChange={handleChange}
                />
                <label htmlFor="boxOwner">Boxholder:</label>
                <input 
                    type='boxOwner' 
                    id='boxOwner' 
                    name='boxOwner'
                    value={formData.boxOwner} 
                    onChange={handleChange} 
                />
                <label htmlFor="boxSize">Box Size:</label>
                <input 
                    type='boxSize' 
                    id='boxSize' 
                    name='boxSize'
                    value={formData.boxSize} 
                    onChange={handleChange} 
                />
                <button type="submit">Submit</button>
            </form>
        </main>
    )
}

export default MailboxForm
