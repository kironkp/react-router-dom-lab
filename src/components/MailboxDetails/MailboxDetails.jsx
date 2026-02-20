import { useParams } from 'react-router'


const MailboxDetails = (props) => {
    const { mailboxId } = useParams()
    console.log('mailbox id ', mailboxId)
    
    console.log(props.mailboxes)
    const singleMailbox = props.mailboxes.find((mail) => (
    mail._id === Number(mailboxId)
    ))
    console.log(singleMailbox)

    return (
        <>
            <h1>Mailbox {singleMailbox._id}</h1>
            <dl>
                <h2>Details:</h2>
                <dt>Boxholder: {singleMailbox.boxOwner}</dt>
                <dt>Box Size: {singleMailbox.boxSize}</dt>
            </dl>
        </>
    )
}

export default MailboxDetails

