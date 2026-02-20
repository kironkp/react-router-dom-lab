import { useState } from 'react'
import { useNavigate } from 'react-router'

const initialState = {
  boxOwner: '',
  boxSize: 'Small',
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
                <label htmlFor="boxOwner">Boxholder Name:</label>
                <input 
                    type='text' 
                    id='boxOwner' 
                    name='boxOwner'
                    value={formData.boxOwner} 
                    onChange={handleChange} 
                />
                <label htmlFor="boxSize">Box Size:</label>
                <select
                    id='boxSize'
                    name='boxSize'
                    value={formData.boxSize}
                    onChange={handleChange}
                >
                    <option value="Small">Small</option>
                    <option value="Medium">Medium</option>
                    <option value="Large">Large</option>
                </select>
                <button type="submit">Submit</button>
            </form>
        </main>
    )
}

export default MailboxForm
