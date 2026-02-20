import { useParams } from 'react-router'


const MailboxDetails = (props) => {
    const { mailboxId } = useParams()
    // console.log('mailbox id ', mailboxId)
    
    console.log(props.mailboxes)
    const singleMailbox = props.mailboxes.find((mail) => (
    mail._id === Number(mailboxId)
    ))
    console.log(singleMailbox)

    return (
        <>
            <dt>Mailbox:</dt>
            {/* <dd>{singleMailbox._id}</dd> */}
            <dl>
                <dt>Details:</dt>
                <dt>Boxholder:</dt>
                <dd>{singleMailbox.boxOwner}</dd>
                <dt>Weight</dt>
                <dd>{singleMailbox.boxSize}</dd>
            </dl>
        </>
    )
}

export default MailboxDetails

