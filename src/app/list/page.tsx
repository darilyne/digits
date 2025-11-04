import { getServerSession } from 'next-auth';
import { Col, Container, Row } from 'react-bootstrap';
import { loggedInProtectedPage } from '@/lib/page-protection';
import authOptions from '@/lib/authOptions';
import { Contact } from '@/lib/validationSchemas';
import ContactCard from '@/components/ContactCard';
import { prisma } from '@/lib/prisma'; // ✅ make sure you import your Prisma client

/** Render a list of contacts for the logged-in user. */
const ListPage = async () => {
  // Protect the page: only logged-in users can access it
  const session = await getServerSession(authOptions);

  loggedInProtectedPage(
    session as {
      user: { email: string; id: string; randomKey: string };
    } | null,
  );

  // ✅ fix invalid syntax here — you had `session?.user!email`
  const owner = session?.user?.email ?? '';

  // ✅ prisma.contact works (you already have model Contact)
  const contacts: Contact[] = await prisma.contact.findMany({
    where: { owner },
  });

  console.log(contacts);

  return (
    <main>
      <Container id="list" fluid className="py-3">
        <Container>
          <Row>
            <Col>
              <h1 className="text-center">List Contacts</h1>
              <Row xs={1} md={2} lg={3} className="g-4">
                {contacts.map((contact) => (
                  <Col key={`${contact.firstName}-${contact.lastName}`}>
                    <ContactCard contact={contact} />
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </Container>
    </main>
  );
};

export default ListPage;
