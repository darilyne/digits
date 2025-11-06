'use client';

import Link from 'next/link';
import { Contact } from '@prisma/client';
import { Card, Image } from 'react-bootstrap';

const ContactCard = ({ contact }: { contact: Contact }) => (
  <Card className="h-100">
    <Card.Header>
      <Image src={contact.image} width={75} alt={`${contact.firstName} ${contact.lastName}`} />
      <Card.Title>
        {contact.firstName}
        {contact.lastName}
      </Card.Title>
      <Card.Subtitle>{contact.address}</Card.Subtitle>
    </Card.Header>
    <Card.Body>
      <Card.Text>{contact.description}</Card.Text>
    </Card.Body>
    <Card.Footer className="d-flex justify-content-end">
      <Link href={`/edit?id=${contact.id}`} className="btn btn-primary btn-sm">
        Edit
      </Link>

    </Card.Footer>
  </Card>
);

export default ContactCard;
